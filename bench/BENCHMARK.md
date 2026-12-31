# 哈基米语言 (Hakimi Lang) 原生 AArch64 性能基准报告

> **零 JS / 零 Node / 零 LLVM / 零 libc**：全部 `.hkm` 基准均由三阶段自举产物 `build/hakimi-stage2` 在 `env PATH=/nonexistent` 下直接编译为**静态零-libc Linux AArch64 ELF-64 机器码**，并在同一空 `PATH` 环境下实测运行。

---

## 一键复现

```bash
# 1. 完成三阶段零工具链自举（确保 build/hakimi-stage2 == build/hakimi-stage3）
bash bootstrap/verify_selfhost.sh selfhost

# 2. 运行原生 AArch64 基准（大核绑核 CPU 15，warmup=2，7 次中位数，强校验与 C 100% 一致）
bash bench/run_native_bench.sh
```

可选环境变量：`HAKIMI_PIN_CPU=15`、`HAKIMI_WARMUP=2`、`HAKIMI_RUNS=7`。

---

## 测试方法与对标说明

- **测量工具**：[`bench/measure.c`](./measure.c)（C11 `vfork` + `wait4` + `CLOCK_MONOTONIC` 进程级真实耗时与峰值 RSS，`sched_setaffinity` 绑定大核）。
- **对标基线**：
  - 同算法 C 源码 [`bench/programs/c/`](./programs/c/) 使用 `clang -O3` 编译为本地 AArch64 ELF。
  - **Blood 0.0.28 参考线**：`collatz(1..=1,000,000)` = **128.10 ms**（校验和 `131434424`）。
- **防鱼灾保护开关**：默认模式开启 100,000 步循环 / 2048 层递归 `🚨 吃429了` 保护；基准编译显式传入 `--无限额度` 关闭计步器以测纯算力天花板。
- **校验和强校验**：每次运行自动比对完整标准输出，任何一比特偏差直接判定失败。

---

## 实测数据（Linux AArch64, Cortex-X925 CPU 15, `--无限额度`）

完整机器可读结果保存在 [`bench/results_native.json`](./results_native.json)：

| 基准任务 | 校验和 | 🐱 Hakimi 原生 ELF (`ms`) | C `clang -O3` (`ms`) | Hakimi / C | 原生峰值 RSS | ELF 体积 |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: |
| **`collatz(1..=1,000,000)`** | `131434424` | **79.960** | 74.037 | **1.08×** | 872 KiB | 41,304 B |
| **`collatz(1..50,000)`** | `5025114` | **3.099** | 3.388 | **0.92×** | 876 KiB | 41,208 B |
| **`primes(30,000)`** | `3245` | **1.109** | 1.327 | **0.84×** | 876 KiB | 41,768 B |
| **`fib(30)`** | `832040` | **5.030** | 1.734 | 2.90× | 876 KiB | 41,144 B |
| **`loop_sum(500,000)`** | `125000250000` | **0.390** | 0.331 | 1.18× | 876 KiB | 41,176 B |

- **Blood 0.0.28 目标达成**：`collatz(1M)` = **79.960 ms** <= `128.10 ms`（**1.60× Blood 0.0.28**）。

---

## 目录清单

| 文件 / 目录 | 说明 |
| :--- | :--- |
| [`bench/run_native_bench.sh`](./run_native_bench.sh) | 原生基准总控脚本（编译测量器 + C `clang -O3` + Stage-2 原生 ELF + 校验和与 Blood 目标断言） |
| [`bench/measure.c`](./measure.c) | 进程级 `CLOCK_MONOTONIC` 计时与 `rusage` RSS 精准测量器 |
| [`bench/programs/hakimi/`](./programs/hakimi/) | 5 个纯 `.hkm` 基准源码（`collatz_1m.hkm`, `fib.hkm`, `collatz.hkm`, `primes.hkm`, `loop_sum.hkm`） |
| [`bench/programs/c/`](./programs/c/) | 等价 C11 基准源码（`collatz_1m.c`, `fib.c`, `collatz_50k.c`, `primes.c`, `loop_sum.c`） |
| [`bench/results_native.json`](./results_native.json) | 最新实测 JSON 报告 |
