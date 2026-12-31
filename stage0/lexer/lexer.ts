import {
  KEYWORD_MAP,
  TokenType,
  type SourcePosition,
  type SourceSpan,
  type Token,
} from '../types/tokens.js';
import type { HakimiDiagnostic } from '../types/diagnostics.js';

export interface TokenizeResult {
  tokens: Token[];
  diagnostics: HakimiDiagnostic[];
}

const IDENT_START_RE = /^[\p{ID_Start}_]$/u;
const IDENT_CONTINUE_RE = /^[\p{ID_Continue}\u200C\u200D]$/u;

const STRING_QUOTES: Readonly<Record<string, string>> = {
  '"': '"',
  "'": "'",
  '“': '”',
  '‘': '’',
  '「': '」',
};

const SINGLE_CHAR_TOKENS: Readonly<Record<string, TokenType>> = {
  '*': TokenType.STAR,
  '%': TokenType.PERCENT,
  '(': TokenType.LPAREN,
  '（': TokenType.LPAREN,
  ')': TokenType.RPAREN,
  '）': TokenType.RPAREN,
  '{': TokenType.LBRACE,
  '}': TokenType.RBRACE,
  '[': TokenType.LBRACKET,
  '【': TokenType.LBRACKET,
  ']': TokenType.RBRACKET,
  '】': TokenType.RBRACKET,
  ',': TokenType.COMMA,
  '，': TokenType.COMMA,
  '.': TokenType.DOT,
  ':': TokenType.COLON,
  '：': TokenType.COLON,
  ';': TokenType.SEMICOLON,
  '；': TokenType.SEMICOLON,
  '！': TokenType.BANG,
};

function isAsciiDigit(ch: string): boolean {
  return ch.length === 1 && ch >= '0' && ch <= '9';
}

function isHorizontalWhitespace(ch: string): boolean {
  return (
    ch === ' ' ||
    ch === '\t' ||
    ch === '\v' ||
    ch === '\f' ||
    ch === '\u00A0' ||
    ch === '\u3000' ||
    ch === '\uFEFF'
  );
}

function isIdentStart(ch: string): boolean {
  return IDENT_START_RE.test(ch);
}

function isIdentContinue(ch: string): boolean {
  return IDENT_CONTINUE_RE.test(ch);
}

/**
 * 将哈基米语言 (Hakimi Lang) 源代码切分为 Token 流，并收集词法阶段的诊断信息。
 */
export function tokenize(source: string): TokenizeResult {
  const tokens: Token[] = [];
  const diagnostics: HakimiDiagnostic[] = [];

  const length = source.length;
  let offset = 0;
  let line = 1;
  let column = 1;

  const currentPosition = (): SourcePosition => ({
    line,
    column,
    offset,
  });

  const makeSpan = (start: SourcePosition, end: SourcePosition): SourceSpan => ({
    start,
    end,
  });

  const isAtEnd = (): boolean => offset >= length;

  const peekCodeUnit = (lookahead = 0): string => {
    const idx = offset + lookahead;
    return idx < length ? source[idx] : '';
  };

  const peekChar = (): string => {
    if (offset >= length) return '';
    const cp = source.codePointAt(offset);
    return cp === undefined ? '' : String.fromCodePoint(cp);
  };

  const advanceChar = (): string => {
    if (offset >= length) return '';
    const cp = source.codePointAt(offset)!;
    const ch = String.fromCodePoint(cp);
    offset += ch.length;
    column += 1;
    return ch;
  };

  const consumeNewline = (): string => {
    if (source[offset] === '\r') {
      offset += 1;
      if (offset < length && source[offset] === '\n') {
        offset += 1;
        line += 1;
        column = 1;
        return '\r\n';
      }
      line += 1;
      column = 1;
      return '\r';
    }
    offset += 1;
    line += 1;
    column = 1;
    return '\n';
  };

  const pushToken = (
    type: TokenType,
    value: string,
    start: SourcePosition,
    end: SourcePosition = currentPosition(),
  ): void => {
    tokens.push({
      type,
      value,
      span: makeSpan(start, end),
    });
  };

  const skipLineComment = (): void => {
    while (!isAtEnd()) {
      const ch = source[offset];
      if (ch === '\n' || ch === '\r') {
        break;
      }
      advanceChar();
    }
  };

  const skipBlockComment = (start: SourcePosition): void => {
    // 已经确认当前位置是 "/*"，先消耗掉这两个字符
    advanceChar(); // '/'
    advanceChar(); // '*'

    while (!isAtEnd()) {
      const ch = source[offset];
      if (ch === '*' && peekCodeUnit(1) === '/') {
        advanceChar(); // '*'
        advanceChar(); // '/'
        return;
      }
      if (ch === '\n' || ch === '\r') {
        consumeNewline();
      } else {
        advanceChar();
      }
    }

    diagnostics.push({
      severity: 'error',
      persona: '猫德学院',
      code: 'LEX_UNTERMINATED_COMMENT',
      message: '多行注释 /* 开了个头就跑去偷吃小鱼干了，根本没用 */ 闭合喵！',
      span: makeSpan(start, currentPosition()),
      hint: '请在块注释结尾补上 */，别让哈基米一路注释到文件尽头。',
    });
  };

  const readString = (openQuote: string, closeQuote: string): void => {
    const start = currentPosition();
    advanceChar(); // 消耗起始引号

    let value = '';

    while (!isAtEnd()) {
      const ch = peekChar();

      if (ch === closeQuote) {
        advanceChar();
        pushToken(TokenType.STRING, value, start);
        return;
      }

      if (ch === '\n' || ch === '\r') {
        diagnostics.push({
          severity: 'error',
          persona: '猫德学院',
          code: 'LEX_UNTERMINATED_STRING',
          message: `字符串用 ${openQuote} 开了口，结果这一行都走完了还没见到闭合引号 ${closeQuote}，哈基米急得团团转！`,
          span: makeSpan(start, currentPosition()),
          hint: `请在同一行末尾补上 ${closeQuote}，如需换行请使用转义符 \\n。`,
        });
        return;
      }

      if (ch === '\\') {
        advanceChar(); // 消耗 '\'
        if (isAtEnd() || source[offset] === '\n' || source[offset] === '\r') {
          diagnostics.push({
            severity: 'error',
            persona: '猫德学院',
            code: 'LEX_UNTERMINATED_STRING',
            message: `字符串在转义符 \\ 后面突然断片了，没等到闭合引号 ${closeQuote} 喵！`,
            span: makeSpan(start, currentPosition()),
            hint: `请检查转义符 \\ 并补齐闭合引号 ${closeQuote}。`,
          });
          return;
        }

        const esc = advanceChar();
        switch (esc) {
          case 'n':
            value += '\n';
            break;
          case 't':
            value += '\t';
            break;
          case 'r':
            value += '\r';
            break;
          case '\\':
            value += '\\';
            break;
          case '"':
            value += '"';
            break;
          case "'":
            value += "'";
            break;
          case '0':
            value += '\0';
            break;
          case 'u': {
            const hex = source.slice(offset, offset + 4);
            if (/^[0-9a-fA-F]{4}$/.test(hex)) {
              for (let k = 0; k < 4; k++) advanceChar();
              value += String.fromCharCode(parseInt(hex, 16));
            } else {
              value += '\\u';
            }
            break;
          }
          case 'x': {
            const hex = source.slice(offset, offset + 2);
            if (/^[0-9a-fA-F]{2}$/.test(hex)) {
              for (let k = 0; k < 2; k++) advanceChar();
              value += String.fromCharCode(parseInt(hex, 16));
            } else {
              value += '\\x';
            }
            break;
          }
          default:
            if (esc === closeQuote) {
              value += closeQuote;
            } else {
              value += '\\' + esc;
            }
            break;
        }
        continue;
      }

      value += advanceChar();
    }

    diagnostics.push({
      severity: 'error',
      persona: '猫德学院',
      code: 'LEX_UNTERMINATED_STRING',
      message: `文件都读到碗底了，以 ${openQuote} 开头的字符串还没用 ${closeQuote} 闭合喵！`,
      span: makeSpan(start, currentPosition()),
      hint: `请为这个字符串补上对应的闭合引号 ${closeQuote}。`,
    });
  };

  const readNumber = (): void => {
    const start = currentPosition();

    while (!isAtEnd() && isAsciiDigit(source[offset])) {
      advanceChar();
    }

    if (source[offset] === '.' && isAsciiDigit(peekCodeUnit(1))) {
      advanceChar(); // 消耗 '.'
      while (!isAtEnd() && isAsciiDigit(source[offset])) {
        advanceChar();
      }
    }

    const end = currentPosition();
    const raw = source.slice(start.offset, end.offset);
    pushToken(TokenType.NUMBER, raw, start, end);
  };

  const readIdentifierOrKeyword = (): void => {
    const start = currentPosition();
    advanceChar(); // 首字符已通过 isIdentStart 校验

    while (!isAtEnd() && isIdentContinue(peekChar())) {
      advanceChar();
    }

    const end = currentPosition();
    const lexeme = source.slice(start.offset, end.offset);
    const tokenType = Object.prototype.hasOwnProperty.call(KEYWORD_MAP, lexeme)
      ? KEYWORD_MAP[lexeme]
      : TokenType.IDENTIFIER;

    pushToken(tokenType, lexeme, start, end);
  };

  while (!isAtEnd()) {
    const ch = peekChar();

    // 1. 水平空白字符跳过
    if (isHorizontalWhitespace(ch)) {
      advanceChar();
      continue;
    }

    // 2. 换行符保留为 NEWLINE token
    if (ch === '\n' || ch === '\r') {
      const start = currentPosition();
      const nl = consumeNewline();
      pushToken(TokenType.NEWLINE, nl, start);
      continue;
    }

    // 3. 注释跳过
    if (ch === '#') {
      skipLineComment();
      continue;
    }

    if (ch === '/') {
      const next = peekCodeUnit(1);
      if (next === '/') {
        skipLineComment();
        continue;
      }
      if (next === '*') {
        skipBlockComment(currentPosition());
        continue;
      }
      const start = currentPosition();
      advanceChar();
      pushToken(TokenType.SLASH, '/', start);
      continue;
    }

    // 4. 字符串字面量
    if (Object.prototype.hasOwnProperty.call(STRING_QUOTES, ch)) {
      readString(ch, STRING_QUOTES[ch]);
      continue;
    }

    // 5. 数字字面量
    if (isAsciiDigit(ch)) {
      readNumber();
      continue;
    }

    // 6. 标识符与关键字（最大匹配后再查 KEYWORD_MAP）
    if (isIdentStart(ch)) {
      readIdentifierOrKeyword();
      continue;
    }

    // 7. 可能是双字符的运算符
    if (ch === '+') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.PLUS_ASSIGN, '+=', start);
      } else {
        pushToken(TokenType.PLUS, '+', start);
      }
      continue;
    }

    if (ch === '-') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.MINUS_ASSIGN, '-=', start);
      } else {
        pushToken(TokenType.MINUS, '-', start);
      }
      continue;
    }

    if (ch === '=') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.EQ, '==', start);
      } else if (peekCodeUnit() === '>') {
        advanceChar();
        pushToken(TokenType.ARROW, '=>', start);
      } else {
        pushToken(TokenType.ASSIGN, '=', start);
      }
      continue;
    }

    if (ch === '!') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.NEQ, '!=', start);
      } else {
        pushToken(TokenType.BANG, '!', start);
      }
      continue;
    }

    if (ch === '<') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.LTE, '<=', start);
      } else {
        pushToken(TokenType.LT, '<', start);
      }
      continue;
    }

    if (ch === '>') {
      const start = currentPosition();
      advanceChar();
      if (peekCodeUnit() === '=') {
        advanceChar();
        pushToken(TokenType.GTE, '>=', start);
      } else {
        pushToken(TokenType.GT, '>', start);
      }
      continue;
    }

    // 8. 单字符运算符与分隔符（含中文全角标点宽容映射）
    if (Object.prototype.hasOwnProperty.call(SINGLE_CHAR_TOKENS, ch)) {
      const start = currentPosition();
      advanceChar();
      pushToken(SINGLE_CHAR_TOKENS[ch], ch, start);
      continue;
    }

    // 9. 非法字符：记录猫德学院诊断并继续前进
    const start = currentPosition();
    const badChar = advanceChar();
    diagnostics.push({
      severity: 'error',
      persona: '猫德学院',
      code: 'LEX_UNEXPECTED_CHAR',
      message: `猫德学院巡逻抓包：这里混进了不认识的神秘字符「${badChar}」，哈基米嗅了半天也没闻出猫粮味儿！`,
      span: makeSpan(start, currentPosition()),
      hint: '请删掉或替换这个非法符号；如果它是普通文本，请用引号（"..." / 「...」）包起来喵~',
    });
  }

  // 末尾生成 EOF token
  const eofPos = currentPosition();
  pushToken(TokenType.EOF, '', eofPos, eofPos);

  return { tokens, diagnostics };
}
