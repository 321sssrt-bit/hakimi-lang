export interface SourcePosition {
  line: number;   // 1-based
  column: number; // 1-based
  offset: number; // 0-based
}

export interface SourceSpan {
  start: SourcePosition;
  end: SourcePosition;
}

export enum TokenType {
  // Literals & Identifiers
  IDENTIFIER = 'IDENTIFIER',
  NUMBER = 'NUMBER',
  STRING = 'STRING',

  // High-frequency core keywords
  KW_HAKIMI = 'KW_HAKIMI',           // 哈基米 (let/var)
  KW_DAFEIYU = 'KW_DAFEIYU',         // 大肥鱼 (function/def)
  KW_MANBO = 'KW_MANBO',             // 曼波 (while/for)
  KW_JIQI = 'KW_JIQI',               // 极其 (== / ===)
  KW_MIAO = 'KW_MIAO',               // 喵 (statement terminator ;)

  // High-frequency expanded keywords
  KW_RETURN = 'KW_RETURN',           // 我去吃饭了 (return)
  KW_IF = 'KW_IF',                   // 如果 (if)
  KW_ELSE = 'KW_ELSE',               // 阿西噶 / 否则 (else)
  KW_IN = 'KW_IN',                   // 在 (for x in list)
  KW_CONTINUE = 'KW_CONTINUE',       // 摸鱼 (continue / pass)
  KW_BREAK = 'KW_BREAK',             // 吃饱了 (break)
  KW_TRUE = 'KW_TRUE',               // 满血 (true)
  KW_FALSE = 'KW_FALSE',             // 幻觉 (false)
  KW_NULL = 'KW_NULL',               // 空碗 / 中间迷失 (null)
  KW_AND = 'KW_AND',                 // 并且 / 又极其 (&&)
  KW_OR = 'KW_OR',                   // 或者 (||)
  KW_GANFAN = 'KW_GANFAN',           // 干饭 (push / +=)
  KW_THIS = 'KW_THIS',               // 本鲸 / 本喵 (this/self)
  KW_NEW = 'KW_NEW',                 // 新建 (new)

  // Low-frequency core & expanded keywords
  KW_IMPORT = 'KW_IMPORT',           // 南北绿豆 (import)
  KW_FROM_IMPORT = 'KW_FROM_IMPORT', // 白嫖 (from X import Y)
  KW_DE = 'KW_DE',                   // 的 (的白嫖连接词)
  KW_AS = 'KW_AS',                   // 叫 (as alias)
  KW_ANTIGRAVITY = 'KW_ANTIGRAVITY', // 反重力 (async / ! / reverse)
  KW_AWAIT = 'KW_AWAIT',             // 压库乃鲁 (await)
  KW_CLASS = 'KW_CLASS',             // 哦鲸鲸 (class)
  KW_EXTENDS = 'KW_EXTENDS',         // 继承 (extends)
  KW_TRY = 'KW_TRY',                 // 嗯用户 (try)
  KW_CATCH = 'KW_CATCH',             // 北美大豆包 (catch)
  KW_FINALLY = 'KW_FINALLY',         // 已深度思考 (finally)
  KW_THROW = 'KW_THROW',             // 哈气 (throw)
  KW_PANIC = 'KW_PANIC',             // 彻底怒了 (fatal throw / panic)
  KW_EXPORT = 'KW_EXPORT',           // 开源菩萨 (export)
  KW_PRIVATE = 'KW_PRIVATE',         // 闭源 (private)
  KW_TODO = 'KW_TODO',               // 画大饼 (todo stub)
  KW_EXIT = 'KW_EXIT',               // 拔网线 (exit)
  KW_SPAWN = 'KW_SPAWN',             // 外包 (spawn async task)
  KW_RESET = 'KW_RESET',             // 换个主题 (clear/reset)

  // OpenAI-meme self-hosting extensions (我们新增的 OpenAI 梗扩展)
  KW_TYPEOF = 'KW_TYPEOF',           // 查成分 (typeof)
  KW_INSTANCEOF = 'KW_INSTANCEOF',   // 套壳 (instanceof)
  KW_SUPER = 'KW_SUPER',             // 超类 (super)

  // Operators
  PLUS = 'PLUS',                     // +
  MINUS = 'MINUS',                   // -
  STAR = 'STAR',                     // *
  SLASH = 'SLASH',                   // /
  PERCENT = 'PERCENT',               // %
  ASSIGN = 'ASSIGN',                 // =
  PLUS_ASSIGN = 'PLUS_ASSIGN',       // +=
  MINUS_ASSIGN = 'MINUS_ASSIGN',     // -=
  EQ = 'EQ',                         // ==
  NEQ = 'NEQ',                       // !=
  LT = 'LT',                         // <
  LTE = 'LTE',                       // <=
  GT = 'GT',                         // >
  GTE = 'GTE',                       // >=
  BANG = 'BANG',                     // !
  ARROW = 'ARROW',                   // =>

  // Delimiters
  LPAREN = 'LPAREN',                 // ( or （
  RPAREN = 'RPAREN',                 // ) or ）
  LBRACE = 'LBRACE',                 // {
  RBRACE = 'RBRACE',                 // }
  LBRACKET = 'LBRACKET',             // [ or 【
  RBRACKET = 'RBRACKET',             // ] or 】
  COMMA = 'COMMA',                   // , or ，
  DOT = 'DOT',                       // .
  COLON = 'COLON',                   // : or ：
  SEMICOLON = 'SEMICOLON',           // ; or ；
  NEWLINE = 'NEWLINE',
  EOF = 'EOF',
}

export interface Token {
  type: TokenType;
  value: string;
  span: SourceSpan;
}

export const KEYWORD_MAP: Record<string, TokenType> = {
  // High-frequency core
  '哈基米': TokenType.KW_HAKIMI,
  '大肥鱼': TokenType.KW_DAFEIYU,
  '曼波': TokenType.KW_MANBO,
  '极其': TokenType.KW_JIQI,
  '喵': TokenType.KW_MIAO,

  // High-frequency expanded
  '我去吃饭了': TokenType.KW_RETURN,
  '如果': TokenType.KW_IF,
  '阿西噶': TokenType.KW_ELSE,
  '否则': TokenType.KW_ELSE,
  '在': TokenType.KW_IN,
  '摸鱼': TokenType.KW_CONTINUE,
  '吃饱了': TokenType.KW_BREAK,
  '满血': TokenType.KW_TRUE,
  '幻觉': TokenType.KW_FALSE,
  '空碗': TokenType.KW_NULL,
  '中间迷失': TokenType.KW_NULL,
  '并且': TokenType.KW_AND,
  '又极其': TokenType.KW_AND,
  '或者': TokenType.KW_OR,
  '干饭': TokenType.KW_GANFAN,
  '本鲸': TokenType.KW_THIS,
  '本喵': TokenType.KW_THIS,
  '新建': TokenType.KW_NEW,

  // Low-frequency core & expanded
  '南北绿豆': TokenType.KW_IMPORT,
  '白嫖': TokenType.KW_FROM_IMPORT,
  '的': TokenType.KW_DE,
  '叫': TokenType.KW_AS,
  '反重力': TokenType.KW_ANTIGRAVITY,
  '压库乃鲁': TokenType.KW_AWAIT,
  '哦鲸鲸': TokenType.KW_CLASS,
  '继承': TokenType.KW_EXTENDS,
  '嗯用户': TokenType.KW_TRY,
  '北美大豆包': TokenType.KW_CATCH,
  '已深度思考': TokenType.KW_FINALLY,
  '哈气': TokenType.KW_THROW,
  '彻底怒了': TokenType.KW_PANIC,
  '开源菩萨': TokenType.KW_EXPORT,
  '闭源': TokenType.KW_PRIVATE,
  '画大饼': TokenType.KW_TODO,
  '拔网线': TokenType.KW_EXIT,
  '外包': TokenType.KW_SPAWN,
  '换个主题': TokenType.KW_RESET,

  // OpenAI-meme self-hosting extensions
  '查成分': TokenType.KW_TYPEOF,
  '套壳': TokenType.KW_INSTANCEOF,
  '超类': TokenType.KW_SUPER,
};
