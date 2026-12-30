import type { SourceSpan } from './tokens.js';

export type DiagnosticSeverity = 'error' | 'warning' | 'info';

export type HakimiErrorPersona =
  | '猫德学院'       // 语法错误 / 忘了说喵
  | '大肥鱼赛博幻觉' // 未定义变量/属性
  | '炼丹炸炉'       // 除以零 / NaN / 算术异常
  | '吃429了'        // 递归过深 / 死循环 / 鱼灾
  | '克娘拒绝文学'   // 权限/危险操作/安全拦截
  | '服务器繁忙'     // 超时 / 阻塞
  | '圆头耄耋暴走'   // 未捕获致命异常
  | '北美大豆包'     // 卑微滑跪式警告
  | '哈基米抑郁了';  // 内部错误

export interface HakimiDiagnostic {
  severity: DiagnosticSeverity;
  persona: HakimiErrorPersona;
  code: string;
  message: string;
  span?: SourceSpan;
  hint?: string;
}

export class HakimiError extends Error {
  public readonly diagnostic: HakimiDiagnostic;

  constructor(diagnostic: HakimiDiagnostic) {
    super(formatDiagnostic(diagnostic));
    this.name = 'HakimiError';
    this.diagnostic = diagnostic;
  }
}

const PERSONA_EMOJI: Record<HakimiErrorPersona, string> = {
  '猫德学院': '🐱',
  '大肥鱼赛博幻觉': '🐟',
  '炼丹炸炉': '🔥',
  '吃429了': '🚨',
  '克娘拒绝文学': '🎀',
  '服务器繁忙': '🍚',
  '圆头耄耋暴走': '😾',
  '北美大豆包': '🙇',
  '哈基米抑郁了': '😭',
};

export function formatDiagnostic(diag: HakimiDiagnostic, source?: string): string {
  const emoji = PERSONA_EMOJI[diag.persona] ?? '🐱';
  const loc = diag.span
    ? `第 ${diag.span.start.line} 行第 ${diag.span.start.column} 列`
    : '';
  const header = `${emoji} [${diag.persona}${diag.code ? ` ${diag.code}` : ''}]${loc ? ` (${loc})` : ''} ${diag.message}`;

  const lines = [header];
  if (source && diag.span) {
    const srcLines = source.split(/\r?\n/);
    const lineText = srcLines[diag.span.start.line - 1];
    if (lineText !== undefined) {
      lines.push(`   ${diag.span.start.line} | ${lineText}`);
      const pad = ' '.repeat(Math.max(0, String(diag.span.start.line).length + 3 + diag.span.start.column - 1));
      lines.push(`${pad}^`);
    }
  }
  if (diag.hint) {
    lines.push(`   💡 提示：${diag.hint}`);
  }
  return lines.join('\n');
}
