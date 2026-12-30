export type CompileTarget = 'js' | 'py';

export interface CompileOptions {
  target?: CompileTarget;
  strictCat?: boolean;       // --严格猫德：每句必须写“喵”
  includeRuntime?: boolean;  // 是否内联运行时辅助声明
  filename?: string;
}

export interface CompileResult {
  code: string;
  target: CompileTarget;
  diagnostics: import('./diagnostics.js').HakimiDiagnostic[];
  ok: boolean;
}
