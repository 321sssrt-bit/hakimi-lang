import * as fs from 'node:fs';
import * as path from 'node:path';
import { compile, formatDiagnostic } from './index.js';

interface BuildTarget {
  src: string;
  out: string;
  bareModule: boolean;
  runtimeImport: string;
}

const TARGETS: BuildTarget[] = [
  { src: 'stdlib/诊断.hkm', out: 'stdlib/诊断.mjs', bareModule: true, runtimeImport: '' },
  { src: 'stdlib/标准库.hkm', out: 'stdlib/标准库.mjs', bareModule: true, runtimeImport: '' },
  { src: 'stdlib/运行时.hkm', out: 'stdlib/运行时.mjs', bareModule: true, runtimeImport: '' },
  { src: 'compiler/词法定义.hkm', out: 'compiler/词法定义.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/词法.hkm', out: 'compiler/词法.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/语法.hkm', out: 'compiler/语法.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/猫德检查.hkm', out: 'compiler/猫德检查.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/生成JS.hkm', out: 'compiler/生成JS.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/生成Python.hkm', out: 'compiler/生成Python.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/哈基米化.hkm', out: 'compiler/哈基米化.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/入口.hkm', out: 'compiler/入口.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/交互终端.hkm', out: 'compiler/交互终端.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/命令行.hkm', out: 'compiler/命令行.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
  { src: 'compiler/工坊入口.hkm', out: 'compiler/工坊入口.mjs', bareModule: false, runtimeImport: '../stdlib/运行时.mjs' },
];

const outRoot = path.resolve(process.argv[2] ?? 'build/stage1');
const repoRoot = process.cwd();

// 1. Copy thin JS host bridge files
const hostSrcDir = path.join(repoRoot, 'host');
const hostOutDir = path.join(outRoot, 'host');
fs.mkdirSync(hostOutDir, { recursive: true });
for (const entry of fs.readdirSync(hostSrcDir)) {
  if (entry.endsWith('.mjs') || entry.endsWith('.js')) {
    fs.copyFileSync(path.join(hostSrcDir, entry), path.join(hostOutDir, entry));
  }
}

// 2. Compile every pure .hkm stdlib & compiler module with --严格猫德
let hasError = false;
for (const target of TARGETS) {
  const srcPath = path.join(repoRoot, target.src);
  const outPath = path.join(outRoot, target.out);
  const source = fs.readFileSync(srcPath, 'utf8');
  const result = compile(source, {
    target: 'js',
    strictCat: true,
    moduleMode: true,
    bareModule: target.bareModule,
    runtimeImport: target.runtimeImport,
    filename: target.src,
  });

  for (const diag of result.diagnostics) {
    if (diag.severity === 'error') {
      console.error(`[Stage-0] ${target.src}: ${formatDiagnostic(diag, source)}`);
    }
  }

  if (!result.ok) {
    hasError = true;
    continue;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, result.code, 'utf8');
}

if (hasError) {
  process.exit(1);
}

console.log(`[Stage-0] 成功将 ${TARGETS.length} 个纯 .hkm 模块编译到 ${outRoot}`);
