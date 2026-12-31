#!/usr/bin/env bash
set -euo pipefail

# 哈基米语言 (Hakimi Lang) 原生 AArch64 性能基准测试脚本
# 对比：Hakimi Stage-2 零-libc 原生 ELF vs C (clang -O3) vs Blood 0.0.28 参考线 (collatz 1M = 128.10 ms)
# 用法：bash bench/run_native_bench.sh

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

STAGE2="${HAKIMI_STAGE2:-./build/hakimi-stage2}"
BIN_DIR="./build/bench"
MEASURE_BIN="$BIN_DIR/measure"
OUT_JSON="./bench/results_native.json"
PIN_CPU="${HAKIMI_PIN_CPU:-15}"
WARMUP="${HAKIMI_WARMUP:-2}"
RUNS="${HAKIMI_RUNS:-7}"
BLOOD_COLLATZ_1M_MS="128.10"

if [ ! -x "$STAGE2" ]; then
    echo "error: '$STAGE2' 不存在或不可执行，请先运行 bash bootstrap/verify_selfhost.sh selfhost" >&2
    exit 1
fi

mkdir -p "$BIN_DIR"

echo "=== [1/4] 编译精准测量器 (bench/measure.c) ==="
gcc -O2 -Wall -Wextra -Werror -std=c11 bench/measure.c -o "$MEASURE_BIN"

echo "=== [2/4] 编译 C (clang -O3) 基线程序 ==="
clang -O3 bench/programs/c/collatz_1m.c -o "$BIN_DIR/c_collatz_1m"
clang -O3 bench/programs/c/fib.c -o "$BIN_DIR/c_fib"
clang -O3 bench/programs/c/collatz_50k.c -o "$BIN_DIR/c_collatz_50k"
clang -O3 bench/programs/c/primes.c -o "$BIN_DIR/c_primes"
clang -O3 bench/programs/c/loop_sum.c -o "$BIN_DIR/c_loop_sum"

echo "=== [3/4] 用 Stage-2 在 env PATH=/nonexistent 下编译全部原生 .hkm 基准 (--无限额度) ==="
env PATH=/nonexistent "$STAGE2" 编译 --无限额度 bench/programs/hakimi/collatz_1m.hkm -o "$BIN_DIR/hkm_collatz_1m"
env PATH=/nonexistent "$STAGE2" 编译 --无限额度 bench/programs/hakimi/fib.hkm -o "$BIN_DIR/hkm_fib"
env PATH=/nonexistent "$STAGE2" 编译 --无限额度 bench/programs/hakimi/collatz.hkm -o "$BIN_DIR/hkm_collatz_50k"
env PATH=/nonexistent "$STAGE2" 编译 --无限额度 bench/programs/hakimi/primes.hkm -o "$BIN_DIR/hkm_primes"
env PATH=/nonexistent "$STAGE2" 编译 --无限额度 bench/programs/hakimi/loop_sum.hkm -o "$BIN_DIR/hkm_loop_sum"

echo "=== [4/4] 大核绑核实测 (CPU=$PIN_CPU, warmup=$WARMUP, runs=$RUNS) 与校验和强校验 ==="
python3 - "$MEASURE_BIN" "$BIN_DIR" "$OUT_JSON" "$PIN_CPU" "$WARMUP" "$RUNS" "$BLOOD_COLLATZ_1M_MS" <<'PYEOF'
import json
import os
import platform
import statistics
import subprocess
import sys
import tempfile

measure_bin, bin_dir, out_json, pin_cpu, warmup_s, runs_s, blood_ref_s = sys.argv[1:8]
warmup = int(warmup_s)
runs = int(runs_s)
blood_ref_ms = float(blood_ref_s)

WORKLOADS = [
    ("collatz_1m",  "collatz(1..=1,000,000)", "131434424"),
    ("fib",         "fib(30)",                "832040"),
    ("collatz_50k", "collatz(1..50,000)",     "5025114"),
    ("primes",      "primes(30,000)",         "3245"),
    ("loop_sum",    "loop_sum(500,000)",      "125000250000"),
]

def run_measure(binary, expected_checksum, isolate_path=False):
    env = {"PATH": "/nonexistent"} if isolate_path else os.environ.copy()
    times = []
    rss_list = []
    with tempfile.NamedTemporaryFile(delete=False) as tf:
        out_path = tf.name
    try:
        for i in range(runs):
            cmd = [measure_bin, "--pin", pin_cpu]
            if i == 0 and warmup > 0:
                cmd += ["--warmup", str(warmup)]
            cmd += [out_path, binary]
            res = subprocess.run(cmd, env=env, capture_output=True, text=True, check=True)
            parts = res.stdout.strip().split()
            ms = float(parts[0])
            rss = int(parts[1])
            rc = int(parts[2])
            if rc != 0:
                raise RuntimeError(f"{binary} exited with rc={rc}")
            with open(out_path, "r", encoding="utf-8") as f:
                actual = f.read().strip()
            if actual != expected_checksum:
                raise RuntimeError(
                    f"CHECKSUM MISMATCH for {binary}: got {actual!r}, expected {expected_checksum!r}"
                )
            times.append(ms)
            rss_list.append(rss)
    finally:
        if os.path.exists(out_path):
            os.unlink(out_path)
    return {
        "median_ms": round(statistics.median(times), 3),
        "min_ms": round(min(times), 3),
        "runs_ms": [round(t, 3) for t in times],
        "rss_kib": int(statistics.median(rss_list)),
        "size_bytes": os.path.getsize(binary),
        "checksum": expected_checksum,
    }

results = {
    "machine": {
        "platform": platform.platform(),
        "arch": platform.machine(),
        "pin_cpu": pin_cpu,
        "warmup": warmup,
        "runs": runs,
    },
    "blood_0_0_28_ref": {
        "collatz_1m_ms": blood_ref_ms,
    },
    "workloads": {},
}

print("")
print("| Workload | Checksum | Hakimi Native (ms) | C clang -O3 (ms) | Hakimi / C | Hakimi RSS (KiB) | Hakimi Size (B) |")
print("| :--- | :---: | ---: | ---: | ---: | ---: | ---: |")

failed_perf = False
for wid, label, checksum in WORKLOADS:
    c_bin = os.path.join(bin_dir, f"c_{wid}")
    h_bin = os.path.join(bin_dir, f"hkm_{wid}")
    c_res = run_measure(c_bin, checksum, isolate_path=False)
    h_res = run_measure(h_bin, checksum, isolate_path=True)
    ratio = round(h_res["median_ms"] / c_res["median_ms"], 3) if c_res["median_ms"] > 0 else 0.0
    results["workloads"][wid] = {
        "label": label,
        "checksum": checksum,
        "hakimi_native": h_res,
        "c_clang_o3": c_res,
        "hakimi_vs_c_ratio": ratio,
    }
    print(
        f"| {label} | `{checksum}` | **{h_res['median_ms']:.3f}** | {c_res['median_ms']:.3f} | "
        f"{ratio:.2f}x | {h_res['rss_kib']} | {h_res['size_bytes']} |"
    )
    if wid == "collatz_1m":
        speedup_vs_blood = round(blood_ref_ms / h_res["median_ms"], 3)
        results["blood_0_0_28_ref"]["hakimi_vs_blood_speedup"] = speedup_vs_blood
        results["blood_0_0_28_ref"]["passed"] = h_res["median_ms"] <= blood_ref_ms
        if h_res["median_ms"] > blood_ref_ms:
            failed_perf = True

with open(out_json, "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

col_ms = results["workloads"]["collatz_1m"]["hakimi_native"]["median_ms"]
sp = results["blood_0_0_28_ref"]["hakimi_vs_blood_speedup"]
print("")
print(f"Blood 0.0.28 Target: collatz(1M) <= {blood_ref_ms:.2f} ms | Hakimi Native: {col_ms:.3f} ms ({sp:.2f}x Blood)")
print(f"Saved JSON report to {out_json}")

if failed_perf:
    print(f"FAIL: Hakimi collatz(1M) = {col_ms:.3f} ms exceeded Blood 0.0.28 target ({blood_ref_ms:.2f} ms)!", file=sys.stderr)
    sys.exit(1)
print("PASS: All checksums match C 100% AND Hakimi Native >= 1.0x Blood 0.0.28!")
PYEOF
