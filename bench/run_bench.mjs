#!/usr/bin/env node
/**
 * 哈基米语言 (Hakimi Lang) 性能基准测试总控脚本
 * 一键复现：node bench/run_bench.mjs
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

import { compile, executeJS } from '../dist/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BENCH_DIR = __dirname;
const SAMPLES_DIR = path.join(BENCH_DIR, 'compile_samples');
const PROGRAMS_DIR = path.join(BENCH_DIR, 'programs');
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'hakimi-bench-'));

const EXPECTED_CHECKSUMS = {
  fib: 832040,
  collatz: 5025114,
  primes: 3245,
  loop_sum: 125000250000,
};

const WORKLOAD_ORDER = ['fib', 'collatz', 'primes', 'loop_sum'];

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function round(val, digits = 3) {
  const factor = 10 ** digits;
  return Math.round(val * factor) / factor;
}

function countLines(text) {
  const trimmed = text.endsWith('\n') ? text.slice(0, -1) : text;
  return trimmed.length === 0 ? 0 : trimmed.split('\n').length;
}

function runCmd(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
    ...opts,
  }).trim();
}

function collectSystemInfo() {
  const safeCmd = (cmd, args) => {
    try {
      return runCmd(cmd, args);
    } catch {
      return 'unknown';
    }
  };
  return {
    os: `${safeCmd('sw_vers', ['-productName'])} ${safeCmd('sw_vers', ['-productVersion'])} (${safeCmd('sw_vers', ['-buildVersion'])})`,
    arch: `${os.platform()} ${os.arch()}`,
    cpu: safeCmd('sysctl', ['-n', 'machdep.cpu.brand_string']),
    cores: Number(safeCmd('sysctl', ['-n', 'hw.ncpu'])) || os.cpus().length,
    memory_gb: Math.round(os.totalmem() / (1024 ** 3)),
    toolchains: {
      clang: safeCmd('clang', ['--version']).split('\n')[0],
      swiftc: safeCmd('swiftc', ['--version']).split('\n')[0],
      node: process.version,
      python3: safeCmd('python3', ['--version']),
      ruby: safeCmd('ruby', ['--version']),
    },
  };
}

/**
 * 构造 3 个规模的合法 .hkm 编译基准源文件（小 ~30 行、中 ~300 行、大 ~2,000 行）
 */
function buildCompileSamples() {
  fs.mkdirSync(SAMPLES_DIR, { recursive: true });

  // 1. Small (~30 行)：与 small.c / small.swift 同等算法
  const smallSrc = `# 哈基米编译基准（小文件 ~30 行）
大肥鱼 斐波那契(n) {
    如果 n <= 1 {
        我去吃饭了 n 喵
    }
    我去吃饭了 斐波那契(n - 1) + 斐波那契(n - 2) 喵
}

大肥鱼 统计素数(上限) {
    哈基米 数量 = 0 喵
    哈基米 n = 2 喵
    曼波 (n <= 上限) {
        哈基米 是素数 = 满血 喵
        哈基米 d = 2 喵
        曼波 (d * d <= n) {
            如果 n % d 极其 0 {
                是素数 = 幻觉 喵
                吃饱了 喵
            }
            d = d + 1 喵
        }
        如果 是素数 {
            数量 = 数量 + 1 喵
        }
        n = n + 1 喵
    }
    我去吃饭了 数量 喵
}

大白饭(斐波那契(20), 统计素数(200)) 喵
`;

  // 生成结构丰富的模块块（每块 32 行，含函数、类、循环、条件、异常、数组对象操作）
  const makeModuleBlock = (idx) => `大肥鱼 干饭计算_${idx}(饭量, 倍率) {
    哈基米 累计 = 0 喵
    哈基米 i = 1 喵
    哈基米 菜单 = [1, 2, 3, 5, 8] 喵
    哈基米 详情 = { 编号: ${idx}, 招牌: "大肥鱼盖饭" } 喵
    曼波 (i <= 饭量) {
        如果 i % 2 极其 0 {
            累计 = 累计 + i * 倍率 喵
        } 阿西噶 {
            累计 = 累计 + i + 菜单[0] 喵
        }
        i = i + 1 喵
    }
    嗯用户 {
        如果 累计 < 0 {
            哈气 "饭碗漏了" 喵
        }
    } 北美大豆包 (err) {
        累计 = 0 喵
    }
    我去吃饭了 累计 + 详情.编号 喵
}

哦鲸鲸 哈基米食堂_${idx} {
    大肥鱼 初始化(名字) {
        本鲸.名字 = 名字 喵
        本鲸.饭碗数 = ${idx} 喵
    }
    大肥鱼 报数(增量) {
        我去吃饭了 本鲸.饭碗数 + 增量 喵
    }
}
`;

  const header = `# 哈基米编译速度基准测试文件 🐱🐟🍚
南北绿豆 赛博算命 喵
南北绿豆 哈基米工具箱 喵

`;

  // 2. Medium (~300 行): header (4行) + 9 块 + footer
  const mediumBlocks = [];
  for (let i = 1; i <= 9; i++) mediumBlocks.push(makeModuleBlock(i));
  const mediumFooter = `哈基米 汇总 = 0 喵
汇总 = 汇总 + 干饭计算_1(10, 2) 喵
哈基米 店铺 = 新建 哈基米食堂_1("喵喵大排档") 喵
大白饭(店铺.报数(汇总)) 喵
`;
  const mediumSrc = header + mediumBlocks.join('\n') + mediumFooter;

  // 3. Large (2,000 行): header (4行) + 60 块 + footer
  const largeBlocks = [];
  for (let i = 1; i <= 60; i++) largeBlocks.push(makeModuleBlock(i));
  const largeFooter = `哈基米 总饭量 = 0 喵
总饭量 = 总饭量 + 干饭计算_1(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_10(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_20(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_30(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_40(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_50(10, 2) 喵
总饭量 = 总饭量 + 干饭计算_60(10, 2) 喵
哈基米 总店 = 新建 哈基米食堂_60("哈基米宇宙总店") 喵
哈基米 最终结果 = 总店.报数(总饭量) 喵
如果 最终结果 > 0 {
    大白饭("编译基准大文件校验通过:", 最终结果) 喵
} 阿西噶 {
    大白饭("空碗") 喵
}
# 哈基米 2000 行达成喵！
`;
  const largeSrc = header + largeBlocks.join('\n') + '\n' + largeFooter;

  const files = {
    small: { path: path.join(SAMPLES_DIR, 'small.hkm'), src: smallSrc },
    medium: { path: path.join(SAMPLES_DIR, 'medium.hkm'), src: mediumSrc },
    large: { path: path.join(SAMPLES_DIR, 'large.hkm'), src: largeSrc },
  };

  for (const [key, item] of Object.entries(files)) {
    fs.writeFileSync(item.path, item.src, 'utf8');
    item.lines = countLines(item.src);
    item.bytes = Buffer.byteLength(item.src, 'utf8');
    // 校验所有样本均能零错误编译为 JS 与 Python
    for (const target of ['js', 'py']) {
      const res = compile(item.src, { target, includeRuntime: target === 'py' });
      if (!res.ok) {
        throw new Error(`编译样本 ${key}.hkm -> ${target} 失败: ${JSON.stringify(res.diagnostics)}`);
      }
    }
  }

  return files;
}

function benchHakimiCompile(src, target, warmupRuns = 2, timedRuns = 5) {
  const opts = { target, includeRuntime: target === 'py' };
  for (let i = 0; i < warmupRuns; i++) {
    const r = compile(src, opts);
    if (!r.ok) throw new Error(`Hakimi compile failed for ${target}`);
  }
  const times = [];
  let outputBytes = 0;
  for (let i = 0; i < timedRuns; i++) {
    const t0 = performance.now();
    const r = compile(src, opts);
    const t1 = performance.now();
    if (!r.ok) throw new Error(`Hakimi compile failed for ${target}`);
    times.push(round(t1 - t0, 4));
    outputBytes = Buffer.byteLength(r.code, 'utf8');
  }
  const med = median(times);
  const lines = countLines(src);
  return {
    lines,
    output_bytes: outputBytes,
    median_ms: round(med, 4),
    runs_ms: times,
    loc_per_sec: Math.round(lines / (med / 1000)),
  };
}

function benchNativeCompile(cmd, args, srcPath, warmupRuns = 1, timedRuns = 5) {
  const lines = countLines(fs.readFileSync(srcPath, 'utf8'));
  for (let i = 0; i < warmupRuns; i++) {
    execFileSync(cmd, args, { stdio: 'pipe' });
  }
  const times = [];
  for (let i = 0; i < timedRuns; i++) {
    const t0 = performance.now();
    execFileSync(cmd, args, { stdio: 'pipe' });
    const t1 = performance.now();
    times.push(round(t1 - t0, 3));
  }
  const med = median(times);
  return {
    lines,
    median_ms: round(med, 3),
    runs_ms: times,
    loc_per_sec: Math.round(lines / (med / 1000)),
  };
}

function runPart1CompileBench(samples) {
  console.log('\n================ 第一部分：编译效率基准（Compile Speed） ================');

  const hakimiJs = {};
  const hakimiPy = {};
  for (const size of ['small', 'medium', 'large']) {
    hakimiJs[size] = benchHakimiCompile(samples[size].src, 'js', 2, 5);
    hakimiPy[size] = benchHakimiCompile(samples[size].src, 'py', 2, 5);
  }

  // 同等算法（small ~30行 & bench ~100行）原生编译器对比
  const smallC = path.join(SAMPLES_DIR, 'small.c');
  const smallSwift = path.join(SAMPLES_DIR, 'small.swift');
  const benchC = path.join(PROGRAMS_DIR, 'c', 'bench.c');
  const benchSwift = path.join(PROGRAMS_DIR, 'swift', 'bench.swift');

  const native = {
    clang_small: benchNativeCompile(
      'clang',
      ['-O3', smallC, '-o', path.join(TMP_DIR, 'small_c')],
      smallC,
      1,
      5,
    ),
    swiftc_small: benchNativeCompile(
      'swiftc',
      ['-O', smallSwift, '-o', path.join(TMP_DIR, 'small_swift')],
      smallSwift,
      1,
      5,
    ),
    clang_bench: benchNativeCompile(
      'clang',
      ['-O3', benchC, '-o', path.join(TMP_DIR, 'bench_c')],
      benchC,
      1,
      5,
    ),
    swiftc_bench: benchNativeCompile(
      'swiftc',
      ['-O', benchSwift, '-o', path.join(TMP_DIR, 'bench_swift')],
      benchSwift,
      1,
      5,
    ),
  };

  console.log('\n[Hakimi 编译器吞吐率（进程内 compile()，预热后 5 次中位数）]');
  console.table([
    {
      样本: `小文件 (${samples.small.lines} 行)`,
      'JS 后端 (ms)': hakimiJs.small.median_ms,
      'JS 吞吐 (LOC/s)': hakimiJs.small.loc_per_sec.toLocaleString(),
      'Py 后端 (ms)': hakimiPy.small.median_ms,
      'Py 吞吐 (LOC/s)': hakimiPy.small.loc_per_sec.toLocaleString(),
    },
    {
      样本: `中文件 (${samples.medium.lines} 行)`,
      'JS 后端 (ms)': hakimiJs.medium.median_ms,
      'JS 吞吐 (LOC/s)': hakimiJs.medium.loc_per_sec.toLocaleString(),
      'Py 后端 (ms)': hakimiPy.medium.median_ms,
      'Py 吞吐 (LOC/s)': hakimiPy.medium.loc_per_sec.toLocaleString(),
    },
    {
      样本: `大文件 (${samples.large.lines} 行)`,
      'JS 后端 (ms)': hakimiJs.large.median_ms,
      'JS 吞吐 (LOC/s)': hakimiJs.large.loc_per_sec.toLocaleString(),
      'Py 后端 (ms)': hakimiPy.large.median_ms,
      'Py 吞吐 (LOC/s)': hakimiPy.large.loc_per_sec.toLocaleString(),
    },
  ]);

  console.log('[同等算法编译耗时对比（Hakimi 进程内转译 vs clang -O3 / swiftc -O 原生 AOT 进程）]');
  console.table([
    {
      编译器: 'Hakimi -> JS (small.hkm)',
      行数: samples.small.lines,
      '中位数耗时 (ms)': hakimiJs.small.median_ms,
      '吞吐率 (LOC/s)': hakimiJs.small.loc_per_sec.toLocaleString(),
    },
    {
      编译器: 'Hakimi -> Python (small.hkm)',
      行数: samples.small.lines,
      '中位数耗时 (ms)': hakimiPy.small.median_ms,
      '吞吐率 (LOC/s)': hakimiPy.small.loc_per_sec.toLocaleString(),
    },
    {
      编译器: 'clang -O3 (small.c)',
      行数: native.clang_small.lines,
      '中位数耗时 (ms)': native.clang_small.median_ms,
      '吞吐率 (LOC/s)': native.clang_small.loc_per_sec.toLocaleString(),
    },
    {
      编译器: 'swiftc -O (small.swift)',
      行数: native.swiftc_small.lines,
      '中位数耗时 (ms)': native.swiftc_small.median_ms,
      '吞吐率 (LOC/s)': native.swiftc_small.loc_per_sec.toLocaleString(),
    },
    {
      编译器: 'clang -O3 (bench.c 全套 4 题)',
      行数: native.clang_bench.lines,
      '中位数耗时 (ms)': native.clang_bench.median_ms,
      '吞吐率 (LOC/s)': native.clang_bench.loc_per_sec.toLocaleString(),
    },
    {
      编译器: 'swiftc -O (bench.swift 全套 4 题)',
      行数: native.swiftc_bench.lines,
      '中位数耗时 (ms)': native.swiftc_bench.median_ms,
      '吞吐率 (LOC/s)': native.swiftc_bench.loc_per_sec.toLocaleString(),
    },
  ]);

  return { hakimiJs, hakimiPy, native };
}

async function runHakimiJSBench(runs = 3) {
  const pure = {};
  const compileAndRun = {};

  for (const name of WORKLOAD_ORDER) {
    const hkmPath = path.join(PROGRAMS_DIR, 'hakimi', `${name}.hkm`);
    const src = fs.readFileSync(hkmPath, 'utf8');
    const compiled = compile(src, { target: 'js', includeRuntime: false });
    if (!compiled.ok) {
      throw new Error(`Hakimi -> JS compile failed for ${name}: ${JSON.stringify(compiled.diagnostics)}`);
    }

    const hooks = {
      maxLoopTicks: 100_000_000,
      onPrint: () => {},
    };

    // 1. 纯执行耗时（不含编译）
    // 预热 4 次，让 V8 TurboFan 将 __hkm 运行时辅助函数完全稳定优化
    for (let w = 0; w < 4; w++) {
      const warmRes = await executeJS(compiled.code, hooks);
      if (warmRes.error) throw new Error(`Hakimi JS runtime error in ${name}: ${warmRes.error.message}`);
    }

    const pureTimes = [];
    let checksum = null;
    for (let r = 0; r < runs; r++) {
      const t0 = performance.now();
      const res = await executeJS(compiled.code, hooks);
      const t1 = performance.now();
      if (res.error) throw new Error(`Hakimi JS runtime error in ${name}: ${res.error.message}`);
      pureTimes.push(round(t1 - t0, 4));
      checksum = Number(res.output[res.output.length - 1].trim());
    }

    pure[name] = {
      checksum,
      median_ms: round(median(pureTimes), 4),
      runs_ms: pureTimes,
    };

    // 2. 编译 + 运行总耗时
    // 预热 1 次
    {
      const c = compile(src, { target: 'js', includeRuntime: false });
      await executeJS(c.code, hooks);
    }
    const totalTimes = [];
    for (let r = 0; r < runs; r++) {
      const t0 = performance.now();
      const c = compile(src, { target: 'js', includeRuntime: false });
      const res = await executeJS(c.code, hooks);
      const t1 = performance.now();
      if (!c.ok || res.error) throw new Error(`Hakimi JS compile+run failed in ${name}`);
      totalTimes.push(round(t1 - t0, 4));
    }

    compileAndRun[name] = {
      checksum,
      median_ms: round(median(totalTimes), 4),
      runs_ms: totalTimes,
    };
  }

  return { pure, compileAndRun };
}

function runHakimiPythonBench(runs = 3) {
  // 提取 Python 运行时与各题编译结果
  const runtimeCompiled = compile('', { target: 'py', includeRuntime: true });
  if (!runtimeCompiled.ok) throw new Error('Failed to generate Hakimi Python runtime');

  const runtimePath = path.join(TMP_DIR, 'hkm_runtime.py');
  fs.writeFileSync(runtimePath, runtimeCompiled.code, 'utf8');

  const manifest = {
    runtime_path: runtimePath,
    benchmarks: {},
  };

  const standalonePaths = {};
  for (const name of WORKLOAD_ORDER) {
    const hkmPath = path.join(PROGRAMS_DIR, 'hakimi', `${name}.hkm`);
    const src = fs.readFileSync(hkmPath, 'utf8');
    const bodyCompiled = compile(src, { target: 'py', includeRuntime: false });
    if (!bodyCompiled.ok) {
      throw new Error(`Hakimi -> Py compile failed for ${name}: ${JSON.stringify(bodyCompiled.diagnostics)}`);
    }
    const bodyPath = path.join(TMP_DIR, `hkm_body_${name}.py`);
    fs.writeFileSync(bodyPath, bodyCompiled.code, 'utf8');
    manifest.benchmarks[name] = bodyPath;

    // 同时生成完整独立 .py 文件（使用 豆包小助手.限制步数(100000000) 放开上限）
    const standaloneSrc =
      runtimeCompiled.code +
      '\n豆包小助手 = __hkm_import("豆包小助手")\n豆包小助手.限制步数(100000000)\n\n' +
      bodyCompiled.code;
    const standalonePath = path.join(TMP_DIR, `hkm_standalone_${name}.py`);
    fs.writeFileSync(standalonePath, standaloneSrc, 'utf8');
    standalonePaths[name] = standalonePath;
  }

  const manifestPath = path.join(TMP_DIR, 'hkm_py_manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

  // 1. 进程内纯执行耗时（与其余语言完全同口径）
  const runnerPath = path.join(PROGRAMS_DIR, 'hakimi', 'run_hakimi_py.py');
  const rawInProcess = runCmd('python3', [runnerPath, manifestPath, String(runs)]);
  const inProcess = JSON.parse(rawInProcess);

  // 2. 独立 python3 进程冷启动 + 运行校验（验证独立生成文件可 100% 直接运行）
  const cliCold = {};
  for (const name of WORKLOAD_ORDER) {
    // 1 warmup + 3 runs
    runCmd('python3', [standalonePaths[name]]);
    const times = [];
    let checksum = null;
    for (let r = 0; r < runs; r++) {
      const t0 = performance.now();
      const out = runCmd('python3', [standalonePaths[name]]);
      const t1 = performance.now();
      times.push(round(t1 - t0, 3));
      checksum = Number(out.trim().splitlines ? out.trim() : out.trim().split('\n').pop().trim());
    }
    cliCold[name] = {
      checksum,
      median_ms: round(median(times), 3),
      runs_ms: times,
    };
  }

  return { inProcess, cliCold };
}

async function runPart2RuntimeBench() {
  console.log('\n================ 第二部分：运行效率基准（Runtime Speed） ================');
  const runs = 3;

  const benchCBin = path.join(TMP_DIR, 'bench_c');
  const benchSwiftBin = path.join(TMP_DIR, 'bench_swift');
  if (!fs.existsSync(benchCBin)) {
    execFileSync('clang', ['-O3', path.join(PROGRAMS_DIR, 'c', 'bench.c'), '-o', benchCBin]);
  }
  if (!fs.existsSync(benchSwiftBin)) {
    execFileSync('swiftc', ['-O', path.join(PROGRAMS_DIR, 'swift', 'bench.swift'), '-o', benchSwiftBin]);
  }

  console.log('-> 正在运行 C (clang -O3)...');
  const cRes = JSON.parse(runCmd(benchCBin, ['30', '50000', '30000', '500000', String(runs)]));

  console.log('-> 正在运行 Swift (swiftc -O)...');
  const swiftRes = JSON.parse(runCmd(benchSwiftBin, ['30', '50000', '30000', '500000', String(runs)]));

  console.log('-> 正在运行 Node.js (原生 JS)...');
  const nodeRes = JSON.parse(
    runCmd('node', [path.join(PROGRAMS_DIR, 'js', 'bench.mjs'), '30', '50000', '30000', '500000', String(runs)]),
  );

  console.log('-> 正在运行 Hakimi (JS 后端)...');
  const hakimiJsRes = await runHakimiJSBench(runs);

  console.log('-> 正在运行 Python 3 (原生)...');
  const pyRes = JSON.parse(
    runCmd('python3', [path.join(PROGRAMS_DIR, 'python', 'bench.py'), '30', '50000', '30000', '500000', String(runs)]),
  );

  console.log('-> 正在运行 Hakimi (Python 后端)...');
  const hakimiPyRes = runHakimiPythonBench(runs);

  console.log('-> 正在运行 Ruby...');
  const rubyRes = JSON.parse(
    runCmd('ruby', [path.join(PROGRAMS_DIR, 'ruby', 'bench.rb'), '30', '50000', '30000', '500000', String(runs)]),
  );

  const allTargets = {
    'C (clang -O3)': cRes,
    'Swift (swiftc -O)': swiftRes,
    'Node.js (JS)': nodeRes,
    'Hakimi (JS 纯运行)': hakimiJsRes.pure,
    'Hakimi (JS 编译+运行)': hakimiJsRes.compileAndRun,
    'Python 3': pyRes,
    'Hakimi (Py 纯运行)': hakimiPyRes.inProcess,
    'Hakimi (Py 独立CLI)': hakimiPyRes.cliCold,
    'Ruby': rubyRes,
  };

  // 严格校验所有语言在所有基准上的 Checksum 是否 100% 一致
  console.log('\n[校验和一致性验证]');
  for (const [label, data] of Object.entries(allTargets)) {
    for (const name of WORKLOAD_ORDER) {
      const actual = data[name].checksum;
      const expected = EXPECTED_CHECKSUMS[name];
      if (actual !== expected) {
        throw new Error(
          `校验和不匹配! ${label} / ${name}: 实际=${actual}, 预期=${expected}`,
        );
      }
    }
  }
  console.log(
    `✅ 全部 ${Object.keys(allTargets).length} 组测试 × ${WORKLOAD_ORDER.length} 项基准校验和 100% 一致！` +
      ` (fib=${EXPECTED_CHECKSUMS.fib}, collatz=${EXPECTED_CHECKSUMS.collatz}, primes=${EXPECTED_CHECKSUMS.primes}, loop_sum=${EXPECTED_CHECKSUMS.loop_sum})`,
  );

  const rows = Object.entries(allTargets).map(([label, data]) => ({
    '语言 / 运行时': label,
    'fib(30) ms': round(data.fib.median_ms, 3),
    'collatz(50k) ms': round(data.collatz.median_ms, 3),
    'primes(30k) ms': round(data.primes.median_ms, 3),
    'loop_sum(500k) ms': round(data.loop_sum.median_ms, 3),
  }));

  console.log('\n[运行效率对比表（预热后 3 次中位数，单位 ms，越低越快）]');
  console.table(rows);

  return allTargets;
}

async function main() {
  try {
    const system = collectSystemInfo();
    console.log('🐱🐟🍚 哈基米语言 (Hakimi Lang) 性能基准测试开始！');
    console.log(`环境：${system.cpu} (${system.cores} cores, ${system.memory_gb} GB) | ${system.os}`);
    console.log(`工具链：Node ${system.toolchains.node} | ${system.toolchains.python3} | ${system.toolchains.ruby}`);

    const samples = buildCompileSamples();
    const compileResults = runPart1CompileBench(samples);
    const runtimeResults = await runPart2RuntimeBench();

    const fullReport = {
      timestamp: new Date().toISOString(),
      system,
      expected_checksums: EXPECTED_CHECKSUMS,
      compile: compileResults,
      runtime: runtimeResults,
    };

    const resultsPath = path.join(BENCH_DIR, 'results.json');
    fs.writeFileSync(resultsPath, JSON.stringify(fullReport, null, 2) + '\n', 'utf8');
    console.log(`\n📄 完整原始数据已保存至：${resultsPath}`);
  } finally {
    fs.rmSync(TMP_DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('❌ 基准测试失败:', err);
  process.exit(1);
});
