import { HakimiError } from '../types/diagnostics.js';
import { createStdlibModules, cyberFortune } from './stdlib.js';

export interface RuntimeHooks {
  onPrint?: (text: string) => void;
  onInput?: (promptText: string) => string;
  onReset?: () => void;
  onExit?: (code: number) => void;
  maxLoopTicks?: number;
}

export class HakimiExitSignal extends Error {
  public readonly code: number;

  constructor(code = 0) {
    super(`拔网线退出 (code=${code})`);
    this.name = 'HakimiExitSignal';
    this.code = code;
  }
}

class HakimiHissError extends Error {
  constructor(message: string) {
    super(message);
    this.name = '哈气';
  }

  override toString(): string {
    return this.message;
  }
}

export interface HakimiBuiltins {
  大白饭: (...args: unknown[]) => void;
  豆包: (promptText?: unknown) => string;
  胖宝宝: (x: unknown) => number;
  大狗叫: (...args: unknown[]) => string;
  DeepSleep: (seconds: unknown) => Promise<void>;
  打窝: (arr: unknown, item: unknown) => unknown[];
  蒸馏: (arr: unknown, fn?: unknown, mapFn?: unknown) => unknown[];
  降智: (x: unknown) => number;
  赛博算命: (a?: unknown, b?: unknown) => unknown;
  范围: (start: unknown, end?: unknown, step?: unknown) => number[];
  数字: (x: unknown) => number;
  文字: (x: unknown) => string;
}

export interface HakimiRuntime {
  builtins: HakimiBuiltins;
  eq(a: unknown, b: unknown): boolean;
  div(a: unknown, b: unknown): number;
  mod(a: unknown, b: unknown): number;
  ganfan(a: unknown, b: unknown): unknown;
  antigravity(x: unknown): unknown;
  tickLoop(): void;
  importModule(name: string): Record<string, unknown>;
  hiss(msg: unknown): Error;
  panic(msg: unknown): HakimiError;
  todo(msg?: unknown): void;
  exit(code?: unknown): never;
  reset(): void;
  spawn(fn: unknown): Promise<unknown>;
}

const DEFAULT_MAX_LOOP_TICKS = 100000;
const MAX_SLEEP_SECONDS = 10;

function formatValue(
  value: unknown,
  inContainer = false,
  seen = new WeakSet<object>(),
): string {
  if (value === null || value === undefined) {
    return '空碗';
  }
  if (value === true) {
    return '满血';
  }
  if (value === false) {
    return '幻觉';
  }
  if (typeof value === 'string') {
    return inContainer ? JSON.stringify(value) : value;
  }
  if (typeof value === 'number' || typeof value === 'bigint') {
    return String(value);
  }
  if (typeof value === 'function') {
    return `[大肥鱼 ${value.name || '匿名'}]`;
  }
  if (value instanceof Error) {
    return value.toString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (value instanceof RegExp) {
    return value.toString();
  }
  if (typeof value === 'object') {
    if (seen.has(value)) {
      return '[循环引用]';
    }
    seen.add(value);
    if (Array.isArray(value)) {
      const items = value.map((item) => formatValue(item, true, seen));
      return `[${items.join(', ')}]`;
    }
    const entries = Object.entries(value as Record<string, unknown>).map(
      ([k, v]) => `${k}: ${formatValue(v, true, seen)}`,
    );
    return `{ ${entries.join(', ')} }`;
  }
  return String(value);
}

export function createHakimiRuntime(hooks: RuntimeHooks = {}): HakimiRuntime {
  const maxLoopTicks = hooks.maxLoopTicks ?? DEFAULT_MAX_LOOP_TICKS;
  let loopTicks = 0;

  const emitPrint = (text: string): void => {
    if (hooks.onPrint) {
      hooks.onPrint(text);
    } else if (typeof console !== 'undefined' && typeof console.log === 'function') {
      console.log(text);
    }
  };

  const modules = createStdlibModules({ print: emitPrint });

  const tickLoop = (): void => {
    loopTicks += 1;
    if (loopTicks > maxLoopTicks) {
      throw new HakimiError({
        severity: 'error',
        persona: '吃429了',
        code: 'RT429',
        message: `循环执行超过 ${maxLoopTicks} 次，触发复读机模式！满屏都是大肥鱼（鱼灾警告），大善人已拉闸限流！`,
        hint: '请检查「曼波」循环终止条件，或使用「吃饱了」及时跳出循环~',
      });
    }
  };

  const builtins: HakimiBuiltins = {
    大白饭: (...args: unknown[]): void => {
      const line = args.map((arg) => formatValue(arg, false)).join(' ');
      emitPrint(line);
    },

    豆包: (promptText?: unknown): string => {
      const prompt =
        promptText !== undefined && promptText !== null ? String(promptText) : '';
      if (hooks.onInput) {
        return String(hooks.onInput(prompt));
      }
      emitPrint(
        `💬 [豆包] ${prompt ? `${prompt} ` : ''}（当前未配置交互输入，已自动填入「神秘路人」）`,
      );
      return '神秘路人';
    },

    胖宝宝: (x: unknown): number => {
      if (x === null || x === undefined) return 0;
      if (typeof x === 'string') return Array.from(x).length;
      if (Array.isArray(x)) return x.length;
      if (x instanceof Map || x instanceof Set) return x.size;
      if (typeof x === 'object') return Object.keys(x as object).length;
      return String(x).length;
    },

    大狗叫: (...args: unknown[]): string => {
      const base = args.map((arg) => formatValue(arg, false)).join(' ');
      const shouted = `${base.toUpperCase()}！！！`;
      emitPrint(shouted);
      return shouted;
    },

    DeepSleep: (seconds: unknown): Promise<void> => {
      const sec = Number(seconds);
      const safeSec = Number.isFinite(sec)
        ? Math.max(0, Math.min(sec, MAX_SLEEP_SECONDS))
        : 0;
      return new Promise<void>((resolve) => {
        setTimeout(resolve, safeSec * 1000);
      });
    },

    打窝: (arr: unknown, item: unknown): unknown[] => {
      if (!Array.isArray(arr)) {
        throw new HakimiError({
          severity: 'error',
          persona: '圆头耄耋暴走',
          code: 'RT003',
          message: '打窝失败：第一个参数必须是列表，大肥鱼找不到饭碗啦！',
        });
      }
      arr.push(item);
      return arr;
    },

    蒸馏: (arr: unknown, fn?: unknown, mapFn?: unknown): unknown[] => {
      if (!Array.isArray(arr)) {
        throw new HakimiError({
          severity: 'error',
          persona: '圆头耄耋暴走',
          code: 'RT004',
          message: '蒸馏失败：第一个参数必须是列表，没法从中萃取精华！',
        });
      }
      if (typeof fn !== 'function') {
        return arr.filter(Boolean);
      }
      const fnTyped = fn as (item: unknown, index: number, list: unknown[]) => unknown;
      if (typeof mapFn === 'function') {
        const mapTyped = mapFn as (item: unknown, index: number, list: unknown[]) => unknown;
        return arr
          .filter((item, idx) => Boolean(fnTyped(item, idx, arr)))
          .map((item, idx) => mapTyped(item, idx, arr));
      }
      if (arr.length === 0) return [];
      const results = arr.map((item, idx) => fnTyped(item, idx, arr));
      if (results.every((r) => typeof r === 'boolean')) {
        return arr.filter((_, idx) => Boolean(results[idx]));
      }
      return results;
    },

    降智: (x: unknown): number => {
      return Math.trunc(Number(x));
    },

    赛博算命: cyberFortune,

    范围: (start: unknown, end?: unknown, step?: unknown): number[] => {
      const from = end === undefined ? 0 : Number(start);
      const to = end === undefined ? Number(start) : Number(end);
      const st = step === undefined ? 1 : Number(step);

      if (!Number.isFinite(from) || !Number.isFinite(to) || !Number.isFinite(st)) {
        return [];
      }
      if (st === 0) {
        throw new HakimiError({
          severity: 'error',
          persona: '炼丹炸炉',
          code: 'RT005',
          message: '范围() 的步长不能为 0，否则会原地踏步到宇宙热寂！',
        });
      }

      const result: number[] = [];
      if (st > 0) {
        for (let i = from; i < to; i += st) {
          tickLoop();
          result.push(i);
        }
      } else {
        for (let i = from; i > to; i += st) {
          tickLoop();
          result.push(i);
        }
      }
      return result;
    },

    数字: (x: unknown): number => Number(x),

    文字: (x: unknown): string => String(x),
  };

  return {
    builtins,

    eq(a: unknown, b: unknown): boolean {
      return a === b;
    },

    div(a: unknown, b: unknown): number {
      const numA = Number(a);
      const numB = Number(b);
      if (numB === 0) {
        throw new HakimiError({
          severity: 'error',
          persona: '炼丹炸炉',
          code: 'RT001',
          message: '你居然想除以 0！炼丹炉当场爆炸，Loss 变成 NaN 啦！',
          hint: '做除法前先用「如果 除数 极其 0」挡一下吧~',
        });
      }
      return numA / numB;
    },

    mod(a: unknown, b: unknown): number {
      const numA = Number(a);
      const numB = Number(b);
      if (numB === 0) {
        throw new HakimiError({
          severity: 'error',
          persona: '炼丹炸炉',
          code: 'RT002',
          message: '你居然想对 0 取余！炼丹炉当场炸炉啦！',
          hint: '取余运算的除数不能为 0 哦~',
        });
      }
      return numA % numB;
    },

    ganfan(a: unknown, b: unknown): unknown {
      if (Array.isArray(a)) {
        a.push(b);
        return a;
      }
      if (typeof a === 'string' || typeof b === 'string') {
        return String(a) + String(b);
      }
      return Number(a) + Number(b);
    },

    antigravity(x: unknown): unknown {
      if (typeof x === 'boolean') return !x;
      if (Array.isArray(x)) return [...x].reverse();
      if (typeof x === 'string') return Array.from(x).reverse().join('');
      return !x;
    },

    tickLoop,

    importModule(name: string): Record<string, unknown> {
      const mod = modules[name];
      if (!mod) {
        throw new HakimiError({
          severity: 'error',
          persona: '大肥鱼赛博幻觉',
          code: 'RT404',
          message: `你一本正经地想南北绿豆「${name}」，但本鲸找遍 AI 娘化群像馆也没见过这个模块！`,
          hint: `目前可导入的标准库模块：${Object.keys(modules).join('、')}`,
        });
      }
      return mod;
    },

    hiss(msg: unknown): Error {
      const text =
        msg instanceof Error
          ? msg.message
          : msg === undefined || msg === null
            ? '哈气！！'
            : String(msg);
      const cleanMsg = text.includes('哈气') ? text : `哈气：${text}`;
      return new HakimiHissError(cleanMsg);
    },

    panic(msg: unknown): HakimiError {
      const text =
        msg === undefined || msg === null ? '我操，用户彻底怒了！' : String(msg);
      return new HakimiError({
        severity: 'error',
        persona: '圆头耄耋暴走',
        code: 'RT999',
        message: `哈气！！彻底怒了：${text}`,
        hint: '触发致命暴走异常，连北美大豆包都救不了你！',
      });
    },

    todo(msg?: unknown): void {
      const text =
        msg !== undefined && msg !== null && String(msg).trim() !== ''
          ? String(msg)
          : '此功能将在下一代 AGI 发布会重磅上线，敬请期待！';
      emitPrint(`🥞 [奥特曼画大饼] ${text}`);
    },

    exit(code?: unknown): never {
      const parsed = code !== undefined && code !== null ? Number(code) : 0;
      const safeCode = Number.isFinite(parsed) ? parsed : 0;
      hooks.onExit?.(safeCode);
      throw new HakimiExitSignal(safeCode);
    },

    reset(): void {
      loopTicks = 0;
      hooks.onReset?.();
      emitPrint('🔄 [换个主题] 我们换个主题重新开始吧！');
    },

    spawn(fn: unknown): Promise<unknown> {
      if (typeof fn !== 'function') {
        return Promise.resolve(fn);
      }
      return Promise.resolve().then(() => (fn as () => unknown)());
    },
  };
}

export function wrapRuntimeError(err: unknown): HakimiError {
  if (err instanceof HakimiError) {
    return err;
  }
  if (err instanceof ReferenceError) {
    const match = /^(.+?) is not defined/.exec(err.message);
    const name = match?.[1];
    return new HakimiError({
      severity: 'error',
      persona: '大肥鱼赛博幻觉',
      code: 'RT101',
      message: name
        ? `你一本正经地喊了「${name}」，但本鲸找遍全屋也没见过这玩意儿！`
        : `大肥鱼出现赛博幻觉，引用了不存在的名字：${err.message}`,
      hint: '请先用「哈基米 变量名 = ... 喵」声明，或检查拼写有没有错哦~',
    });
  }
  if (err instanceof RangeError) {
    const isStackOverflow = /stack|recursion/i.test(err.message);
    return new HakimiError({
      severity: 'error',
      persona: '吃429了',
      code: 'RT429',
      message: isStackOverflow
        ? '递归太深触发复读机模式，满屏都是大肥鱼（鱼灾警告），大善人已拉闸！'
        : `数值或调用深度超限触发限流：${err.message}`,
      hint: '检查一下递归函数是不是忘了写终止条件（「如果 ... { 我去吃饭了 ... }」）~',
    });
  }
  if (err instanceof TypeError) {
    return new HakimiError({
      severity: 'error',
      persona: '圆头耄耋暴走',
      code: 'RT102',
      message: `哈气！！类型对不上，圆头耄耋当场暴走：${err.message}`,
      hint: '检查一下是不是把空碗或普通数据当成大肥鱼（函数）或对象来访问了~',
    });
  }
  if (err instanceof SyntaxError) {
    return new HakimiError({
      severity: 'error',
      persona: '猫德学院',
      code: 'RT103',
      message: `脚本语法不规范，猫德学院已亮红牌：${err.message}`,
      hint: '请检查括号、引号和语句结构是否完整~',
    });
  }
  const msg = err instanceof Error ? err.message : String(err);
  return new HakimiError({
    severity: 'error',
    persona: '圆头耄耋暴走',
    code: 'RT999',
    message: `哈气！！未捕获的致命错误，连北美大豆包都救不了你：${msg}`,
  });
}

type AsyncFnConstructor = new (
  argName: string,
  body: string,
) => (__hkm: HakimiRuntime) => Promise<unknown>;

const AsyncFunction: AsyncFnConstructor = Object.getPrototypeOf(
  async function () {
    // noop
  },
).constructor as AsyncFnConstructor;

export async function executeJS(
  jsCode: string,
  hooks: RuntimeHooks = {},
): Promise<{ output: string[]; result: unknown; error?: HakimiError }> {
  const output: string[] = [];
  const runtime = createHakimiRuntime({
    ...hooks,
    onPrint: (text: string) => {
      output.push(text);
      hooks.onPrint?.(text);
    },
  });

  try {
    const runner = new AsyncFunction('__hkm', jsCode);
    const result = await runner(runtime);
    return { output, result };
  } catch (err) {
    if (err instanceof HakimiExitSignal) {
      return { output, result: err.code };
    }
    return { output, result: undefined, error: wrapRuntimeError(err) };
  }
}
