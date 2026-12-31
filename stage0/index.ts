import { tokenize } from './lexer/lexer.js';
import { parse } from './parser/parser.js';
import { analyze } from './analyzer/analyzer.js';
import { generateJS } from './codegen/js-codegen.js';
import { generatePython } from './codegen/py-codegen.js';
import { hakimify, hakimifyJS, hakimifyPython } from './translator/hakimify.js';
import {
  createHakimiRuntime,
  executeJS,
  wrapRuntimeError,
  type RuntimeHooks,
} from './runtime/runtime.js';
import {
  HakimiError,
  formatDiagnostic,
  type DiagnosticSeverity,
  type HakimiDiagnostic,
  type HakimiErrorPersona,
} from './types/diagnostics.js';
import type { CompileOptions, CompileResult, CompileTarget } from './types/options.js';

export interface RunResult {
  ok: boolean;
  output: string[];
  diagnostics: HakimiDiagnostic[];
  error?: HakimiError;
  jsCode?: string;
}

/**
 * 将哈基米语言 (.hkm) 源码编译为 JavaScript 或 Python 目标代码。
 * 发生 error 级诊断时不会抛出未捕获异常，而是返回 ok: false 与完整诊断列表。
 */
export function compile(source: string, options: CompileOptions = {}): CompileResult {
  const target: CompileTarget = options.target ?? 'js';
  const diagnostics: HakimiDiagnostic[] = [];

  try {
    const lexResult = tokenize(source);
    diagnostics.push(...lexResult.diagnostics);

    const parseResult = parse(lexResult.tokens);
    diagnostics.push(...parseResult.diagnostics);

    const hasSyntaxError = diagnostics.some((d) => d.severity === 'error');
    if (!hasSyntaxError) {
      const analyzeDiagnostics = analyze(parseResult.program, {
        strictCat: options.strictCat,
      });
      diagnostics.push(...analyzeDiagnostics);
    }

    const hasError = diagnostics.some((d) => d.severity === 'error');
    if (hasError) {
      return {
        code: '',
        target,
        diagnostics,
        ok: false,
      };
    }

    const code =
      target === 'py'
        ? generatePython(parseResult.program, {
            includeRuntime: options.includeRuntime,
          })
        : generateJS(parseResult.program, {
            includeRuntime: options.includeRuntime,
            moduleMode: options.moduleMode,
            bareModule: options.bareModule,
            runtimeImport: options.runtimeImport,
          });

    return {
      code,
      target,
      diagnostics,
      ok: true,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    diagnostics.push({
      severity: 'error',
      persona: '哈基米抑郁了',
      code: 'HKM999',
      message: `I am a disgrace... 编译器自己写抑郁了：${detail}`,
      hint: '这属于编译器内部异常，请检查源码结构或给作者提个 Issue 哄哄它喵！',
    });
    return {
      code: '',
      target,
      diagnostics,
      ok: false,
    };
  }
}

/**
 * 编译并在哈基米沙盒运行时中执行哈基米语言 (.hkm) 源码。
 * 完全浏览器兼容，不依赖 Node.js 专有 API。
 */
export async function run(
  source: string,
  options: CompileOptions & { hooks?: RuntimeHooks } = {},
): Promise<RunResult> {
  const compiled = compile(source, {
    ...options,
    target: 'js',
    includeRuntime: false,
  });

  if (!compiled.ok) {
    return {
      ok: false,
      output: [],
      diagnostics: compiled.diagnostics,
      jsCode: compiled.code || undefined,
    };
  }

  try {
    const execResult = await executeJS(compiled.code, options.hooks);
    if (execResult.error) {
      return {
        ok: false,
        output: execResult.output ?? [],
        diagnostics: compiled.diagnostics,
        error: execResult.error,
        jsCode: compiled.code,
      };
    }

    return {
      ok: true,
      output: execResult.output ?? [],
      diagnostics: compiled.diagnostics,
      jsCode: compiled.code,
    };
  } catch (err) {
    const wrapped = wrapRuntimeError(err);
    return {
      ok: false,
      output: [],
      diagnostics: compiled.diagnostics,
      error: wrapped,
      jsCode: compiled.code,
    };
  }
}

// Re-export 核心编译器与运行时函数
export {
  tokenize,
  parse,
  analyze,
  generateJS,
  generatePython,
  hakimify,
  hakimifyJS,
  hakimifyPython,
  createHakimiRuntime,
  executeJS,
  wrapRuntimeError,
  HakimiError,
  formatDiagnostic,
};

// Re-export 所有公共类型
export type {
  RuntimeHooks,
  DiagnosticSeverity,
  HakimiDiagnostic,
  HakimiErrorPersona,
  CompileOptions,
  CompileResult,
  CompileTarget,
};
export * from './types/tokens.js';
export * from './types/ast.js';
export * from './types/diagnostics.js';
export * from './types/options.js';
