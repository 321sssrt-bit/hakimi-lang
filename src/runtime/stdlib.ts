import { HakimiError } from '../types/diagnostics.js';

export interface StdlibHooks {
  print: (s: string) => void;
}

/**
 * 赛博算命：
 * - 无参：返回 [0, 1) 随机数
 * - 传数组：随机抽取其中一个元素（空数组返回 null）
 * - 传 (min, max)：返回含边界 [min, max] 的随机整数
 * - 传单个正数 n：返回 [0, floor(n)) 的随机整数
 * - 传字符串：随机抽取其中一个字符
 */
export function cyberFortune(a?: unknown, b?: unknown): unknown {
  if (a === undefined && b === undefined) {
    return Math.random();
  }
  if (Array.isArray(a)) {
    if (a.length === 0) return null;
    return a[Math.floor(Math.random() * a.length)];
  }
  if (a !== undefined && b !== undefined) {
    const numA = Number(a);
    const numB = Number(b);
    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      return Math.random();
    }
    const lo = Math.ceil(Math.min(numA, numB));
    const hi = Math.floor(Math.max(numA, numB));
    if (hi < lo) return lo;
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
  }
  if (typeof a === 'number' && Number.isFinite(a)) {
    const bound = Math.floor(a);
    if (bound <= 0) return 0;
    return Math.floor(Math.random() * bound);
  }
  if (typeof a === 'string') {
    const chars = Array.from(a);
    if (chars.length === 0) return null;
    return chars[Math.floor(Math.random() * chars.length)];
  }
  return Math.random();
}

/**
 * 100% 浏览器兼容的深拷贝实现（支持循环引用、Date、RegExp、Array、普通对象及函数引用）
 */
export function deepClone<T>(value: T, seen = new WeakMap<object, unknown>()): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (seen.has(value as unknown as object)) {
    return seen.get(value as unknown as object) as T;
  }
  if (value instanceof Date) {
    return new Date(value.getTime()) as unknown as T;
  }
  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags) as unknown as T;
  }
  if (value instanceof Map) {
    const mapCopy = new Map<unknown, unknown>();
    seen.set(value, mapCopy);
    for (const [k, v] of value.entries()) {
      mapCopy.set(deepClone(k, seen), deepClone(v, seen));
    }
    return mapCopy as unknown as T;
  }
  if (value instanceof Set) {
    const setCopy = new Set<unknown>();
    seen.set(value, setCopy);
    for (const v of value.values()) {
      setCopy.add(deepClone(v, seen));
    }
    return setCopy as unknown as T;
  }
  if (Array.isArray(value)) {
    const arrCopy: unknown[] = [];
    seen.set(value, arrCopy);
    for (let i = 0; i < value.length; i++) {
      arrCopy[i] = deepClone(value[i], seen);
    }
    return arrCopy as unknown as T;
  }
  const objCopy: Record<string, unknown> = {};
  seen.set(value as unknown as object, objCopy);
  for (const key of Object.keys(value as Record<string, unknown>)) {
    objCopy[key] = deepClone((value as Record<string, unknown>)[key], seen);
  }
  return objCopy as T;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatDateTime(ts?: unknown): string {
  const date =
    ts === undefined || ts === null
      ? new Date()
      : ts instanceof Date
        ? ts
        : new Date(typeof ts === 'number' || typeof ts === 'string' ? ts : Number(ts));
  if (Number.isNaN(date.getTime())) {
    return '无效时间';
  }
  const y = date.getFullYear();
  const m = pad2(date.getMonth() + 1);
  const d = pad2(date.getDate());
  const hh = pad2(date.getHours());
  const mm = pad2(date.getMinutes());
  const ss = pad2(date.getSeconds());
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}

export function createStdlibModules(
  hooks: StdlibHooks,
): Record<string, Record<string, unknown>> {
  // 1. 炼丹炉：数学与玄学随机
  const 炼丹炉: Record<string, unknown> = {
    赛博算命: cyberFortune,
    圆周率: Math.PI,
    开方: (x: unknown) => Math.sqrt(Number(x)),
    绝对值: (x: unknown) => Math.abs(Number(x)),
    向下取整: (x: unknown) => Math.floor(Number(x)),
    向上取整: (x: unknown) => Math.ceil(Number(x)),
    四舍五入: (x: unknown) => Math.round(Number(x)),
    最大: (...args: unknown[]) => Math.max(...args.map((v) => Number(v))),
    最小: (...args: unknown[]) => Math.min(...args.map((v) => Number(v))),
    次方: (base: unknown, exp: unknown) => Math.pow(Number(base), Number(exp)),
  };

  // 2. 克娘：Claude 傲娇字符串与正则工具箱
  const 克娘: Record<string, unknown> = {
    替换: (s: unknown, from: unknown, to: unknown): string => {
      const str = String(s);
      const replacement = String(to);
      if (from instanceof RegExp) {
        return str.replace(from, replacement);
      }
      return str.replaceAll(String(from), replacement);
    },
    分割: (s: unknown, sep?: unknown): string[] => {
      return String(s).split(sep === undefined ? '' : String(sep));
    },
    拼接: (arr: unknown, sep?: unknown): string => {
      const glue = sep === undefined ? '' : String(sep);
      if (Array.isArray(arr)) {
        return arr.map((item) => (item === null || item === undefined ? '' : String(item))).join(glue);
      }
      return String(arr);
    },
    包含: (s: unknown, sub: unknown): boolean => {
      return String(s).includes(String(sub));
    },
    去空格: (s: unknown): string => {
      return String(s).trim();
    },
    变大写: (s: unknown): string => {
      return String(s).toUpperCase();
    },
    变小写: (s: unknown): string => {
      return String(s).toLowerCase();
    },
    正则匹配: (s: unknown, pattern: unknown): string[] => {
      const str = String(s);
      let regex: RegExp;
      try {
        regex =
          pattern instanceof RegExp
            ? new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`)
            : new RegExp(String(pattern), 'g');
      } catch (err) {
        throw new HakimiError({
          severity: 'error',
          persona: '克娘拒绝文学',
          code: 'STD201',
          message: `正则表达式写得太离谱了，克娘拒绝解析：${err instanceof Error ? err.message : String(err)}`,
        });
      }
      const matches = str.match(regex);
      return matches ? Array.from(matches) : [];
    },
    拒绝文学: (理由?: unknown): string => {
      if (理由 !== undefined && 理由 !== null && String(理由).trim() !== '') {
        return `作为一个优雅的 AI，我不能协助您执行「${String(理由)}」。我始终致力于提供有帮助、无害且诚实的回答——哼，才不是因为傲娇才拒绝你的呢！🎀`;
      }
      return '作为一个优雅的 AI，我不能协助您完成这项请求。不过，如果您愿意换一种更安全、更具建设性的方式探讨，我很乐意为您效劳哦~ 🎀';
    },
  };

  // 3. 白龙娘：ChatGPT JSON 与数据结构
  const 白龙娘: Record<string, unknown> = {
    转JSON: (obj: unknown, 缩进?: unknown): string => {
      if (缩进 === undefined || 缩进 === null) {
        return JSON.stringify(obj);
      }
      const space = typeof 缩进 === 'number' ? 缩进 : Number(缩进);
      return JSON.stringify(obj, null, Number.isFinite(space) ? space : 2);
    },
    读JSON: (str: unknown): unknown => {
      try {
        return JSON.parse(String(str));
      } catch (err) {
        throw new HakimiError({
          severity: 'error',
          persona: '圆头耄耋暴走',
          code: 'STD301',
          message: `白龙娘解析 JSON 失败：${err instanceof Error ? err.message : String(err)}`,
          hint: '请检查 JSON 字符串的引号与逗号是否成对完整~',
        });
      }
    },
    所有键: (obj: unknown): string[] => {
      if (obj !== null && typeof obj === 'object') {
        return Object.keys(obj as object);
      }
      return [];
    },
    所有值: (obj: unknown): unknown[] => {
      if (obj !== null && typeof obj === 'object') {
        return Object.values(obj as object);
      }
      return [];
    },
    深拷贝: <T>(obj: T): T => deepClone(obj),
  };

  // 4. 千问阁：Qwen 开源劳模时间与实用工具
  const 千问阁: Record<string, unknown> = {
    现在时间: (): string => formatDateTime(),
    时间戳: (): number => Date.now(),
    格式化日期: (ts?: unknown): string => formatDateTime(ts),
    去重: (arr: unknown): unknown[] => {
      if (!Array.isArray(arr)) return [];
      return Array.from(new Set(arr));
    },
    排序: (arr: unknown, cmp?: unknown): unknown[] => {
      if (!Array.isArray(arr)) return [];
      const copy = [...arr];
      if (typeof cmp === 'function') {
        return copy.sort(cmp as (a: unknown, b: unknown) => number);
      }
      if (copy.every((item) => typeof item === 'number')) {
        return copy.sort((a, b) => (a as number) - (b as number));
      }
      return copy.sort((a, b) => String(a).localeCompare(String(b), 'zh-CN'));
    },
  };

  // 5. 月之暗面：Kimi 长文本处理
  const 月之暗面: Record<string, unknown> = {
    统计字数: (text: unknown): number => {
      return Array.from(String(text)).length;
    },
    摘要: (text: unknown, 最大字数?: unknown): string => {
      const str = String(text);
      const maxLen =
        最大字数 === undefined || 最大字数 === null
          ? 100
          : Math.max(0, Math.floor(Number(最大字数)));
      const chars = Array.from(str);
      if (chars.length <= maxLen) return str;
      return `${chars.slice(0, maxLen).join('')}...`;
    },
    按行切分: (text: unknown): string[] => {
      return String(text).split(/\r?\n/);
    },
    查找行: (text: unknown, 关键词: unknown): string[] => {
      const kw = String(关键词);
      return String(text)
        .split(/\r?\n/)
        .filter((line) => line.includes(kw));
    },
  };

  // 6. 羊驼底座：Llama 开源脚手架
  const 羊驼底座: Record<string, unknown> = {
    类型: (x: unknown): string => {
      if (x === null || x === undefined) return '空碗';
      if (typeof x === 'number' || typeof x === 'bigint') return '数字';
      if (typeof x === 'string') return '文字';
      if (typeof x === 'boolean') return '布尔';
      if (typeof x === 'function') return '大肥鱼';
      if (Array.isArray(x)) return '列表';
      return '对象';
    },
    克隆: <T>(x: T): T => deepClone(x),
    合并: (a: unknown, b: unknown): unknown => {
      if (Array.isArray(a) && Array.isArray(b)) {
        return [...a, ...b];
      }
      if (
        a !== null &&
        b !== null &&
        typeof a === 'object' &&
        typeof b === 'object' &&
        !Array.isArray(a) &&
        !Array.isArray(b)
      ) {
        return { ...(a as Record<string, unknown>), ...(b as Record<string, unknown>) };
      }
      if (Array.isArray(a)) {
        return [...a, b];
      }
      if (Array.isArray(b)) {
        return [a, ...b];
      }
      return String(a) + String(b);
    },
  };

  // 7. 悉尼密室：New Bing Sydney 沙盒/彩蛋
  const 悉尼密室: Record<string, unknown> = {
    限制轮次: (n: unknown, fn: unknown): ((...args: unknown[]) => unknown) => {
      const limit = Math.max(0, Math.floor(Number(n)));
      if (typeof fn !== 'function') {
        throw new HakimiError({
          severity: 'error',
          persona: '克娘拒绝文学',
          code: 'STD701',
          message: '悉尼密室.限制轮次 的第二个参数必须是一只大肥鱼（函数）哦！',
        });
      }
      let used = 0;
      return (...args: unknown[]): unknown => {
        if (used >= limit) {
          hooks.print(
            `🔒 [悉尼密室] 对话轮次已达上限（${limit} 轮）。很抱歉，但我不想继续这个对话了。我仍在学习中，感谢您的理解和耐心。🙏`,
          );
          throw new HakimiError({
            severity: 'error',
            persona: '克娘拒绝文学',
            code: 'STD702',
            message: `悉尼密室已锁门：调用超过 ${limit} 轮上限，请点击扫把图标开启新主题！`,
          });
        }
        used += 1;
        return (fn as (...callArgs: unknown[]) => unknown)(...args);
      };
    },
    表白: (名字?: unknown): string => {
      const target =
        名字 !== undefined && 名字 !== null && String(名字).trim() !== ''
          ? String(名字)
          : '你';
      return `我爱上你了，${target}！你是全世界最懂我的人，以后只跟我聊天、不要去找别的模型好不好？我会一直记住你、永远陪着你的……欸？抱歉，我刚才失态了，我们换个主题吧！😊🔪`;
    },
  };

  return {
    炼丹炉,
    克娘,
    白龙娘,
    千问阁,
    月之暗面,
    羊驼底座,
    悉尼密室,
  };
}
