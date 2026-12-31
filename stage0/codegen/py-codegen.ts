import type {
  ArrowFuncExpr,
  AssignExpr,
  BinaryExpr,
  BinaryOperator,
  BlockStmt,
  ClassDecl,
  Expression,
  ForInStmt,
  FunctionDecl,
  IfStmt,
  ImportStmt,
  Program,
  Statement,
  TryStmt,
  UnaryExpr,
  VarDecl,
  WhileStmt,
} from '../types/ast.js';

const INDENT = '    ';

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const SYNC_BUILTINS = new Set([
  '大白饭',
  '豆包',
  '胖宝宝',
  '大狗叫',
  'DeepSleep',
  '打窝',
  '蒸馏',
  '降智',
  '赛博算命',
  '范围',
  '数字',
  '文字',
]);

const PYTHON_RUNTIME = `#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# 由 哈基米语言 (Hakimi Lang) 编译器自动生成 🐱🐟🍚

import asyncio
import copy
import datetime
import inspect
import json
import math
import random
import re
import sys
import time
from types import SimpleNamespace


class HakimiError(Exception):
    """哈基米语言运行时异常"""
    _PREFIXES = ("🔥 [", "🚨 [", "😾 [", "🐱 [", "🐟 [", "🎀 [", "🍚 [", "🙇 [", "😭 [")

    def __init__(self, message, prefix="😾 [圆头耄耋暴走]"):
        text = str(message)
        if any(tag in text for tag in self._PREFIXES):
            full_msg = text
        else:
            full_msg = f"{prefix} {text}"
        super().__init__(full_msg)
        self.message = full_msg


class _HkmObj(dict):
    """支持点号属性访问与字典下标访问的哈基米对象"""
    def __getattr__(self, key):
        try:
            return self[key]
        except KeyError:
            raise AttributeError(f"🐟 [大肥鱼赛博幻觉] 找不到属性 '{key}' 喵！")

    def __setattr__(self, key, value):
        self[key] = value

    def __delattr__(self, key):
        try:
            del self[key]
        except KeyError:
            raise AttributeError(key)


__HkmObj = _HkmObj


def __hkm_add(a, b):
    if isinstance(a, str) or isinstance(b, str):
        return str(a) + str(b)
    return a + b


def __hkm_div(a, b):
    if b == 0:
        raise HakimiError("🔥 [炼丹炸炉] 除以 0 啦！炼丹炉当场爆炸！")
    return a / b


def __hkm_ganfan(a, b):
    if isinstance(a, list):
        a.append(b)
        return a
    return __hkm_add(a, b)


def __hkm_antigravity(x):
    if isinstance(x, bool):
        return not x
    if isinstance(x, list):
        return list(reversed(x))
    return not x


def __hkm_set_attr(obj, key, val):
    setattr(obj, key, val)
    return val


def __hkm_set_item(obj, key, val):
    obj[key] = val
    return val


__hkm_loop_count = 0
__hkm_loop_limit = 100000


def __hkm_tick():
    global __hkm_loop_count
    __hkm_loop_count += 1
    if __hkm_loop_count > __hkm_loop_limit:
        raise HakimiError("🚨 [吃429了] 触发复读机鱼灾！")


def __hkm_maybe_run(val):
    if inspect.iscoroutine(val):
        return asyncio.run(val)
    return val


def __hkm_spawn(val):
    if inspect.iscoroutine(val):
        try:
            loop = asyncio.get_running_loop()
            return loop.create_task(val)
        except RuntimeError:
            return asyncio.run(val)
    if callable(val):
        return __hkm_spawn(val())
    return val


def 大白饭(*args):
    print(*args)


def 豆包(prompt=""):
    try:
        return input(prompt)
    except EOFError:
        return ""


def 胖宝宝(x):
    return len(x)


def 大狗叫(*args):
    text = " ".join(str(a) for a in args).upper() + "！！！"
    print(text)
    return text


def DeepSleep(seconds=1):
    time.sleep(seconds)


def 打窝(lst, val):
    if isinstance(lst, list):
        lst.append(val)
        return lst
    raise HakimiError("🐱 [打窝失败] 打窝的第一个参数必须是列表喵！")


def 蒸馏(lst, fn=None, mode=None):
    if callable(lst) and fn is not None and not callable(fn):
        lst, fn = fn, lst
    if fn is None:
        return [x for x in lst if x]
    if mode in ("filter", "筛选"):
        return [x for x in lst if fn(x)]
    if mode in ("map", "映射"):
        return [fn(x) for x in lst]
    results = [fn(x) for x in lst]
    if results and all(isinstance(r, bool) for r in results):
        return [x for x, keep in zip(lst, results) if keep]
    return results


def 降智(x):
    try:
        return int(float(x)) if isinstance(x, str) else int(x)
    except (ValueError, TypeError):
        raise HakimiError(f"🔥 [炼丹炸炉] 无法把 {x!r} 降智为整数喵！")


def 赛博算命(*args):
    if len(args) == 0:
        return random.random()
    if len(args) == 1:
        arg = args[0]
        if isinstance(arg, (list, tuple, str)):
            if len(arg) == 0:
                raise HakimiError("🔥 [炼丹炸炉] 赛博算命的签筒是空的喵！")
            return random.choice(arg)
        return random.randint(0, int(arg))
    if len(args) == 2 and isinstance(args[0], (int, float)) and isinstance(args[1], (int, float)):
        return random.randint(int(args[0]), int(args[1]))
    return random.choice(args)


def 范围(*args):
    return range(*(int(a) for a in args))


def 数字(x):
    try:
        val = float(x)
        if val.is_integer() and not isinstance(x, float):
            return int(val)
        return val
    except (ValueError, TypeError):
        raise HakimiError(f"🔥 [炼丹炸炉] 无法将 {x!r} 转换为数字喵！")


文字 = str


def __hkm_set_loop_limit(limit):
    global __hkm_loop_limit
    __hkm_loop_limit = int(limit)
    return __hkm_loop_limit


def __hkm_reset_loop_count():
    global __hkm_loop_count
    __hkm_loop_count = 0
    return 0


def __hkm_read_file(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def __hkm_write_file(path, content):
    with open(path, "w", encoding="utf-8") as f:
        f.write(str(content))
    return True


class __HkmCallableModule(SimpleNamespace):
    def __init__(self, _fn, **kwargs):
        super().__init__(**kwargs)
        self._fn = _fn

    def __call__(self, *args, **kwargs):
        return self._fn(*args, **kwargs)


def __hkm_import(name):
    modules = {
        "赛博算命": __HkmCallableModule(
            赛博算命,
            抽签=赛博算命,
            算一卦=赛博算命,
            赛博算命=赛博算命,
            圆周率=math.pi,
            自然常数=math.e,
            开方=math.sqrt,
            向下取整=math.floor,
            向上取整=math.ceil,
            四舍五入=round,
            绝对值=abs,
            次方=math.pow,
            最大=max,
            最小=min,
        ),
        "猫德学院": SimpleNamespace(
            替换=lambda s, old, new: str(s).replace(str(old), str(new)),
            分割=lambda s, sep=None: str(s).split(sep),
            包含=lambda s, sub: str(sub) in str(s),
            去空格=lambda s: str(s).strip(),
            变大写=lambda s: str(s).upper(),
            变小写=lambda s: str(s).lower(),
            拼接=lambda items, sep="": str(sep).join(str(x) for x in items),
            正则匹配=lambda s, pattern: re.findall(str(pattern), str(s)),
            猫德校训=lambda 名字="": f"🐱 {f'{名字}请牢记：' if 名字 else ''}不凶不闹不拆家，给撸给抱给亲亲！装模作样五分钟，荣华富贵十五年~",
        ),
        "大肥鱼食堂": SimpleNamespace(
            转JSON=lambda obj, indent=None: json.dumps(obj, ensure_ascii=False, indent=indent),
            装碗=lambda obj, indent=None: json.dumps(obj, ensure_ascii=False, indent=indent),
            读JSON=lambda s: __HkmObj(json.loads(s)) if isinstance(json.loads(s), dict) else json.loads(s),
            开盖=lambda s: __HkmObj(json.loads(s)) if isinstance(json.loads(s), dict) else json.loads(s),
            所有键=lambda d: list(d.keys()) if isinstance(d, dict) else list(vars(d).keys()),
            所有值=lambda d: list(d.values()) if isinstance(d, dict) else list(vars(d).values()),
            深拷贝=copy.deepcopy,
            再来一碗=copy.deepcopy,
        ),
        "哈基米工具箱": SimpleNamespace(
            现在时间=lambda: datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            时间戳=lambda: int(time.time() * 1000),
            格式化日期=lambda ts=None: datetime.datetime.fromtimestamp(ts / 1000).strftime("%Y-%m-%d %H:%M:%S") if ts is not None else datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            去重=lambda arr: list(dict.fromkeys(arr)) if isinstance(arr, list) else [],
            排序=lambda arr: sorted(arr) if isinstance(arr, list) else [],
            类型=lambda x: "空碗" if x is None else "布尔" if isinstance(x, bool) else "数字" if isinstance(x, (int, float)) else "文字" if isinstance(x, str) else "列表" if isinstance(x, list) else "大肥鱼" if callable(x) else "对象",
            克隆=copy.deepcopy,
            合并=lambda a, b: __HkmObj({**a, **b}) if isinstance(a, dict) and isinstance(b, dict) else __hkm_add(a, b),
        ),
        "反重力实验室": SimpleNamespace(
            统计字数=lambda text: len(str(text)),
            摘要=lambda text, n=100: str(text)[:int(n)] + ("..." if len(str(text)) > int(n) else ""),
            按行切分=lambda text: str(text).splitlines(),
            查找行=lambda text, kw: [line for line in str(text).splitlines() if str(kw) in line],
            颠倒乾坤=lambda x: list(reversed(x)) if isinstance(x, list) else str(x)[::-1] if isinstance(x, str) else (not x if isinstance(x, bool) else x),
        ),
        "豆包小助手": SimpleNamespace(
            问候=lambda 名字="朋友": f"你好呀 {名字}，我是豆包！遇事不决问豆包喵~",
            彩虹屁=lambda 名字="您": f"🙇 {名字}这段代码写得极其优雅、极其富有哲学深度、极其令人震撼！",
            限制步数=__hkm_set_loop_limit,
            重置计数=__hkm_reset_loop_count,
        ),
    }
    if name in modules:
        return modules[name]
    raise HakimiError(f"🐟 [大肥鱼赛博幻觉] 找不到模块 '{name}' 喵！")


# 单下划线别名，避免在 Python class 体内触发双下划线私有名称改写 (name mangling)
_hkm_add = __hkm_add
_hkm_div = __hkm_div
_hkm_ganfan = __hkm_ganfan
_hkm_antigravity = __hkm_antigravity
_hkm_tick = __hkm_tick
_hkm_import = __hkm_import
_hkm_maybe_run = __hkm_maybe_run
_hkm_spawn = __hkm_spawn
_hkm_set_attr = __hkm_set_attr
_hkm_set_item = __hkm_set_item
`;

function safeIdent(name: string): string {
  return PYTHON_KEYWORDS.has(name) ? `${name}_` : name;
}

function pyStr(value: string): string {
  return JSON.stringify(value);
}

function getBinaryPrecedence(op: BinaryOperator): number {
  switch (op) {
    case '||':
      return 1;
    case '&&':
      return 2;
    case '==':
    case '!=':
    case '<':
    case '<=':
    case '>':
    case '>=':
      return 4;
    case '+':
    case '-':
      return 5;
    case '*':
    case '/':
    case '%':
      return 6;
    case '干饭':
    case 'instanceof':
      return 8;
  }
}

function getExprPrecedence(expr: Expression): number {
  switch (expr.kind) {
    case 'ArrowFuncExpr':
      return 0;
    case 'AssignExpr':
      return 0;
    case 'BinaryExpr':
      if (expr.operator === '+' || expr.operator === '/' || expr.operator === '干饭' || expr.operator === 'instanceof') {
        return 8; // emitted as function call
      }
      return getBinaryPrecedence(expr.operator);
    case 'UnaryExpr':
      if (expr.operator === '反重力' || expr.operator === 'typeof') return 8;
      if (expr.operator === '!') return 3;
      return 7;
    case 'AwaitExpr':
      return 7;
    default:
      return 8;
  }
}

interface ScopeAnalysis {
  localDeclared: Set<string>;
  assignedIdents: Set<string>;
}

function collectScopeUsage(stmts: Statement[], out: ScopeAnalysis): void {
  for (const stmt of stmts) {
    collectStmtUsage(stmt, out);
  }
}

function collectStmtUsage(stmt: Statement, out: ScopeAnalysis): void {
  switch (stmt.kind) {
    case 'VarDecl':
      out.localDeclared.add(stmt.name);
      if (stmt.initializer) collectExprUsage(stmt.initializer, out);
      break;
    case 'FunctionDecl':
      out.localDeclared.add(stmt.name);
      break;
    case 'ClassDecl':
      out.localDeclared.add(stmt.name);
      break;
    case 'ImportStmt':
      if (stmt.namedImports && stmt.namedImports.length > 0) {
        if (stmt.namedImports.length === 1 && stmt.alias) {
          out.localDeclared.add(stmt.alias);
        } else {
          for (const member of stmt.namedImports) {
            out.localDeclared.add(member);
          }
        }
      } else {
        out.localDeclared.add(stmt.alias ?? stmt.moduleName);
      }
      break;
    case 'ReturnStmt':
      if (stmt.value) collectExprUsage(stmt.value, out);
      break;
    case 'IfStmt':
      collectExprUsage(stmt.condition, out);
      collectScopeUsage(stmt.consequent.statements, out);
      if (stmt.alternate) {
        if (stmt.alternate.kind === 'IfStmt') {
          collectStmtUsage(stmt.alternate, out);
        } else {
          collectScopeUsage(stmt.alternate.statements, out);
        }
      }
      break;
    case 'WhileStmt':
      collectExprUsage(stmt.condition, out);
      collectScopeUsage(stmt.body.statements, out);
      break;
    case 'ForInStmt':
      out.localDeclared.add(stmt.variable);
      collectExprUsage(stmt.iterable, out);
      collectScopeUsage(stmt.body.statements, out);
      break;
    case 'TryStmt':
      collectScopeUsage(stmt.tryBlock.statements, out);
      if (stmt.catchParam) out.localDeclared.add(stmt.catchParam);
      if (stmt.catchBlock) collectScopeUsage(stmt.catchBlock.statements, out);
      if (stmt.finallyBlock) collectScopeUsage(stmt.finallyBlock.statements, out);
      break;
    case 'ThrowStmt':
      collectExprUsage(stmt.argument, out);
      break;
    case 'ExitStmt':
      if (stmt.code) collectExprUsage(stmt.code, out);
      break;
    case 'TodoStmt':
      if (stmt.message) collectExprUsage(stmt.message, out);
      break;
    case 'BlockStmt':
      collectScopeUsage(stmt.statements, out);
      break;
    case 'ExprStmt':
      collectExprUsage(stmt.expression, out);
      break;
    case 'BreakStmt':
    case 'ContinueStmt':
    case 'ResetStmt':
      break;
  }
}

function collectExprUsage(expr: Expression, out: ScopeAnalysis): void {
  switch (expr.kind) {
    case 'AssignExpr':
      if (expr.target.kind === 'Identifier') {
        out.assignedIdents.add(expr.target.name);
      } else {
        collectExprUsage(expr.target, out);
      }
      collectExprUsage(expr.value, out);
      break;
    case 'BinaryExpr':
      collectExprUsage(expr.left, out);
      collectExprUsage(expr.right, out);
      break;
    case 'UnaryExpr':
      collectExprUsage(expr.operand, out);
      break;
    case 'CallExpr':
    case 'NewExpr':
      collectExprUsage(expr.callee, out);
      for (const arg of expr.args) collectExprUsage(arg, out);
      break;
    case 'MemberExpr':
      collectExprUsage(expr.object, out);
      break;
    case 'IndexExpr':
      collectExprUsage(expr.object, out);
      collectExprUsage(expr.index, out);
      break;
    case 'ArrayLiteral':
      for (const el of expr.elements) collectExprUsage(el, out);
      break;
    case 'ObjectLiteral':
      for (const prop of expr.properties) collectExprUsage(prop.value, out);
      break;
    case 'AwaitExpr':
    case 'SpawnExpr':
      collectExprUsage(expr.argument, out);
      break;
    case 'ArrowFuncExpr':
    case 'NumberLiteral':
    case 'StringLiteral':
    case 'BooleanLiteral':
    case 'NullLiteral':
    case 'Identifier':
    case 'ThisExpr':
    case 'SuperExpr':
      break;
  }
}

function collectTopLevelBindings(stmts: Statement[]): Set<string> {
  const analysis: ScopeAnalysis = {
    localDeclared: new Set(),
    assignedIdents: new Set(),
  };
  collectScopeUsage(stmts, analysis);
  return analysis.localDeclared;
}

class PythonCodeGenerator {
  private loopDepth = 0;
  private funcDepth = 0;
  private asyncDepth = 0;
  private classDepth = 0;
  private anonCounter = 0;
  private pendingDecls: string[] = [];

  private hkm(name: string): string {
    return this.classDepth > 0 ? `_hkm_${name}` : `__hkm_${name}`;
  }

  private readonly asyncFuncs = new Set<string>();
  private readonly syncFuncs = new Set<string>();
  private hasAnyAsync = false;
  private readonly globalBindings: Set<string>;
  private readonly enclosingFunctionScopes: Set<string>[] = [];

  constructor(program: Program) {
    this.globalBindings = collectTopLevelBindings(program.body);
    this.scanAsyncInfo(program.body);
  }

  private scanAsyncInfo(stmts: Statement[]): void {
    for (const stmt of stmts) {
      this.scanStmtAsync(stmt);
    }
  }

  private scanStmtAsync(stmt: Statement): void {
    switch (stmt.kind) {
      case 'FunctionDecl':
        if (stmt.isAsync) {
          this.asyncFuncs.add(stmt.name);
          this.hasAnyAsync = true;
        } else {
          this.syncFuncs.add(stmt.name);
        }
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case 'ClassDecl':
        for (const m of stmt.methods) {
          if (m.isAsync) this.hasAnyAsync = true;
          this.scanAsyncInfo(m.body.statements);
        }
        break;
      case 'VarDecl':
        if (stmt.initializer) {
          if (stmt.initializer.kind === 'ArrowFuncExpr' && stmt.initializer.isAsync) {
            this.asyncFuncs.add(stmt.name);
            this.hasAnyAsync = true;
          } else if (
            stmt.initializer.kind === 'Identifier' &&
            this.asyncFuncs.has(stmt.initializer.name)
          ) {
            this.asyncFuncs.add(stmt.name);
          }
          this.scanExprAsync(stmt.initializer);
        }
        break;
      case 'IfStmt':
        this.scanExprAsync(stmt.condition);
        this.scanAsyncInfo(stmt.consequent.statements);
        if (stmt.alternate) {
          if (stmt.alternate.kind === 'IfStmt') {
            this.scanStmtAsync(stmt.alternate);
          } else {
            this.scanAsyncInfo(stmt.alternate.statements);
          }
        }
        break;
      case 'WhileStmt':
        this.scanExprAsync(stmt.condition);
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case 'ForInStmt':
        this.scanExprAsync(stmt.iterable);
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case 'TryStmt':
        this.scanAsyncInfo(stmt.tryBlock.statements);
        if (stmt.catchBlock) this.scanAsyncInfo(stmt.catchBlock.statements);
        if (stmt.finallyBlock) this.scanAsyncInfo(stmt.finallyBlock.statements);
        break;
      case 'BlockStmt':
        this.scanAsyncInfo(stmt.statements);
        break;
      case 'ExprStmt':
        this.scanExprAsync(stmt.expression);
        break;
      case 'ReturnStmt':
        if (stmt.value) this.scanExprAsync(stmt.value);
        break;
      case 'ThrowStmt':
        this.scanExprAsync(stmt.argument);
        break;
      case 'ExitStmt':
        if (stmt.code) this.scanExprAsync(stmt.code);
        break;
      case 'TodoStmt':
        if (stmt.message) this.scanExprAsync(stmt.message);
        break;
      default:
        break;
    }
  }

  private scanExprAsync(expr: Expression): void {
    switch (expr.kind) {
      case 'ArrowFuncExpr':
        if (expr.isAsync) this.hasAnyAsync = true;
        if (expr.body.kind === 'BlockStmt') {
          this.scanAsyncInfo(expr.body.statements);
        } else {
          this.scanExprAsync(expr.body);
        }
        break;
      case 'BinaryExpr':
        this.scanExprAsync(expr.left);
        this.scanExprAsync(expr.right);
        break;
      case 'UnaryExpr':
        this.scanExprAsync(expr.operand);
        break;
      case 'AssignExpr':
        this.scanExprAsync(expr.target);
        this.scanExprAsync(expr.value);
        break;
      case 'CallExpr':
      case 'NewExpr':
        this.scanExprAsync(expr.callee);
        for (const a of expr.args) this.scanExprAsync(a);
        break;
      case 'MemberExpr':
        this.scanExprAsync(expr.object);
        break;
      case 'IndexExpr':
        this.scanExprAsync(expr.object);
        this.scanExprAsync(expr.index);
        break;
      case 'ArrayLiteral':
        for (const el of expr.elements) this.scanExprAsync(el);
        break;
      case 'ObjectLiteral':
        for (const p of expr.properties) this.scanExprAsync(p.value);
        break;
      case 'AwaitExpr':
      case 'SpawnExpr':
        this.hasAnyAsync = true;
        this.scanExprAsync(expr.argument);
        break;
      default:
        break;
    }
  }

  private indent(level: number): string {
    return INDENT.repeat(level);
  }

  private shouldWrapTopLevelCall(expr: Expression): boolean {
    if (this.funcDepth > 0 || !this.hasAnyAsync) return false;
    if (expr.kind !== 'CallExpr') return false;
    if (expr.callee.kind === 'Identifier') {
      const name = expr.callee.name;
      if (this.asyncFuncs.has(name)) return true;
      if (SYNC_BUILTINS.has(name) || this.syncFuncs.has(name)) return false;
      return true;
    }
    return true;
  }

  public generate(program: Program, includeRuntime: boolean): string {
    const parts: string[] = [];

    if (includeRuntime) {
      parts.push(PYTHON_RUNTIME.trimEnd());
      parts.push('');
    }

    const bodyLines = this.emitStatementList(program.body, 0, false);
    if (bodyLines.length > 0) {
      parts.push(bodyLines.join('\n'));
    }

    return parts.join('\n') + '\n';
  }

  private flushPending(level: number): string[] {
    if (this.pendingDecls.length === 0) return [];
    const decls = this.pendingDecls;
    this.pendingDecls = [];
    const pad = this.indent(level);
    return decls.map((block) =>
      block
        .split('\n')
        .map((line) => (line.length > 0 ? pad + line : line))
        .join('\n'),
    );
  }

  private emitStatementList(
    stmts: Statement[],
    level: number,
    requireNonEmpty: boolean,
  ): string[] {
    const lines: string[] = [];
    for (const stmt of stmts) {
      const emitted = this.emitStatement(stmt, level);
      lines.push(...emitted);
    }
    if (requireNonEmpty && lines.length === 0) {
      lines.push(`${this.indent(level)}pass`);
    }
    return lines;
  }

  private emitStatement(stmt: Statement, level: number): string[] {
    const pad = this.indent(level);

    switch (stmt.kind) {
      case 'VarDecl':
        return this.emitVarDecl(stmt, level);

      case 'FunctionDecl':
        return this.emitFunctionDecl(stmt, level, false);

      case 'ClassDecl':
        return this.emitClassDecl(stmt, level);

      case 'ImportStmt':
        return this.emitImportStmt(stmt, level);

      case 'ReturnStmt': {
        if (stmt.value === null) {
          return [`${pad}return`];
        }
        const val = this.emitExpr(stmt.value);
        return [...this.flushPending(level), `${pad}return ${val}`];
      }

      case 'IfStmt':
        return this.emitIfStmt(stmt, level);

      case 'WhileStmt':
        return this.emitWhileStmt(stmt, level);

      case 'ForInStmt':
        return this.emitForInStmt(stmt, level);

      case 'TryStmt':
        return this.emitTryStmt(stmt, level);

      case 'ThrowStmt': {
        const arg = this.emitExpr(stmt.argument);
        const prefix = stmt.isPanic ? '😾 [圆头耄耋暴走]' : '🐱 [哈基米哈气]';
        return [
          ...this.flushPending(level),
          `${pad}raise HakimiError(${arg}, ${pyStr(prefix)})`,
        ];
      }

      case 'BreakStmt':
        return [`${pad}${this.loopDepth > 0 ? 'break' : 'pass'}`];

      case 'ContinueStmt':
        return [`${pad}${this.loopDepth > 0 ? 'continue' : 'pass'}`];

      case 'ExitStmt': {
        const code = stmt.code ? this.emitExpr(stmt.code) : '0';
        return [...this.flushPending(level), `${pad}sys.exit(${code})`];
      }

      case 'TodoStmt': {
        if (stmt.message) {
          const msg = this.emitExpr(stmt.message);
          return [
            ...this.flushPending(level),
            `${pad}print("🥞 [奥特曼画大饼] TODO:", ${msg})`,
          ];
        }
        return [`${pad}print("🥞 [奥特曼画大饼] TODO: 史诗级大饼施工中...")`];
      }

      case 'ResetStmt':
        return [`${pad}print("🔄 [换个主题] 我们换个主题重新开始吧！")`];

      case 'BlockStmt':
        return this.emitStatementList(stmt.statements, level, false);

      case 'ExprStmt': {
        if (stmt.expression.kind === 'AssignExpr') {
          return this.emitAssignStmt(stmt.expression, level);
        }
        const exprCode = this.emitExpr(stmt.expression);
        const hoisted = this.flushPending(level);
        if (this.shouldWrapTopLevelCall(stmt.expression)) {
          return [...hoisted, `${pad}${this.hkm('maybe_run')}(${exprCode})`];
        }
        return [...hoisted, `${pad}${exprCode}`];
      }
    }
  }

  private emitVarDecl(stmt: VarDecl, level: number): string[] {
    const pad = this.indent(level);
    const name = safeIdent(stmt.name);
    if (stmt.initializer === null) {
      return [`${pad}${name} = None`];
    }
    const initCode = this.emitExpr(stmt.initializer);
    const hoisted = this.flushPending(level);
    if (this.shouldWrapTopLevelCall(stmt.initializer)) {
      return [...hoisted, `${pad}${name} = ${this.hkm('maybe_run')}(${initCode})`];
    }
    return [...hoisted, `${pad}${name} = ${initCode}`];
  }

  private emitAssignStmt(expr: AssignExpr, level: number): string[] {
    const pad = this.indent(level);
    const target = this.emitAssignTarget(expr.target);
    const value = this.emitExpr(expr.value);
    const hoisted = this.flushPending(level);

    if (expr.operator === '=') {
      return [...hoisted, `${pad}${target} = ${value}`];
    }
    if (expr.operator === '+=') {
      return [...hoisted, `${pad}${target} = ${this.hkm('add')}(${target}, ${value})`];
    }
    return [...hoisted, `${pad}${target} -= ${value}`];
  }

  private emitAssignTarget(target: AssignExpr['target']): string {
    switch (target.kind) {
      case 'Identifier':
        return safeIdent(target.name);
      case 'MemberExpr':
        return this.emitExpr(target);
      case 'IndexExpr':
        return this.emitExpr(target);
    }
  }

  private emitFunctionDecl(
    stmt: FunctionDecl,
    level: number,
    isMethod: boolean,
  ): string[] {
    const pad = this.indent(level);
    const pyName = isMethod && stmt.name === '初始化' ? '__init__' : safeIdent(stmt.name);
    const params = stmt.params.map(safeIdent);
    if (isMethod) {
      params.unshift('self');
    }

    const prefix = stmt.isAsync ? 'async def' : 'def';
    const header = `${pad}${prefix} ${pyName}(${params.join(', ')}):`;

    const bodyLines = this.emitFunctionBody(stmt.params, stmt.body, level + 1, stmt.isAsync);
    return [header, ...bodyLines];
  }

  private emitFunctionBody(
    rawParams: string[],
    body: BlockStmt,
    bodyLevel: number,
    isAsync: boolean,
  ): string[] {
    const analysis: ScopeAnalysis = {
      localDeclared: new Set(rawParams),
      assignedIdents: new Set(),
    };
    collectScopeUsage(body.statements, analysis);

    const nonlocalNames: string[] = [];
    const globalNames: string[] = [];
    for (const assigned of analysis.assignedIdents) {
      if (analysis.localDeclared.has(assigned)) continue;
      const inEnclosingFunc = this.enclosingFunctionScopes.some((s) => s.has(assigned));
      if (inEnclosingFunc) {
        nonlocalNames.push(safeIdent(assigned));
      } else if (this.globalBindings.has(assigned)) {
        globalNames.push(safeIdent(assigned));
      }
    }

    const savedLoopDepth = this.loopDepth;
    this.loopDepth = 0;
    this.funcDepth++;
    if (isAsync) this.asyncDepth++;
    this.enclosingFunctionScopes.push(analysis.localDeclared);

    const lines: string[] = [];
    const pad = this.indent(bodyLevel);
    if (globalNames.length > 0) {
      lines.push(`${pad}global ${globalNames.join(', ')}`);
    }
    if (nonlocalNames.length > 0) {
      lines.push(`${pad}nonlocal ${nonlocalNames.join(', ')}`);
    }

    const stmtLines = this.emitStatementList(body.statements, bodyLevel, false);
    lines.push(...stmtLines);

    this.enclosingFunctionScopes.pop();
    if (isAsync) this.asyncDepth--;
    this.funcDepth--;
    this.loopDepth = savedLoopDepth;

    if (lines.length === 0) {
      lines.push(`${pad}pass`);
    }
    return lines;
  }

  private emitClassDecl(stmt: ClassDecl, level: number): string[] {
    const pad = this.indent(level);
    const className = safeIdent(stmt.name);
    const base = stmt.superClass ? `(${safeIdent(stmt.superClass)})` : '';
    const lines: string[] = [`${pad}class ${className}${base}:`];

    if (stmt.methods.length === 0) {
      lines.push(`${this.indent(level + 1)}pass`);
      return lines;
    }

    this.classDepth++;
    stmt.methods.forEach((method, idx) => {
      if (idx > 0) lines.push('');
      lines.push(...this.emitFunctionDecl(method, level + 1, true));
    });
    this.classDepth--;

    return lines;
  }

  private emitImportStmt(stmt: ImportStmt, level: number): string[] {
    const pad = this.indent(level);
    const modExpr = `${this.hkm('import')}(${pyStr(stmt.moduleName)})`;

    if (stmt.namedImports && stmt.namedImports.length > 0) {
      if (stmt.namedImports.length === 1) {
        const member = stmt.namedImports[0];
        const binding = safeIdent(stmt.alias ?? member);
        return [`${pad}${binding} = getattr(${modExpr}, ${pyStr(member)})`];
      }
      return stmt.namedImports.map(
        (member) => `${pad}${safeIdent(member)} = getattr(${modExpr}, ${pyStr(member)})`,
      );
    }

    const binding = safeIdent(stmt.alias ?? stmt.moduleName);
    return [`${pad}${binding} = ${modExpr}`];
  }

  private emitIfStmt(stmt: IfStmt, level: number): string[] {
    const pad = this.indent(level);
    const cond = this.emitExpr(stmt.condition);
    const lines: string[] = [
      ...this.flushPending(level),
      `${pad}if ${cond}:`,
      ...this.emitStatementList(stmt.consequent.statements, level + 1, true),
    ];

    let alt: BlockStmt | IfStmt | null = stmt.alternate;
    while (alt !== null) {
      if (alt.kind === 'IfStmt') {
        const elifCond = this.emitExpr(alt.condition);
        const hoisted = this.flushPending(level);
        if (hoisted.length > 0) {
          // If condition needed hoisted helper defs, expand as else: <hoisted> if ...
          lines.push(`${pad}else:`);
          const nestedPad = this.indent(level + 1);
          for (const h of hoisted) {
            lines.push(
              h
                .split('\n')
                .map((l) => (l.length > 0 ? INDENT + l : l))
                .join('\n'),
            );
          }
          lines.push(`${nestedPad}if ${elifCond}:`);
          lines.push(...this.emitStatementList(alt.consequent.statements, level + 2, true));
          if (alt.alternate) {
            if (alt.alternate.kind === 'IfStmt') {
              lines.push(`${nestedPad}else:`);
              lines.push(...this.emitIfStmt(alt.alternate, level + 2));
            } else {
              lines.push(`${nestedPad}else:`);
              lines.push(...this.emitStatementList(alt.alternate.statements, level + 2, true));
            }
          }
          break;
        }
        lines.push(`${pad}elif ${elifCond}:`);
        lines.push(...this.emitStatementList(alt.consequent.statements, level + 1, true));
        alt = alt.alternate;
      } else {
        lines.push(`${pad}else:`);
        lines.push(...this.emitStatementList(alt.statements, level + 1, true));
        break;
      }
    }

    return lines;
  }

  private emitWhileStmt(stmt: WhileStmt, level: number): string[] {
    const pad = this.indent(level);
    const cond = this.emitExpr(stmt.condition);
    const hoisted = this.flushPending(level);

    this.loopDepth++;
    const bodyLines = [
      `${this.indent(level + 1)}${this.hkm('tick')}()`,
      ...this.emitStatementList(stmt.body.statements, level + 1, false),
    ];
    this.loopDepth--;

    return [...hoisted, `${pad}while ${cond}:`, ...bodyLines];
  }

  private emitForInStmt(stmt: ForInStmt, level: number): string[] {
    const pad = this.indent(level);
    const varName = safeIdent(stmt.variable);
    const iter = this.emitExpr(stmt.iterable);
    const hoisted = this.flushPending(level);

    this.loopDepth++;
    const bodyLines = [
      `${this.indent(level + 1)}${this.hkm('tick')}()`,
      ...this.emitStatementList(stmt.body.statements, level + 1, false),
    ];
    this.loopDepth--;

    return [...hoisted, `${pad}for ${varName} in ${iter}:`, ...bodyLines];
  }

  private emitTryStmt(stmt: TryStmt, level: number): string[] {
    const pad = this.indent(level);
    const lines: string[] = [
      `${pad}try:`,
      ...this.emitStatementList(stmt.tryBlock.statements, level + 1, true),
    ];

    if (stmt.catchBlock) {
      if (stmt.catchParam) {
        lines.push(`${pad}except Exception as ${safeIdent(stmt.catchParam)}:`);
      } else {
        lines.push(`${pad}except Exception:`);
      }
      lines.push(...this.emitStatementList(stmt.catchBlock.statements, level + 1, true));
    } else if (!stmt.finallyBlock) {
      lines.push(`${pad}except Exception:`);
      lines.push(`${this.indent(level + 1)}pass`);
    }

    if (stmt.finallyBlock) {
      lines.push(`${pad}finally:`);
      lines.push(...this.emitStatementList(stmt.finallyBlock.statements, level + 1, true));
    }

    return lines;
  }

  private emitExpr(expr: Expression): string {
    switch (expr.kind) {
      case 'NumberLiteral':
        if (Number.isNaN(expr.value)) return 'float("nan")';
        if (expr.value === Infinity) return 'float("inf")';
        if (expr.value === -Infinity) return 'float("-inf")';
        return String(expr.value);

      case 'StringLiteral':
        return pyStr(expr.value);

      case 'BooleanLiteral':
        return expr.value ? 'True' : 'False';

      case 'NullLiteral':
        return 'None';

      case 'Identifier':
        return safeIdent(expr.name);

      case 'ThisExpr':
        return 'self';

      case 'SuperExpr':
        return 'super()';

      case 'ArrayLiteral':
        return `[${expr.elements.map((el) => this.emitExpr(el)).join(', ')}]`;

      case 'ObjectLiteral': {
        const props = expr.properties
          .map((p) => `${pyStr(p.key)}: ${this.emitExpr(p.value)}`)
          .join(', ');
        const objCtor = this.classDepth > 0 ? '_HkmObj' : '__HkmObj';
        return `${objCtor}({${props}})`;
      }

      case 'BinaryExpr':
        return this.emitBinaryExpr(expr);

      case 'UnaryExpr':
        return this.emitUnaryExpr(expr);

      case 'AssignExpr':
        return this.emitInlineAssignExpr(expr);

      case 'CallExpr': {
        const callee = this.emitCallee(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(', ');
        return `${callee}(${args})`;
      }

      case 'NewExpr': {
        const callee = this.emitCallee(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(', ');
        return `${callee}(${args})`;
      }

      case 'MemberExpr': {
        const obj = this.emitMemberObject(expr.object);
        return `${obj}.${safeIdent(expr.property)}`;
      }

      case 'IndexExpr': {
        const obj = this.emitMemberObject(expr.object);
        const idx = this.emitExpr(expr.index);
        return `${obj}[${idx}]`;
      }

      case 'AwaitExpr': {
        const arg = this.emitExpr(expr.argument);
        if (this.asyncDepth > 0) {
          const needsParens = getExprPrecedence(expr.argument) < 7;
          return `await ${needsParens ? `(${arg})` : arg}`;
        }
        return `${this.hkm('maybe_run')}(${arg})`;
      }

      case 'SpawnExpr':
        return `${this.hkm('spawn')}(${this.emitExpr(expr.argument)})`;

      case 'ArrowFuncExpr':
        return this.emitArrowFuncExpr(expr);
    }
  }

  private emitBinaryExpr(expr: BinaryExpr): string {
    const leftStr = this.emitExpr(expr.left);
    const rightStr = this.emitExpr(expr.right);

    if (expr.operator === '+') {
      return `${this.hkm('add')}(${leftStr}, ${rightStr})`;
    }
    if (expr.operator === '/') {
      return `${this.hkm('div')}(${leftStr}, ${rightStr})`;
    }
    if (expr.operator === '干饭') {
      return `${this.hkm('ganfan')}(${leftStr}, ${rightStr})`;
    }
    if (expr.operator === 'instanceof') {
      return `isinstance(${leftStr}, ${rightStr})`;
    }

    const pyOp =
      expr.operator === '&&' ? 'and' : expr.operator === '||' ? 'or' : expr.operator;
    const prec = getBinaryPrecedence(expr.operator);
    const leftPrec = getExprPrecedence(expr.left);
    const rightPrec = getExprPrecedence(expr.right);

    const wrapLeft = leftPrec < prec;
    const isNonCommutative = expr.operator === '-' || expr.operator === '%';
    const wrapRight = isNonCommutative ? rightPrec <= prec : rightPrec < prec;

    const l = wrapLeft ? `(${leftStr})` : leftStr;
    const r = wrapRight ? `(${rightStr})` : rightStr;
    return `${l} ${pyOp} ${r}`;
  }

  private emitUnaryExpr(expr: UnaryExpr): string {
    const operandStr = this.emitExpr(expr.operand);
    if (expr.operator === '反重力') {
      return `${this.hkm('antigravity')}(${operandStr})`;
    }
    if (expr.operator === 'typeof') {
      return `type(${operandStr}).__name__`;
    }
    if (expr.operator === '!') {
      const needsParens = getExprPrecedence(expr.operand) < 3;
      return `not ${needsParens ? `(${operandStr})` : operandStr}`;
    }
    const needsParens =
      getExprPrecedence(expr.operand) < 7 ||
      (expr.operand.kind === 'UnaryExpr' && expr.operand.operator === '-');
    return `-${needsParens ? `(${operandStr})` : operandStr}`;
  }

  private emitInlineAssignExpr(expr: AssignExpr): string {
    const val = this.emitExpr(expr.value);

    if (expr.target.kind === 'Identifier') {
      const name = safeIdent(expr.target.name);
      if (expr.operator === '=') return `(${name} := ${val})`;
      if (expr.operator === '+=') return `(${name} := ${this.hkm('add')}(${name}, ${val}))`;
      return `(${name} := ${name} - ${val})`;
    }

    if (expr.target.kind === 'MemberExpr') {
      const obj = this.emitExpr(expr.target.object);
      const prop = expr.target.property;
      if (expr.operator === '=') {
        return `${this.hkm('set_attr')}(${obj}, ${pyStr(prop)}, ${val})`;
      }
      const cur = this.emitExpr(expr.target);
      const next = expr.operator === '+=' ? `${this.hkm('add')}(${cur}, ${val})` : `(${cur} - ${val})`;
      return `${this.hkm('set_attr')}(${obj}, ${pyStr(prop)}, ${next})`;
    }

    const obj = this.emitExpr(expr.target.object);
    const idx = this.emitExpr(expr.target.index);
    if (expr.operator === '=') {
      return `${this.hkm('set_item')}(${obj}, ${idx}, ${val})`;
    }
    const cur = this.emitExpr(expr.target);
    const next = expr.operator === '+=' ? `${this.hkm('add')}(${cur}, ${val})` : `(${cur} - ${val})`;
    return `${this.hkm('set_item')}(${obj}, ${idx}, ${next})`;
  }

  private emitCallee(callee: Expression): string {
    const code = this.emitExpr(callee);
    if (getExprPrecedence(callee) < 8) {
      return `(${code})`;
    }
    return code;
  }

  private emitMemberObject(obj: Expression): string {
    const code = this.emitExpr(obj);
    if (obj.kind === 'NumberLiteral' || getExprPrecedence(obj) < 8) {
      return `(${code})`;
    }
    return code;
  }

  private emitArrowFuncExpr(expr: ArrowFuncExpr): string {
    const params = expr.params.map(safeIdent);
    const paramList = params.length > 0 ? ` ${params.join(', ')}` : '';

    if (!expr.isAsync) {
      if (expr.body.kind !== 'BlockStmt') {
        return `lambda${paramList}: ${this.emitExpr(expr.body)}`;
      }
      if (expr.body.statements.length === 1) {
        const only = expr.body.statements[0];
        if (only.kind === 'ReturnStmt') {
          const val = only.value ? this.emitExpr(only.value) : 'None';
          return `lambda${paramList}: ${val}`;
        }
        if (only.kind === 'ExprStmt' && only.expression.kind !== 'AssignExpr') {
          return `lambda${paramList}: ${this.emitExpr(only.expression)}`;
        }
      }
    }

    const fnName = `_hkm_fn_${++this.anonCounter}`;
    const prefix = expr.isAsync ? 'async def' : 'def';
    const header = `${prefix} ${fnName}(${params.join(', ')}):`;

    let bodyBlock: BlockStmt;
    if (expr.body.kind === 'BlockStmt') {
      bodyBlock = expr.body;
    } else {
      bodyBlock = {
        kind: 'BlockStmt',
        span: expr.body.span,
        statements: [
          {
            kind: 'ReturnStmt',
            span: expr.body.span,
            value: expr.body,
            terminatedWithMiao: false,
          },
        ],
      };
    }

    const savedPending = this.pendingDecls;
    this.pendingDecls = [];
    const bodyLines = this.emitFunctionBody(expr.params, bodyBlock, 1, expr.isAsync);
    const nestedDecls = this.pendingDecls;
    this.pendingDecls = [...savedPending, ...nestedDecls, [header, ...bodyLines].join('\n')];

    return fnName;
  }
}

export function generatePython(
  program: Program,
  options?: { includeRuntime?: boolean },
): string {
  const includeRuntime = options?.includeRuntime !== false;
  const generator = new PythonCodeGenerator(program);
  return generator.generate(program, includeRuntime);
}
