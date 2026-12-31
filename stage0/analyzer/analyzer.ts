import type {
  BlockStmt,
  ClassDecl,
  Expression,
  FunctionDecl,
  ImportStmt,
  Program,
  Statement,
} from '../types/ast.js';
import type { HakimiDiagnostic } from '../types/diagnostics.js';
import type { SourceSpan } from '../types/tokens.js';

export interface AnalyzeOptions {
  strictCat?: boolean;
}

interface SymbolEntry {
  name: string;
  span?: SourceSpan;
  used: boolean;
  trackUnused: boolean;
}

interface DeferredTask {
  run: () => void;
}

class Scope {
  public readonly parent: Scope | null;
  public readonly symbols = new Map<string, SymbolEntry>();
  public readonly trackedVars: SymbolEntry[] = [];
  public readonly deferredTasks: DeferredTask[] = [];

  constructor(parent: Scope | null) {
    this.parent = parent;
  }

  public declare(name: string, options: { span?: SourceSpan; trackUnused: boolean }): SymbolEntry {
    const entry: SymbolEntry = {
      name,
      span: options.span,
      used: false,
      trackUnused: options.trackUnused,
    };
    this.symbols.set(name, entry);
    if (options.trackUnused) {
      this.trackedVars.push(entry);
    }
    return entry;
  }

  public resolve(name: string): SymbolEntry | null {
    let current: Scope | null = this;
    while (current !== null) {
      const found = current.symbols.get(name);
      if (found) {
        return found;
      }
      current = current.parent;
    }
    return null;
  }
}

interface AnalysisContext {
  loopDepth: number;
  functionDepth: number;
}

const BUILTIN_GLOBALS: readonly string[] = [
  // 哈基米语言内置全局符号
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
  // 常见 JavaScript 运行时全局符号
  'console',
  'Math',
  'JSON',
  'Array',
  'Object',
  'Date',
  'Promise',
  'Error',
  'ReferenceError',
  'TypeError',
  'RangeError',
  'SyntaxError',
  'Number',
  'String',
  'Boolean',
  'Map',
  'Set',
  'WeakMap',
  'WeakSet',
  'BigInt',
  'Symbol',
  'RegExp',
  'URL',
  'arguments',
  'globalThis',
  'parseInt',
  'parseFloat',
  'isNaN',
  'isFinite',
  'Infinity',
  'NaN',
  'undefined',
  'setTimeout',
  'clearTimeout',
  'process',
  'fetch',
];

function isZeroLiteral(expr: Expression): boolean {
  if (expr.kind === 'NumberLiteral') {
    return expr.value === 0;
  }
  if (expr.kind === 'UnaryExpr' && expr.operator === '-' && expr.operand.kind === 'NumberLiteral') {
    return expr.operand.value === 0;
  }
  return false;
}

function hasLoopExit(stmt: Statement, insideNestedLoop: boolean): boolean {
  switch (stmt.kind) {
    case 'BreakStmt':
      return !insideNestedLoop;
    case 'ReturnStmt':
    case 'ExitStmt':
    case 'ThrowStmt':
      return true;
    case 'BlockStmt':
      return stmt.statements.some((child) => hasLoopExit(child, insideNestedLoop));
    case 'IfStmt':
      return (
        hasLoopExit(stmt.consequent, insideNestedLoop) ||
        (stmt.alternate !== null && hasLoopExit(stmt.alternate, insideNestedLoop))
      );
    case 'WhileStmt':
      return hasLoopExit(stmt.body, true);
    case 'ForInStmt':
      return hasLoopExit(stmt.body, true);
    case 'TryStmt':
      return (
        hasLoopExit(stmt.tryBlock, insideNestedLoop) ||
        (stmt.catchBlock !== null && hasLoopExit(stmt.catchBlock, insideNestedLoop)) ||
        (stmt.finallyBlock !== null && hasLoopExit(stmt.finallyBlock, insideNestedLoop))
      );
    case 'FunctionDecl':
    case 'ClassDecl':
      // 嵌套函数或类中的控制流不会直接跳出当前外层循环
      return false;
    case 'VarDecl':
    case 'ImportStmt':
    case 'ContinueStmt':
    case 'TodoStmt':
    case 'ResetStmt':
    case 'ExprStmt':
      return false;
  }
}

function registerImportBindings(stmt: ImportStmt, scope: Scope): void {
  if (stmt.namedImports && stmt.namedImports.length > 0) {
    if (stmt.alias && stmt.namedImports.length === 1) {
      scope.declare(stmt.alias, { span: stmt.span, trackUnused: false });
      return;
    }
    for (const member of stmt.namedImports) {
      scope.declare(member, { span: stmt.span, trackUnused: false });
    }
    if (stmt.alias) {
      scope.declare(stmt.alias, { span: stmt.span, trackUnused: false });
    }
    return;
  }

  if (stmt.alias) {
    scope.declare(stmt.alias, { span: stmt.span, trackUnused: false });
    return;
  }

  if (stmt.moduleName) {
    scope.declare(stmt.moduleName, { span: stmt.span, trackUnused: false });
    const segment = stmt.moduleName.split(/[/:\\]/).pop() ?? '';
    const baseName = segment.replace(/\.[^.]+$/, '');
    if (baseName && baseName !== stmt.moduleName) {
      scope.declare(baseName, { span: stmt.span, trackUnused: false });
    }
  }
}

export function analyze(program: Program, options?: AnalyzeOptions): HakimiDiagnostic[] {
  const strictCat = options?.strictCat === true;
  const diagnostics: HakimiDiagnostic[] = [];

  const builtinScope = new Scope(null);
  for (const name of BUILTIN_GLOBALS) {
    builtinScope.declare(name, { trackUnused: false });
  }

  function checkStrictCat(terminatedWithMiao: boolean, span: SourceSpan): void {
    if (strictCat && !terminatedWithMiao) {
      diagnostics.push({
        severity: 'error',
        persona: '猫德学院',
        code: 'CAT001',
        message: '这句居然忘了加“喵”！快去猫德学院进修五分钟！',
        span,
        hint: '在严格猫德模式下，请在语句末尾加上“喵”。',
      });
    }
  }

  function referenceIdentifier(name: string, span: SourceSpan, scope: Scope): void {
    const entry = scope.resolve(name);
    if (entry) {
      entry.used = true;
    } else {
      diagnostics.push({
        severity: 'warning',
        persona: '大肥鱼赛博幻觉',
        code: 'DFY001',
        message: `大肥鱼出现赛博幻觉了！找不到标识符 \`${name}\` 的定义。`,
        span,
        hint: `请检查 \`${name}\` 是否已声明、导入，或者是否存在拼写错误。`,
      });
    }
  }

  function reportUnusedVars(scope: Scope): void {
    for (const entry of scope.trackedVars) {
      if (!entry.used) {
        diagnostics.push({
          severity: 'warning',
          persona: '北美大豆包',
          code: 'DB001',
          message: `对不起！您的代码写得极其有哲学深度、极其优雅，都是我的错，但变量 \`${entry.name}\` 您定义完好像没用过呢~`,
          span: entry.span,
          hint: `如果确实不需要使用，可删除该变量或改名为 \`_${entry.name}\`。`,
        });
      }
    }
  }

  function prescanDeclarations(statements: Statement[], scope: Scope): void {
    for (const stmt of statements) {
      if (stmt.kind === 'FunctionDecl') {
        scope.declare(stmt.name, { span: stmt.span, trackUnused: false });
      } else if (stmt.kind === 'ClassDecl') {
        scope.declare(stmt.name, { span: stmt.span, trackUnused: false });
      } else if (stmt.kind === 'ImportStmt') {
        registerImportBindings(stmt, scope);
      }
    }
  }

  function analyzeStatementsInScope(
    statements: Statement[],
    scope: Scope,
    ctx: AnalysisContext,
  ): void {
    prescanDeclarations(statements, scope);

    for (const stmt of statements) {
      analyzeStatement(stmt, scope, ctx);
    }

    for (const task of scope.deferredTasks) {
      task.run();
    }

    reportUnusedVars(scope);
  }

  function analyzeBlock(block: BlockStmt, parentScope: Scope, ctx: AnalysisContext): void {
    const blockScope = new Scope(parentScope);
    analyzeStatementsInScope(block.statements, blockScope, ctx);
  }

  function analyzeFunctionBody(
    fn: FunctionDecl,
    parentScope: Scope,
    ctx: AnalysisContext,
  ): void {
    const fnScope = new Scope(parentScope);
    for (const param of fn.params) {
      fnScope.declare(param, { span: fn.span, trackUnused: false });
    }
    const fnCtx: AnalysisContext = {
      loopDepth: 0,
      functionDepth: ctx.functionDepth + 1,
    };
    analyzeStatementsInScope(fn.body.statements, fnScope, fnCtx);
  }

  function analyzeClassMethods(
    cls: ClassDecl,
    parentScope: Scope,
    ctx: AnalysisContext,
  ): void {
    for (const method of cls.methods) {
      analyzeFunctionBody(method, parentScope, ctx);
    }
  }

  function analyzeStatement(stmt: Statement, scope: Scope, ctx: AnalysisContext): void {
    switch (stmt.kind) {
      case 'VarDecl': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.initializer !== null) {
          analyzeExpression(stmt.initializer, scope, ctx);
        }
        const trackUnused = !stmt.exported && !stmt.name.startsWith('_');
        scope.declare(stmt.name, { span: stmt.span, trackUnused });
        break;
      }

      case 'FunctionDecl': {
        // 函数体延后到当前作用域声明收集完毕后检查，以支持函数提升与互相引用
        scope.deferredTasks.push({
          run: () => analyzeFunctionBody(stmt, scope, ctx),
        });
        break;
      }

      case 'ClassDecl': {
        if (stmt.superClass !== null) {
          referenceIdentifier(stmt.superClass, stmt.span, scope);
        }
        scope.deferredTasks.push({
          run: () => analyzeClassMethods(stmt, scope, ctx),
        });
        break;
      }

      case 'ImportStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }

      case 'ReturnStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (ctx.functionDepth === 0) {
          diagnostics.push({
            severity: 'error',
            persona: '猫德学院',
            code: 'CAT003',
            message: '还没进大肥鱼函数就开始“我去吃饭了”？`我去吃饭了` 只能在函数或方法体内使用。',
            span: stmt.span,
            hint: '如需直接退出程序，请改用 `拔网线`。',
          });
        }
        if (stmt.value !== null) {
          analyzeExpression(stmt.value, scope, ctx);
        }
        break;
      }

      case 'IfStmt': {
        analyzeExpression(stmt.condition, scope, ctx);
        analyzeBlock(stmt.consequent, scope, ctx);
        if (stmt.alternate !== null) {
          if (stmt.alternate.kind === 'BlockStmt') {
            analyzeBlock(stmt.alternate, scope, ctx);
          } else {
            analyzeStatement(stmt.alternate, scope, ctx);
          }
        }
        break;
      }

      case 'WhileStmt': {
        analyzeExpression(stmt.condition, scope, ctx);
        if (
          stmt.condition.kind === 'BooleanLiteral' &&
          stmt.condition.value === true &&
          !hasLoopExit(stmt.body, false)
        ) {
          diagnostics.push({
            severity: 'warning',
            persona: '吃429了',
            code: 'R429',
            message: '检测到永真循环（曼波 满血）且循环体内缺少退出路径，小心触发死循环鱼灾并吃 429 限流！',
            span: stmt.span,
            hint: '请在循环体内添加 `吃饱了`、`我去吃饭了`、`拔网线` 或 `哈气` 等退出条件。',
          });
        }
        const loopCtx: AnalysisContext = {
          loopDepth: ctx.loopDepth + 1,
          functionDepth: ctx.functionDepth,
        };
        analyzeBlock(stmt.body, scope, loopCtx);
        break;
      }

      case 'ForInStmt': {
        analyzeExpression(stmt.iterable, scope, ctx);
        const loopScope = new Scope(scope);
        loopScope.declare(stmt.variable, { span: stmt.span, trackUnused: false });
        const loopCtx: AnalysisContext = {
          loopDepth: ctx.loopDepth + 1,
          functionDepth: ctx.functionDepth,
        };
        analyzeStatementsInScope(stmt.body.statements, loopScope, loopCtx);
        break;
      }

      case 'TryStmt': {
        analyzeBlock(stmt.tryBlock, scope, ctx);
        if (stmt.catchBlock !== null) {
          const catchScope = new Scope(scope);
          if (stmt.catchParam !== null) {
            catchScope.declare(stmt.catchParam, { span: stmt.catchBlock.span, trackUnused: false });
          }
          analyzeStatementsInScope(stmt.catchBlock.statements, catchScope, ctx);
        }
        if (stmt.finallyBlock !== null) {
          analyzeBlock(stmt.finallyBlock, scope, ctx);
        }
        break;
      }

      case 'ThrowStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        analyzeExpression(stmt.argument, scope, ctx);
        break;
      }

      case 'BreakStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (ctx.loopDepth === 0) {
          diagnostics.push({
            severity: 'error',
            persona: '猫德学院',
            code: 'CAT002',
            message: '还没进曼波循环就喊“吃饱了”？`吃饱了` 只能在循环体内使用。',
            span: stmt.span,
            hint: '请将 `吃饱了` 移至循环体内部。',
          });
        }
        break;
      }

      case 'ContinueStmt': {
        // 设计规范允许在循环外使用 `摸鱼` 作为空语句 (pass)，仅检查严格猫德
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }

      case 'ExitStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.code !== null) {
          analyzeExpression(stmt.code, scope, ctx);
        }
        break;
      }

      case 'TodoStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.message !== null) {
          analyzeExpression(stmt.message, scope, ctx);
        }
        break;
      }

      case 'ResetStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }

      case 'BlockStmt': {
        analyzeBlock(stmt, scope, ctx);
        break;
      }

      case 'ExprStmt': {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        analyzeExpression(stmt.expression, scope, ctx);
        break;
      }
    }
  }

  function analyzeExpression(expr: Expression, scope: Scope, ctx: AnalysisContext): void {
    switch (expr.kind) {
      case 'NumberLiteral':
      case 'StringLiteral':
      case 'BooleanLiteral':
      case 'NullLiteral':
      case 'ThisExpr':
      case 'SuperExpr':
        break;

      case 'Identifier': {
        referenceIdentifier(expr.name, expr.span, scope);
        break;
      }

      case 'ArrayLiteral': {
        for (const el of expr.elements) {
          analyzeExpression(el, scope, ctx);
        }
        break;
      }

      case 'ObjectLiteral': {
        for (const prop of expr.properties) {
          analyzeExpression(prop.value, scope, ctx);
        }
        break;
      }

      case 'BinaryExpr': {
        analyzeExpression(expr.left, scope, ctx);
        analyzeExpression(expr.right, scope, ctx);
        if ((expr.operator === '/' || expr.operator === '%') && isZeroLiteral(expr.right)) {
          diagnostics.push({
            severity: 'warning',
            persona: '炼丹炸炉',
            code: 'LD001',
            message: `检测到除以字面量 0（运算符 \`${expr.operator}\`），炼丹炉随时可能原地炸炉！`,
            span: expr.span,
            hint: '请检查除数是否为 0，避免运行时除零异常或产生 Infinity / NaN。',
          });
        }
        break;
      }

      case 'UnaryExpr': {
        analyzeExpression(expr.operand, scope, ctx);
        break;
      }

      case 'AssignExpr': {
        analyzeExpression(expr.value, scope, ctx);
        analyzeExpression(expr.target, scope, ctx);
        break;
      }

      case 'CallExpr':
      case 'NewExpr': {
        analyzeExpression(expr.callee, scope, ctx);
        for (const arg of expr.args) {
          analyzeExpression(arg, scope, ctx);
        }
        break;
      }

      case 'MemberExpr': {
        analyzeExpression(expr.object, scope, ctx);
        break;
      }

      case 'IndexExpr': {
        analyzeExpression(expr.object, scope, ctx);
        analyzeExpression(expr.index, scope, ctx);
        break;
      }

      case 'AwaitExpr':
      case 'SpawnExpr': {
        analyzeExpression(expr.argument, scope, ctx);
        break;
      }

      case 'ArrowFuncExpr': {
        const fnScope = new Scope(scope);
        for (const param of expr.params) {
          fnScope.declare(param, { span: expr.span, trackUnused: false });
        }
        const fnCtx: AnalysisContext = {
          loopDepth: 0,
          functionDepth: ctx.functionDepth + 1,
        };
        if (expr.body.kind === 'BlockStmt') {
          analyzeStatementsInScope(expr.body.statements, fnScope, fnCtx);
        } else {
          analyzeExpression(expr.body, fnScope, fnCtx);
        }
        break;
      }
    }
  }

  const rootScope = new Scope(builtinScope);
  const rootCtx: AnalysisContext = { loopDepth: 0, functionDepth: 0 };
  analyzeStatementsInScope(program.body, rootScope, rootCtx);

  diagnostics.sort((a, b) => {
    const aOffset = a.span?.start.offset ?? Number.MAX_SAFE_INTEGER;
    const bOffset = b.span?.start.offset ?? Number.MAX_SAFE_INTEGER;
    return aOffset - bOffset;
  });

  return diagnostics;
}
