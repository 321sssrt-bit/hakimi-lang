#!/usr/bin/env node
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  analyze,
  compile,
  formatDiagnostic,
  hakimify,
  parse,
  run,
  tokenize,
} from '../index.js';
import type { CompileTarget } from '../types/options.js';
import { startRepl } from './repl.js';

function getVersion(): string {
  try {
    const currentFile = fileURLToPath(import.meta.url);
    const pkgPath = path.resolve(path.dirname(currentFile), '../../package.json');
    const raw = fs.readFileSync(pkgPath, 'utf8');
    const parsed = JSON.parse(raw) as { version?: string };
    return parsed.version ?? '0.1.0';
  } catch {
    return '0.1.0';
  }
}

function printHelp(): void {
  const version = getVersion();
  console.log(`
🐱 哈基米语言 (Hakimi Lang) CLI v${version} 🐟🍚
一门可爱、搞笑、纯中文、充满 AI 娘化与猫猫热梗的脚本编程语言喵！

用法：
  hakimi <file.hkm> [--严格猫德]                    快捷运行哈基米脚本
  hakimi run <file.hkm> [--严格猫德 | --strict-cat] 运行哈基米脚本（支持 豆包() 终端输入）
  hakimi build <file.hkm> [选项]                    编译为 JavaScript 或 Python
  hakimi check <file.hkm> [--严格猫德]              仅做词法、语法与猫德静态检查
  hakimi 哈基米化 <file.js|file.py> [-o <outFile>]  把 JS / Python 一键哈基米化！(别名: hakimify)
  hakimi repl [--严格猫德]                          启动可爱交互式 REPL
  hakimi --help | -h                                显示本帮助信息
  hakimi --version | -v                             显示当前版本号

build 选项：
  --target, -t <js|py>   目标语言（默认 js）
  -o, --out <outFile>    输出文件路径（省略则打印到标准输出）
  --严格猫德, --strict-cat 开启严格猫德检查（每句必须写“喵”）
  --no-runtime           不内联运行时初始化声明

哈基米化 (hakimify) 选项：
  -o, --out <outFile>    将生成的 .hkm 代码写入文件
  --lang <js|py|auto>    显式指定源语言（默认按文件后缀自动识别）

示例：
  hakimi examples/hello.hkm
  hakimi run examples/dafeiyu_ganfan.hkm --严格猫德
  hakimi build examples/hello.hkm --target py -o hello.py
  hakimi check examples/ai_girls_party.hkm --严格猫德
  hakimi 哈基米化 app.js -o app.hkm
  hakimi repl
`);
}

function readSourceFile(filePath: string): string {
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    console.error(
      `🐟 [大肥鱼赛博幻觉] 找不到文件「${filePath}」！本鲸翻遍文件夹也没找到这碗饭喵~`,
    );
    process.exit(1);
  }
  return fs.readFileSync(resolved, 'utf8');
}

function writeOutputFile(outPath: string, content: string): void {
  const resolved = path.resolve(outPath);
  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  fs.writeFileSync(resolved, content, 'utf8');
}

/**
 * 创建同步终端输入读取器，供 豆包() 使用。
 * - 交互式终端：优先通过 /dev/tty（或 fd 0）逐字节读取 UTF-8 行，避免阻塞异常或乱码
 * - 管道/非 TTY：惰性读取 stdin 全部内容按行队列消费，读完或不可读时优雅降级返回「神秘路人」
 */
function createSyncInputReader(): (promptText: string) => string {
  let pipedLines: string[] | null = null;
  let pipedIndex = 0;

  return (promptText: string): string => {
    if (process.stdin.isTTY) {
      if (promptText) {
        process.stdout.write(promptText);
      }

      let fd = 0;
      let shouldClose = false;
      try {
        fd = fs.openSync('/dev/tty', 'r');
        shouldClose = true;
      } catch {
        fd = 0;
      }

      try {
        const chunks: Buffer[] = [];
        const buf = Buffer.alloc(1);
        while (true) {
          let bytesRead = 0;
          try {
            bytesRead = fs.readSync(fd, buf, 0, 1, null);
          } catch (err) {
            const code = (err as NodeJS.ErrnoException).code;
            if (code === 'EAGAIN' || code === 'EWOULDBLOCK') {
              continue;
            }
            return '神秘路人';
          }
          if (bytesRead === 0) break;
          const byte = buf[0];
          if (byte === 0x0a) break; // '\n'
          if (byte !== 0x0d) {
            chunks.push(Buffer.from([byte]));
          }
        }
        return Buffer.concat(chunks).toString('utf8');
      } finally {
        if (shouldClose) {
          try {
            fs.closeSync(fd);
          } catch {
            // ignore
          }
        }
      }
    }

    // 非 TTY（管道、重定向或无标准输入环境）：优雅降级
    if (pipedLines === null) {
      try {
        const raw = fs.readFileSync(0, 'utf8');
        pipedLines = raw.length > 0 ? raw.split(/\r?\n/) : [];
      } catch {
        pipedLines = [];
      }
    }

    if (pipedIndex < pipedLines.length) {
      const line = pipedLines[pipedIndex++];
      if (line !== '' || pipedIndex < pipedLines.length) {
        return line;
      }
    }

    console.log(
      `💬 [豆包] ${promptText ? `${promptText} ` : ''}（非交互终端且无管道输入，已自动填入「神秘路人」）`,
    );
    return '神秘路人';
  };
}

function isStrictCatFlag(arg: string): boolean {
  return arg === '--严格猫德' || arg === '--strict-cat';
}

async function handleRun(args: string[]): Promise<void> {
  let filePath: string | null = null;
  let strictCat = false;

  for (const arg of args) {
    if (isStrictCatFlag(arg)) {
      strictCat = true;
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    } else if (arg.startsWith('-')) {
      console.error(`🐱 [猫德学院] 未知参数「${arg}」，试试 hakimi --help 看看用法喵！`);
      process.exitCode = 1;
      return;
    } else if (filePath === null) {
      filePath = arg;
    }
  }

  if (!filePath) {
    console.error('🐱 [猫德学院] 请指定要运行的 .hkm 文件路径，例如：hakimi run hello.hkm');
    process.exitCode = 1;
    return;
  }

  const source = readSourceFile(filePath);
  const readInput = createSyncInputReader();
  let exitSignalCode: number | null = null;

  const result = await run(source, {
    strictCat,
    filename: filePath,
    hooks: {
      onPrint: (text: string) => {
        console.log(text);
      },
      onInput: (promptText: string) => readInput(promptText),
      onExit: (code: number) => {
        exitSignalCode = code;
      },
    },
  });

  for (const diag of result.diagnostics) {
    const formatted = formatDiagnostic(diag, source);
    if (diag.severity === 'error') {
      console.error(formatted);
    } else {
      console.warn(formatted);
    }
  }

  if (result.error) {
    console.error(formatDiagnostic(result.error.diagnostic, source));
    process.exitCode = 1;
    return;
  }

  if (!result.ok) {
    process.exitCode = 1;
    return;
  }

  if (exitSignalCode !== null) {
    process.exitCode = exitSignalCode;
  }
}

function handleBuild(args: string[]): void {
  let filePath: string | null = null;
  let target: CompileTarget = 'js';
  let outFile: string | null = null;
  let strictCat = false;
  let includeRuntime = true;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (isStrictCatFlag(arg)) {
      strictCat = true;
    } else if (arg === '--no-runtime') {
      includeRuntime = false;
    } else if (arg === '--include-runtime') {
      includeRuntime = true;
    } else if (arg === '--target' || arg === '-t') {
      const next = args[++i];
      if (next !== 'js' && next !== 'py') {
        console.error(
          `🐱 [猫德学院] 不支持的编译目标「${next ?? ''}」，目前支持 js 或 py 喵！`,
        );
        process.exitCode = 1;
        return;
      }
      target = next;
    } else if (arg.startsWith('--target=')) {
      const val = arg.slice('--target='.length);
      if (val !== 'js' && val !== 'py') {
        console.error(`🐱 [猫德学院] 不支持的编译目标「${val}」，目前支持 js 或 py 喵！`);
        process.exitCode = 1;
        return;
      }
      target = val;
    } else if (arg === '-o' || arg === '--out') {
      const next = args[++i];
      if (!next) {
        console.error('🐱 [猫德学院] -o / --out 后面需要提供输出文件路径喵！');
        process.exitCode = 1;
        return;
      }
      outFile = next;
    } else if (arg.startsWith('--out=')) {
      outFile = arg.slice('--out='.length);
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    } else if (arg.startsWith('-')) {
      console.error(`🐱 [猫德学院] 未知参数「${arg}」，试试 hakimi --help 看看用法喵！`);
      process.exitCode = 1;
      return;
    } else if (filePath === null) {
      filePath = arg;
    }
  }

  if (!filePath) {
    console.error(
      '🐱 [猫德学院] 请指定要编译的 .hkm 文件，例如：hakimi build hello.hkm --target js',
    );
    process.exitCode = 1;
    return;
  }

  const source = readSourceFile(filePath);
  const result = compile(source, {
    target,
    strictCat,
    includeRuntime,
    filename: filePath,
  });

  for (const diag of result.diagnostics) {
    console.error(formatDiagnostic(diag, source));
  }

  if (!result.ok) {
    process.exitCode = 1;
    return;
  }

  if (outFile) {
    writeOutputFile(outFile, result.code);
    const targetLabel = target === 'py' ? 'Python' : 'JavaScript';
    console.log(`🐱✨ 编译成功！已将 ${filePath} 编译为 ${targetLabel} 并写入 ${outFile} 喵！`);
  } else {
    process.stdout.write(result.code);
  }
}

function handleCheck(args: string[]): void {
  let filePath: string | null = null;
  let strictCat = false;

  for (const arg of args) {
    if (isStrictCatFlag(arg)) {
      strictCat = true;
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    } else if (arg.startsWith('-')) {
      console.error(`🐱 [猫德学院] 未知参数「${arg}」，试试 hakimi --help 看看用法喵！`);
      process.exitCode = 1;
      return;
    } else if (filePath === null) {
      filePath = arg;
    }
  }

  if (!filePath) {
    console.error('🐱 [猫德学院] 请指定要检查的 .hkm 文件，例如：hakimi check hello.hkm');
    process.exitCode = 1;
    return;
  }

  const source = readSourceFile(filePath);
  const lexResult = tokenize(source);
  const parseResult = parse(lexResult.tokens);
  const diagnostics = [...lexResult.diagnostics, ...parseResult.diagnostics];

  const hasSyntaxError = diagnostics.some((d) => d.severity === 'error');
  if (!hasSyntaxError) {
    diagnostics.push(...analyze(parseResult.program, { strictCat }));
  }

  let errorCount = 0;
  let warnCount = 0;

  for (const diag of diagnostics) {
    const formatted = formatDiagnostic(diag, source);
    if (diag.severity === 'error') {
      errorCount += 1;
      console.error(formatted);
    } else {
      warnCount += 1;
      console.warn(formatted);
    }
  }

  if (errorCount > 0) {
    console.error(
      `\n😾 检查未通过：发现 ${errorCount} 个错误、${warnCount} 个提示/警告，快去猫德学院进修一下喵！`,
    );
    process.exitCode = 1;
  } else if (warnCount > 0) {
    console.log(
      `\n🐱✨ 语法通过！共有 ${warnCount} 条温和提示（无致命错误），可以放心喂给大肥鱼运行喵~`,
    );
  } else {
    console.log(
      `🐱✅ 猫德满血！${filePath} 极其优雅，完美通过词法、语法与猫德静态检查喵！`,
    );
  }
}

function handleHakimify(args: string[]): void {
  let filePath: string | null = null;
  let outFile: string | null = null;
  let lang: 'js' | 'py' | 'auto' = 'auto';

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-o' || arg === '--out') {
      const next = args[++i];
      if (!next) {
        console.error('🐱 [猫德学院] -o / --out 后面需要提供输出文件路径喵！');
        process.exitCode = 1;
        return;
      }
      outFile = next;
    } else if (arg.startsWith('--out=')) {
      outFile = arg.slice('--out='.length);
    } else if (arg === '--lang') {
      const next = args[++i];
      if (next !== 'js' && next !== 'py' && next !== 'auto') {
        console.error(`🐱 [猫德学院] --lang 仅支持 js、py 或 auto 喵！`);
        process.exitCode = 1;
        return;
      }
      lang = next;
    } else if (arg.startsWith('--lang=')) {
      const val = arg.slice('--lang='.length);
      if (val !== 'js' && val !== 'py' && val !== 'auto') {
        console.error(`🐱 [猫德学院] --lang 仅支持 js、py 或 auto 喵！`);
        process.exitCode = 1;
        return;
      }
      lang = val;
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    } else if (arg.startsWith('-')) {
      console.error(`🐱 [猫德学院] 未知参数「${arg}」，试试 hakimi --help 看看用法喵！`);
      process.exitCode = 1;
      return;
    } else if (filePath === null) {
      filePath = arg;
    }
  }

  if (!filePath) {
    console.error(
      '🐱 [猫德学院] 请指定要哈基米化的 .js 或 .py 文件，例如：hakimi 哈基米化 demo.py',
    );
    process.exitCode = 1;
    return;
  }

  const source = readSourceFile(filePath);
  if (lang === 'auto') {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.py') {
      lang = 'py';
    } else if (ext === '.js' || ext === '.mjs' || ext === '.cjs' || ext === '.ts') {
      lang = 'js';
    }
  }

  const { hakimiCode, detectedLang } = hakimify(source, lang);

  if (outFile) {
    writeOutputFile(outFile, hakimiCode);
    console.log(
      `🐱🎉 哈基米化完成！（识别源语言：${detectedLang.toUpperCase()}）已保存到 ${outFile} 喵！`,
    );
  } else {
    process.stdout.write(hakimiCode);
    if (!hakimiCode.endsWith('\n')) {
      process.stdout.write('\n');
    }
  }
}

async function handleRepl(args: string[]): Promise<void> {
  let strictCat = false;
  for (const arg of args) {
    if (isStrictCatFlag(arg)) {
      strictCat = true;
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      return;
    } else if (arg.startsWith('-')) {
      console.error(`🐱 [猫德学院] 未知参数「${arg}」，试试 hakimi --help 看看用法喵！`);
      process.exitCode = 1;
      return;
    }
  }
  await startRepl({ strictCat });
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);

  if (argv.length === 0) {
    printHelp();
    return;
  }

  const first = argv[0];

  if (first === '--help' || first === '-h' || first === 'help' || first === '帮助') {
    printHelp();
    return;
  }

  if (first === '--version' || first === '-v' || first === 'version' || first === '版本') {
    console.log(`🐱 哈基米语言 (Hakimi Lang) v${getVersion()} 🐟🍚`);
    return;
  }

  if (first === 'run' || first === '运行') {
    await handleRun(argv.slice(1));
    return;
  }

  if (first === 'build' || first === '编译') {
    handleBuild(argv.slice(1));
    return;
  }

  if (first === 'check' || first === '检查') {
    handleCheck(argv.slice(1));
    return;
  }

  if (first === '哈基米化' || first === 'hakimify') {
    handleHakimify(argv.slice(1));
    return;
  }

  if (first === 'repl' || first === '交互') {
    await handleRepl(argv.slice(1));
    return;
  }

  // 快捷运行：`hakimi <file.hkm> [--严格猫德]`
  if (
    !first.startsWith('-') &&
    (first.endsWith('.hkm') || fs.existsSync(path.resolve(first)))
  ) {
    await handleRun(argv);
    return;
  }

  console.error(
    `🐱 [猫德学院] 未知子命令或文件「${first}」！输入 hakimi --help 查看全部可用命令喵~`,
  );
  process.exitCode = 1;
}

main().catch((err: unknown) => {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(`😭 [哈基米抑郁了] CLI 发生未预期错误：${msg}`);
  process.exitCode = 1;
});
