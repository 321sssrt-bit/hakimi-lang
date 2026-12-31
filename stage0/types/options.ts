export type CompileTarget = 'js' | 'py';

export interface CompileOptions {
  target?: CompileTarget;
  strictCat?: boolean;       // --严格猫德：每句必须写“喵”
  includeRuntime?: boolean;  // 是否内联运行时辅助声明
  moduleMode?: boolean;      // 模块模式：输出标准 ESM import/export
  bareModule?: boolean;      // 闭源底座模式：不注入 __hkm 运行时壳
  runtimeImport?: string;    // 模块模式下运行时模块的相对导入路径
  filename?: string;
}

export interface CompileResult {
  code: string;
  target: CompileTarget;
  diagnostics: import('./diagnostics.js').HakimiDiagnostic[];
  ok: boolean;
}
