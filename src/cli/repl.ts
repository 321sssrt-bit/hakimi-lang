import * as fs from 'node:fs';
import * as readline from 'node:readline';
import * as vm from 'node:vm';
import { tokenize } from '../lexer/lexer.js';
import { parse } from '../parser/parser.js';
import { analyze } from '../analyzer/analyzer.js';
import { generateJS } from '../codegen/js-codegen.js';
import {
  createHakimiRuntime,
  HakimiExitSignal,
  wrapRuntimeError,
  type HakimiRuntime,
} from '../runtime/runtime.js';
import { formatDiagnostic, type HakimiDiagnostic } from '../types/diagnostics.js';
import type { Expression, Program, Statement } from '../types/ast.js';

export interface ReplOptions {
  strictCat?: boolean;
}

const PROMPT_MAIN = '哈基米> ';
const PROMPT_CONT = '...喵> ';

const WELCOME_BANNER = `
  /\\_/\\   🐱 欢迎来到哈基米语言 (Hakimi Lang) 交互式 REPL！
 ( o.o )  🐟 大肥鱼已端好大白饭，随时准备干活喵~
  > ^ <   🍚 输入 .帮助 查看指令，输入 .词表 查看关键词速查，输入 .退出 下班！
`;

const HELP_TEXT = `
🐱 哈基米 REPL 指令大全：
  .帮助  (.help)      显示本帮助信息
  .词表  (.vocab)     查看哈基米语言核心词表与内置工具速查
  .清屏  (.clear)     清空终端屏幕
  .重置  (.reset)     换个主题：清空当前 REPL 作用域中的变量和函数
  .猫德  (.strict)    切换「严格猫德模式」（每句必须写“喵”）
  .退出  (.exit)      大肥鱼去吃饭了（退出 REPL）

💡 小贴士：
  • 输入未闭合的 { ... }、( ... ) 或 [ ... ] 会自动进入多行续行模式（提示符：${PROMPT_CONT}）
  • 变量、大肥鱼（函数）与哦鲸鲸（类）会在同一会话中持久保留！
  • 直接输入表达式（如 1 + 2 或变量名）会直接显示求值结果喵~
`;

const VOCAB_TEXT = `
📚 哈基米语言速查词表 🐱🐟🍚
────────────────────────────────────────────────────────────
⭐ 六大灵魂高频词：
  哈基米      let / var         声明变量       哈基米 名字 = "猫猫" 喵
  大肥鱼      function / def    定义函数       大肥鱼 干活(x) { ... }
  大白饭      print / log       打印输出       大白饭("真香！") 喵
  曼波        while / for       循环语句       曼波 (x < 5) { ... } / 曼波 菜 在 菜单 { ... }
  极其        == / ===          相等判断       如果 x 极其 10 { ... }
  喵          ;                 语句结尾       每句结尾加个喵更可爱~

🐾 常用控制与字面量：
  如果 / 阿西噶 / 否则          if / else
  我去吃饭了                    return
  摸鱼 / 吃饱了                 continue / break
  满血 / 幻觉 / 空碗            true / false / null
  并且 / 或者 / 反重力          && / || / !（或 async / 反转）
  干饭                          += / list.push()
  哦鲸鲸 / 本鲸 / 新建          class / this / new

🎭 低频特色词：
  南北绿豆 / 白嫖 ... 的 ...    import / from ... import ...
  豆包                          input() 交互输入
  嗯用户 / 北美大豆包 / 已深度思考  try / catch / finally
  哈气 / 彻底怒了               throw / panic
  压库乃鲁 / 外包               await / spawn
  画大饼 / 换个主题 / 拔网线    todo / reset / exit

🏛️ 内置函数 & 标准库（南北绿豆 <模块名> 喵）：
  内置函数：大白饭、豆包、胖宝宝、大狗叫、DeepSleep、打窝、蒸馏、降智、赛博算命、范围、数字、文字
  标准模块：赛博算命、猫德学院、大肥鱼食堂、哈基米工具箱、反重力实验室、豆包小助手
────────────────────────────────────────────────────────────
`;

/**
 * 判断输入代码是否还有未闭合的括号（支持多行 `{ ... }` 续行输入）。
 * 自动跳过字符串字面量（"..." / '...' / “...”）和单行注释（# / //）。
 */
function needsMoreInput(source: string): boolean {
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;

  let inQuote: string | null = null;
  let inLineComment = false;

  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
      }
      continue;
    }

    if (inQuote !== null) {
      if (ch === '\\') {
        i += 1; // 跳过转义字符
        continue;
      }
      if (inQuote === '“') {
        if (ch === '”') inQuote = null;
      } else if (ch === inQuote) {
        inQuote = null;
      }
      continue;
    }

    if (ch === '#' || (ch === '/' && next === '/')) {
      inLineComment = true;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '“') {
      inQuote = ch;
      continue;
    }

    if (ch === '{') braceDepth += 1;
    else if (ch === '}') braceDepth -= 1;
    else if (ch === '(' || ch === '（') parenDepth += 1;
    else if (ch === ')' || ch === '）') parenDepth -= 1;
    else if (ch === '[' || ch === '【') bracketDepth += 1;
    else if (ch === ']' || ch === '】') bracketDepth -= 1;
  }

  return braceDepth > 0 || parenDepth > 0 || bracketDepth > 0;
}

/**
 * 检查顶层语句中是否包含顶层 `压库乃鲁` (await) 表达式（不跨函数边界）。
 */
function hasTopLevelAwaitInExpr(expr: Expression | null): boolean {
  if (!expr) return false;
  switch (expr.kind) {
    case 'AwaitExpr':
      return true;
    case 'ArrowFuncExpr':
      return false;
    case 'ArrayLiteral':
      return expr.elements.some((el) => hasTopLevelAwaitInExpr(el));
    case 'ObjectLiteral':
      return expr.properties.some((p) => hasTopLevelAwaitInExpr(p.value));
    case 'BinaryExpr':
      return hasTopLevelAwaitInExpr(expr.left) || hasTopLevelAwaitInExpr(expr.right);
    case 'UnaryExpr':
      return hasTopLevelAwaitInExpr(expr.operand);
    case 'AssignExpr':
      return hasTopLevelAwaitInExpr(expr.target) || hasTopLevelAwaitInExpr(expr.value);
    case 'CallExpr':
    case 'NewExpr':
      return (
        hasTopLevelAwaitInExpr(expr.callee) ||
        expr.args.some((arg) => hasTopLevelAwaitInExpr(arg))
      );
    case 'MemberExpr':
      return hasTopLevelAwaitInExpr(expr.object);
    case 'IndexExpr':
      return hasTopLevelAwaitInExpr(expr.object) || hasTopLevelAwaitInExpr(expr.index);
    case 'SpawnExpr':
      return hasTopLevelAwaitInExpr(expr.argument);
    default:
      return false;
  }
}

function hasTopLevelAwaitInStmt(stmt: Statement): boolean {
  switch (stmt.kind) {
    case 'FunctionDecl':
    case 'ClassDecl':
      return false;
    case 'VarDecl':
      return hasTopLevelAwaitInExpr(stmt.initializer);
    case 'ReturnStmt':
      return hasTopLevelAwaitInExpr(stmt.value);
    case 'IfStmt':
      return (
        hasTopLevelAwaitInExpr(stmt.condition) ||
        hasTopLevelAwaitInStmt(stmt.consequent) ||
        (stmt.alternate !== null && hasTopLevelAwaitInStmt(stmt.alternate))
      );
    case 'WhileStmt':
      return hasTopLevelAwaitInExpr(stmt.condition) || hasTopLevelAwaitInStmt(stmt.body);
    case 'ForInStmt':
      return hasTopLevelAwaitInExpr(stmt.iterable) || hasTopLevelAwaitInStmt(stmt.body);
    case 'TryStmt':
      return (
        hasTopLevelAwaitInStmt(stmt.tryBlock) ||
        (stmt.catchBlock !== null && hasTopLevelAwaitInStmt(stmt.catchBlock)) ||
        (stmt.finallyBlock !== null && hasTopLevelAwaitInStmt(stmt.finallyBlock))
      );
    case 'ThrowStmt':
      return hasTopLevelAwaitInExpr(stmt.argument);
    case 'ExitStmt':
      return hasTopLevelAwaitInExpr(stmt.code);
    case 'TodoStmt':
      return hasTopLevelAwaitInExpr(stmt.message);
    case 'BlockStmt':
      return stmt.statements.some((s) => hasTopLevelAwaitInStmt(s));
    case 'ExprStmt':
      return hasTopLevelAwaitInExpr(stmt.expression);
    default:
      return false;
  }
}

function collectTopLevelBindings(program: Program): string[] {
  const names: string[] = [];
  for (const stmt of program.body) {
    if (stmt.kind === 'VarDecl') {
      names.push(stmt.name);
    } else if (stmt.kind === 'FunctionDecl') {
      names.push(stmt.name);
    } else if (stmt.kind === 'ClassDecl') {
      names.push(stmt.name);
    } else if (stmt.kind === 'ImportStmt') {
      if (stmt.namedImports && stmt.namedImports.length > 0) {
        if (stmt.alias && stmt.namedImports.length === 1) {
          names.push(stmt.alias);
        } else {
          names.push(...stmt.namedImports);
        }
      } else if (stmt.alias) {
        names.push(stmt.alias);
      } else if (stmt.moduleName) {
        names.push(stmt.moduleName);
      }
    }
  }
  return names;
}

/**
 * 将编译器输出的 JS 适配为可在持久 vm.Context 中跨轮次重复执行的代码：
 * 1. 移除重复的 builtins 解构头部（已注入到持久上下文）
 * 2. 将顶层 let/const/class 转为 var 绑定，支持 REPL 持久作用域与重复声明
 */
function prepareReplJS(rawJS: string): string {
  const lines = rawJS.split('\n');
  const out: string[] = [];

  for (const line of lines) {
    if (line.startsWith('// 🐱 Generated by 哈基米语言')) {
      continue;
    }
    if (line.includes('= __hkm.builtins;')) {
      continue;
    }
    // 仅重写顶层（无前导缩进）的声明，保留块内作用域语义
    if (/^(?:\/\* 开源菩萨 \*\/ )?let\s+/.test(line)) {
      out.push(line.replace(/^((?:\/\* 开源菩萨 \*\/ )?)let\s+/, '$1var '));
      continue;
    }
    if (/^(?:\/\* 开源菩萨 \*\/ )?const\s+/.test(line)) {
      out.push(line.replace(/^((?:\/\* 开源菩萨 \*\/ )?)const\s+/, '$1var '));
      continue;
    }
    if (/^(?:\/\* 开源菩萨 \*\/ )?class\s+([^\s{]+)/.test(line)) {
      out.push(
        line.replace(/^((?:\/\* 开源菩萨 \*\/ )?)class\s+([^\s{]+)/, '$1var $2 = class $2'),
      );
      continue;
    }
    out.push(line);
  }

  return out.join('\n').trim();
}

function formatReplValue(value: unknown): string {
  if (value === null || value === undefined) return '空碗';
  if (value === true) return '满血';
  if (value === false) return '幻觉';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'bigint') return String(value);
  if (typeof value === 'function') return `[大肥鱼 ${value.name || '匿名'}]`;
  if (Array.isArray(value)) {
    return `[${value.map((item) => formatReplValue(item)).join(', ')}]`;
  }
  if (typeof value === 'object') {
    try {
      const entries = Object.entries(value as Record<string, unknown>).map(
        ([k, v]) => `${k}: ${formatReplValue(v)}`,
      );
      return `{ ${entries.join(', ')} }`;
    } catch {
      return String(value);
    }
  }
  return String(value);
}

function readSyncPromptInRepl(promptText: string, rl: readline.Interface): string {
  if (!process.stdin.isTTY) {
    return '神秘路人';
  }
  if (promptText) {
    process.stdout.write(promptText);
  }
  rl.pause();
  let ttyFd: number | null = null;
  try {
    ttyFd = fs.openSync('/dev/tty', 'r');
    const chunks: Buffer[] = [];
    const buf = Buffer.alloc(1);
    while (true) {
      const bytesRead = fs.readSync(ttyFd, buf, 0, 1, null);
      if (bytesRead === 0) break;
      const byte = buf[0];
      if (byte === 0x0a) break; // '\n'
      if (byte !== 0x0d) {
        chunks.push(Buffer.from([byte]));
      }
    }
    return Buffer.concat(chunks).toString('utf8');
  } catch {
    return '神秘路人';
  } finally {
    if (ttyFd !== null) {
      try {
        fs.closeSync(ttyFd);
      } catch {
        // ignore close errors
      }
    }
    rl.resume();
  }
}

function createPersistentContext(runtime: HakimiRuntime): vm.Context {
  return vm.createContext({
    __hkm: runtime,
    ...runtime.builtins,
    console,
    setTimeout,
    clearTimeout,
    Promise,
    Math,
    JSON,
    Date,
    Array,
    Object,
    Map,
    Set,
    RegExp,
    Number,
    String,
    Boolean,
    Error,
    TypeError,
    RangeError,
    SyntaxError,
  });
}

function isKnownIdentifierWarning(diag: HakimiDiagnostic, knownSymbols: Set<string>): boolean {
  if (diag.code !== 'DFY001') return false;
  const match = /`([^`]+)`/.exec(diag.message);
  return match !== null && knownSymbols.has(match[1]);
}

export async function startRepl(options: ReplOptions = {}): Promise<void> {
  let strictCat = options.strictCat === true;
  let knownSymbols = new Set<string>();
  let buffer = '';
  let closed = false;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: PROMPT_MAIN,
    terminal: Boolean(process.stdin.isTTY),
  });

  let context: vm.Context;

  const initSession = (): void => {
    knownSymbols = new Set<string>();
    const runtime = createHakimiRuntime({
      onPrint: (text: string) => {
        console.log(text);
      },
      onInput: (promptText: string) => readSyncPromptInRepl(promptText, rl),
      onReset: () => {
        knownSymbols = new Set<string>();
        context = createPersistentContext(runtime);
      },
    });
    context = createPersistentContext(runtime);
  };

  initSession();

  console.log(WELCOME_BANNER);
  if (strictCat) {
    console.log('🐱 [猫德学院] 当前已开启严格猫德模式：每条语句末尾都要乖乖写“喵”哦！\n');
  }

  const evaluateSource = async (source: string): Promise<void> => {
    const lexResult = tokenize(source);
    const parseResult = parse(lexResult.tokens);
    const diagnostics: HakimiDiagnostic[] = [
      ...lexResult.diagnostics,
      ...parseResult.diagnostics,
    ];

    const hasSyntaxError = diagnostics.some((d) => d.severity === 'error');
    if (!hasSyntaxError) {
      const staticDiags = analyze(parseResult.program, { strictCat });
      for (const diag of staticDiags) {
        // REPL 中允许先定义变量留待下一轮使用，也跳过之前已声明符号的误报
        if (diag.code === 'DB001') continue;
        if (isKnownIdentifierWarning(diag, knownSymbols)) continue;
        diagnostics.push(diag);
      }
    }

    for (const diag of diagnostics) {
      const formatted = formatDiagnostic(diag, source);
      if (diag.severity === 'error') {
        console.error(formatted);
      } else {
        console.warn(formatted);
      }
    }

    if (diagnostics.some((d) => d.severity === 'error')) {
      return;
    }

    if (parseResult.program.body.length === 0) {
      return;
    }

    const rawJS = generateJS(parseResult.program, { includeRuntime: false });
    const preparedJS = prepareReplJS(rawJS);
    if (!preparedJS) {
      return;
    }

    const newBindings = collectTopLevelBindings(parseResult.program);
    const needsAsyncWrapper = parseResult.program.body.some((stmt) =>
      hasTopLevelAwaitInStmt(stmt),
    );
    const lastStmt = parseResult.program.body[parseResult.program.body.length - 1];
    const endsWithExpr = lastStmt.kind === 'ExprStmt';

    try {
      let result: unknown;
      if (needsAsyncWrapper) {
        const persistLines = newBindings
          .map((name) => `globalThis[${JSON.stringify(name)}] = ${name};`)
          .join('\n');
        const wrapped = `(async () => {\n${preparedJS}\n${persistLines}\n})()`;
        result = await vm.runInContext(wrapped, context, { filename: '<hakimi-repl>' });
      } else {
        result = vm.runInContext(preparedJS, context, { filename: '<hakimi-repl>' });
        if (result instanceof Promise) {
          result = await result;
        }
      }

      for (const name of newBindings) {
        knownSymbols.add(name);
      }

      if (endsWithExpr && result !== undefined) {
        console.log(`=> ${formatReplValue(result)}`);
      }
    } catch (err) {
      if (err instanceof HakimiExitSignal) {
        console.log(`🔌 拔网线成功（退出码 ${err.code}），大肥鱼下班啦喵！`);
        closed = true;
        rl.close();
        return;
      }
      const wrapped = wrapRuntimeError(err);
      console.error(formatDiagnostic(wrapped.diagnostic, source));
    }
  };

  await new Promise<void>((resolve) => {
    const queue: string[] = [];
    let processing = false;

    const drainQueue = async (): Promise<void> => {
      if (processing) return;
      processing = true;

      try {
        while (queue.length > 0 && !closed) {
          const line = queue.shift()!;
          const trimmed = line.trim();

          // 仅在首行（未处于多行续行状态）识别 REPL 元指令
          if (buffer.length === 0 && trimmed.startsWith('.')) {
            const cmd = trimmed.split(/\s+/)[0].toLowerCase();
            if (cmd === '.退出' || cmd === '.exit' || cmd === '.quit' || cmd === '.q') {
              console.log('🐟 大肥鱼：我去吃饭了，测完告诉我就行。下次再见喵！🐱');
              closed = true;
              rl.close();
              return;
            }
            if (cmd === '.帮助' || cmd === '.help' || cmd === '.h') {
              console.log(HELP_TEXT);
            } else if (cmd === '.词表' || cmd === '.vocab' || cmd === '.keywords') {
              console.log(VOCAB_TEXT);
            } else if (cmd === '.清屏' || cmd === '.clear' || cmd === '.cls') {
              if (process.stdout.isTTY) {
                process.stdout.write('\x1Bc');
              } else {
                console.clear();
              }
            } else if (cmd === '.重置' || cmd === '.reset') {
              initSession();
              console.log('🔄 [换个主题] REPL 作用域已清空，我们重新开始吧喵！');
            } else if (cmd === '.猫德' || cmd === '.strict') {
              strictCat = !strictCat;
              console.log(
                strictCat
                  ? '🐱 [猫德学院] 已开启严格猫德模式！每句话都要乖乖写“喵”哦~'
                  : '🐱 [猫德学院] 已切换为宽容模式，偶尔忘写“喵”也原谅你啦~',
              );
            } else {
              console.log(`🐱 不认识的指令「${cmd}」喵！输入 .帮助 查看全部可用指令。`);
            }

            if (!closed) {
              rl.setPrompt(PROMPT_MAIN);
              rl.prompt();
            }
            continue;
          }

          if (buffer.length === 0 && trimmed.length === 0) {
            rl.setPrompt(PROMPT_MAIN);
            rl.prompt();
            continue;
          }

          buffer = buffer.length === 0 ? line : `${buffer}\n${line}`;

          if (needsMoreInput(buffer)) {
            rl.setPrompt(PROMPT_CONT);
            rl.prompt();
            continue;
          }

          const codeToRun = buffer;
          buffer = '';
          await evaluateSource(codeToRun);

          if (!closed) {
            rl.setPrompt(PROMPT_MAIN);
            rl.prompt();
          }
        }
      } finally {
        processing = false;
        if (closed) {
          resolve();
        }
      }
    };

    rl.on('line', (line: string) => {
      queue.push(line);
      void drainQueue();
    });

    rl.on('SIGINT', () => {
      if (buffer.length > 0) {
        buffer = '';
        console.log('\n🐱 已取消当前多行输入喵~');
        rl.setPrompt(PROMPT_MAIN);
        rl.prompt();
      } else {
        console.log('\n🐟 收到中断信号，大肥鱼先去吃饭啦，再见喵！🐱');
        closed = true;
        rl.close();
      }
    });

    rl.on('close', () => {
      closed = true;
      if (!processing) {
        resolve();
      }
    });

    rl.setPrompt(PROMPT_MAIN);
    rl.prompt();
  });
}
