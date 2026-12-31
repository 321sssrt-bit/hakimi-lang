#!/usr/bin/env python3
"""In-process benchmark harness for Hakimi Lang -> Python backend."""
import io
import json
import sys
import time


def main():
    manifest_path = sys.argv[1]
    runs = int(sys.argv[2]) if len(sys.argv) > 2 else 3

    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    with open(manifest["runtime_path"], "r", encoding="utf-8") as f:
        runtime_src = f.read()

    ns = {"__name__": "__main__"}
    exec(compile(runtime_src, "<hakimi-runtime>", "exec"), ns)

    # 放开哈基米 Python 运行时循环步数限制（使用官方标准库 豆包小助手.限制步数）
    ns["豆包小助手"] = ns["__hkm_import"]("豆包小助手")
    ns["豆包小助手"].限制步数(100_000_000)

    results = {}
    real_stdout = sys.stdout

    for name, body_path in manifest["benchmarks"].items():
        with open(body_path, "r", encoding="utf-8") as f:
            body_src = f.read()
        code_obj = compile(body_src, f"hkm_{name}.py", "exec")

        # 1 warmup
        ns["豆包小助手"].重置计数()
        buf = io.StringIO()
        sys.stdout = buf
        try:
            exec(code_obj, ns)
        finally:
            sys.stdout = real_stdout

        times = []
        checksum_val = None
        for _ in range(runs):
            ns["豆包小助手"].重置计数()
            buf = io.StringIO()
            sys.stdout = buf
            t0 = time.perf_counter()
            try:
                exec(code_obj, ns)
            finally:
                t1 = time.perf_counter()
                sys.stdout = real_stdout
            times.append(round((t1 - t0) * 1000.0, 6))
            raw = buf.getvalue().strip().splitlines()[-1].strip()
            checksum_val = int(float(raw))

        med = sorted(times)[runs // 2]
        results[name] = {
            "checksum": checksum_val,
            "median_ms": round(med, 6),
            "runs_ms": times,
        }

    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
