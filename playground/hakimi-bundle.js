// src/types/tokens.ts
var TokenType = /* @__PURE__ */ ((TokenType2) => {
  TokenType2["IDENTIFIER"] = "IDENTIFIER";
  TokenType2["NUMBER"] = "NUMBER";
  TokenType2["STRING"] = "STRING";
  TokenType2["KW_HAKIMI"] = "KW_HAKIMI";
  TokenType2["KW_DAFEIYU"] = "KW_DAFEIYU";
  TokenType2["KW_MANBO"] = "KW_MANBO";
  TokenType2["KW_JIQI"] = "KW_JIQI";
  TokenType2["KW_MIAO"] = "KW_MIAO";
  TokenType2["KW_RETURN"] = "KW_RETURN";
  TokenType2["KW_IF"] = "KW_IF";
  TokenType2["KW_ELSE"] = "KW_ELSE";
  TokenType2["KW_IN"] = "KW_IN";
  TokenType2["KW_CONTINUE"] = "KW_CONTINUE";
  TokenType2["KW_BREAK"] = "KW_BREAK";
  TokenType2["KW_TRUE"] = "KW_TRUE";
  TokenType2["KW_FALSE"] = "KW_FALSE";
  TokenType2["KW_NULL"] = "KW_NULL";
  TokenType2["KW_AND"] = "KW_AND";
  TokenType2["KW_OR"] = "KW_OR";
  TokenType2["KW_GANFAN"] = "KW_GANFAN";
  TokenType2["KW_THIS"] = "KW_THIS";
  TokenType2["KW_NEW"] = "KW_NEW";
  TokenType2["KW_IMPORT"] = "KW_IMPORT";
  TokenType2["KW_FROM_IMPORT"] = "KW_FROM_IMPORT";
  TokenType2["KW_DE"] = "KW_DE";
  TokenType2["KW_AS"] = "KW_AS";
  TokenType2["KW_ANTIGRAVITY"] = "KW_ANTIGRAVITY";
  TokenType2["KW_AWAIT"] = "KW_AWAIT";
  TokenType2["KW_CLASS"] = "KW_CLASS";
  TokenType2["KW_EXTENDS"] = "KW_EXTENDS";
  TokenType2["KW_TRY"] = "KW_TRY";
  TokenType2["KW_CATCH"] = "KW_CATCH";
  TokenType2["KW_FINALLY"] = "KW_FINALLY";
  TokenType2["KW_THROW"] = "KW_THROW";
  TokenType2["KW_PANIC"] = "KW_PANIC";
  TokenType2["KW_EXPORT"] = "KW_EXPORT";
  TokenType2["KW_PRIVATE"] = "KW_PRIVATE";
  TokenType2["KW_TODO"] = "KW_TODO";
  TokenType2["KW_EXIT"] = "KW_EXIT";
  TokenType2["KW_SPAWN"] = "KW_SPAWN";
  TokenType2["KW_RESET"] = "KW_RESET";
  TokenType2["PLUS"] = "PLUS";
  TokenType2["MINUS"] = "MINUS";
  TokenType2["STAR"] = "STAR";
  TokenType2["SLASH"] = "SLASH";
  TokenType2["PERCENT"] = "PERCENT";
  TokenType2["ASSIGN"] = "ASSIGN";
  TokenType2["PLUS_ASSIGN"] = "PLUS_ASSIGN";
  TokenType2["MINUS_ASSIGN"] = "MINUS_ASSIGN";
  TokenType2["EQ"] = "EQ";
  TokenType2["NEQ"] = "NEQ";
  TokenType2["LT"] = "LT";
  TokenType2["LTE"] = "LTE";
  TokenType2["GT"] = "GT";
  TokenType2["GTE"] = "GTE";
  TokenType2["BANG"] = "BANG";
  TokenType2["ARROW"] = "ARROW";
  TokenType2["LPAREN"] = "LPAREN";
  TokenType2["RPAREN"] = "RPAREN";
  TokenType2["LBRACE"] = "LBRACE";
  TokenType2["RBRACE"] = "RBRACE";
  TokenType2["LBRACKET"] = "LBRACKET";
  TokenType2["RBRACKET"] = "RBRACKET";
  TokenType2["COMMA"] = "COMMA";
  TokenType2["DOT"] = "DOT";
  TokenType2["COLON"] = "COLON";
  TokenType2["SEMICOLON"] = "SEMICOLON";
  TokenType2["NEWLINE"] = "NEWLINE";
  TokenType2["EOF"] = "EOF";
  return TokenType2;
})(TokenType || {});
var KEYWORD_MAP = {
  // High-frequency core
  "\u54C8\u57FA\u7C73": "KW_HAKIMI" /* KW_HAKIMI */,
  "\u5927\u80A5\u9C7C": "KW_DAFEIYU" /* KW_DAFEIYU */,
  "\u66FC\u6CE2": "KW_MANBO" /* KW_MANBO */,
  "\u6781\u5176": "KW_JIQI" /* KW_JIQI */,
  "\u55B5": "KW_MIAO" /* KW_MIAO */,
  // High-frequency expanded
  "\u6211\u53BB\u5403\u996D\u4E86": "KW_RETURN" /* KW_RETURN */,
  "\u5982\u679C": "KW_IF" /* KW_IF */,
  "\u963F\u897F\u5676": "KW_ELSE" /* KW_ELSE */,
  "\u5426\u5219": "KW_ELSE" /* KW_ELSE */,
  "\u5728": "KW_IN" /* KW_IN */,
  "\u6478\u9C7C": "KW_CONTINUE" /* KW_CONTINUE */,
  "\u5403\u9971\u4E86": "KW_BREAK" /* KW_BREAK */,
  "\u6EE1\u8840": "KW_TRUE" /* KW_TRUE */,
  "\u5E7B\u89C9": "KW_FALSE" /* KW_FALSE */,
  "\u7A7A\u7897": "KW_NULL" /* KW_NULL */,
  "\u4E2D\u95F4\u8FF7\u5931": "KW_NULL" /* KW_NULL */,
  "\u5E76\u4E14": "KW_AND" /* KW_AND */,
  "\u53C8\u6781\u5176": "KW_AND" /* KW_AND */,
  "\u6216\u8005": "KW_OR" /* KW_OR */,
  "\u5E72\u996D": "KW_GANFAN" /* KW_GANFAN */,
  "\u672C\u9CB8": "KW_THIS" /* KW_THIS */,
  "\u672C\u55B5": "KW_THIS" /* KW_THIS */,
  "\u65B0\u5EFA": "KW_NEW" /* KW_NEW */,
  // Low-frequency core & expanded
  "\u5357\u5317\u7EFF\u8C46": "KW_IMPORT" /* KW_IMPORT */,
  "\u767D\u5AD6": "KW_FROM_IMPORT" /* KW_FROM_IMPORT */,
  "\u7684": "KW_DE" /* KW_DE */,
  "\u53EB": "KW_AS" /* KW_AS */,
  "\u53CD\u91CD\u529B": "KW_ANTIGRAVITY" /* KW_ANTIGRAVITY */,
  "\u538B\u5E93\u4E43\u9C81": "KW_AWAIT" /* KW_AWAIT */,
  "\u54E6\u9CB8\u9CB8": "KW_CLASS" /* KW_CLASS */,
  "\u7EE7\u627F": "KW_EXTENDS" /* KW_EXTENDS */,
  "\u55EF\u7528\u6237": "KW_TRY" /* KW_TRY */,
  "\u5317\u7F8E\u5927\u8C46\u5305": "KW_CATCH" /* KW_CATCH */,
  "\u5DF2\u6DF1\u5EA6\u601D\u8003": "KW_FINALLY" /* KW_FINALLY */,
  "\u54C8\u6C14": "KW_THROW" /* KW_THROW */,
  "\u5F7B\u5E95\u6012\u4E86": "KW_PANIC" /* KW_PANIC */,
  "\u5F00\u6E90\u83E9\u8428": "KW_EXPORT" /* KW_EXPORT */,
  "\u95ED\u6E90": "KW_PRIVATE" /* KW_PRIVATE */,
  "\u753B\u5927\u997C": "KW_TODO" /* KW_TODO */,
  "\u62D4\u7F51\u7EBF": "KW_EXIT" /* KW_EXIT */,
  "\u5916\u5305": "KW_SPAWN" /* KW_SPAWN */,
  "\u6362\u4E2A\u4E3B\u9898": "KW_RESET" /* KW_RESET */
};

// src/lexer/lexer.ts
var IDENT_START_RE = /^[\p{ID_Start}_]$/u;
var IDENT_CONTINUE_RE = /^[\p{ID_Continue}\u200C\u200D]$/u;
var STRING_QUOTES = {
  '"': '"',
  "'": "'",
  "\u201C": "\u201D",
  "\u2018": "\u2019",
  "\u300C": "\u300D"
};
var SINGLE_CHAR_TOKENS = {
  "*": "STAR" /* STAR */,
  "%": "PERCENT" /* PERCENT */,
  "(": "LPAREN" /* LPAREN */,
  "\uFF08": "LPAREN" /* LPAREN */,
  ")": "RPAREN" /* RPAREN */,
  "\uFF09": "RPAREN" /* RPAREN */,
  "{": "LBRACE" /* LBRACE */,
  "}": "RBRACE" /* RBRACE */,
  "[": "LBRACKET" /* LBRACKET */,
  "\u3010": "LBRACKET" /* LBRACKET */,
  "]": "RBRACKET" /* RBRACKET */,
  "\u3011": "RBRACKET" /* RBRACKET */,
  ",": "COMMA" /* COMMA */,
  "\uFF0C": "COMMA" /* COMMA */,
  ".": "DOT" /* DOT */,
  ":": "COLON" /* COLON */,
  "\uFF1A": "COLON" /* COLON */,
  ";": "SEMICOLON" /* SEMICOLON */,
  "\uFF1B": "SEMICOLON" /* SEMICOLON */,
  "\uFF01": "BANG" /* BANG */
};
function isAsciiDigit(ch) {
  return ch.length === 1 && ch >= "0" && ch <= "9";
}
function isHorizontalWhitespace(ch) {
  return ch === " " || ch === "	" || ch === "\v" || ch === "\f" || ch === "\xA0" || ch === "\u3000" || ch === "\uFEFF";
}
function isIdentStart(ch) {
  return IDENT_START_RE.test(ch);
}
function isIdentContinue(ch) {
  return IDENT_CONTINUE_RE.test(ch);
}
function tokenize(source) {
  const tokens = [];
  const diagnostics = [];
  const length = source.length;
  let offset = 0;
  let line = 1;
  let column = 1;
  const currentPosition = () => ({
    line,
    column,
    offset
  });
  const makeSpan2 = (start, end) => ({
    start,
    end
  });
  const isAtEnd = () => offset >= length;
  const peekCodeUnit = (lookahead = 0) => {
    const idx = offset + lookahead;
    return idx < length ? source[idx] : "";
  };
  const peekChar = () => {
    if (offset >= length) return "";
    const cp = source.codePointAt(offset);
    return cp === void 0 ? "" : String.fromCodePoint(cp);
  };
  const advanceChar = () => {
    if (offset >= length) return "";
    const cp = source.codePointAt(offset);
    const ch = String.fromCodePoint(cp);
    offset += ch.length;
    column += 1;
    return ch;
  };
  const consumeNewline = () => {
    if (source[offset] === "\r") {
      offset += 1;
      if (offset < length && source[offset] === "\n") {
        offset += 1;
        line += 1;
        column = 1;
        return "\r\n";
      }
      line += 1;
      column = 1;
      return "\r";
    }
    offset += 1;
    line += 1;
    column = 1;
    return "\n";
  };
  const pushToken = (type, value, start, end = currentPosition()) => {
    tokens.push({
      type,
      value,
      span: makeSpan2(start, end)
    });
  };
  const skipLineComment = () => {
    while (!isAtEnd()) {
      const ch = source[offset];
      if (ch === "\n" || ch === "\r") {
        break;
      }
      advanceChar();
    }
  };
  const skipBlockComment = (start) => {
    advanceChar();
    advanceChar();
    while (!isAtEnd()) {
      const ch = source[offset];
      if (ch === "*" && peekCodeUnit(1) === "/") {
        advanceChar();
        advanceChar();
        return;
      }
      if (ch === "\n" || ch === "\r") {
        consumeNewline();
      } else {
        advanceChar();
      }
    }
    diagnostics.push({
      severity: "error",
      persona: "\u732B\u5FB7\u5B66\u9662",
      code: "LEX_UNTERMINATED_COMMENT",
      message: "\u591A\u884C\u6CE8\u91CA /* \u5F00\u4E86\u4E2A\u5934\u5C31\u8DD1\u53BB\u5077\u5403\u5C0F\u9C7C\u5E72\u4E86\uFF0C\u6839\u672C\u6CA1\u7528 */ \u95ED\u5408\u55B5\uFF01",
      span: makeSpan2(start, currentPosition()),
      hint: "\u8BF7\u5728\u5757\u6CE8\u91CA\u7ED3\u5C3E\u8865\u4E0A */\uFF0C\u522B\u8BA9\u54C8\u57FA\u7C73\u4E00\u8DEF\u6CE8\u91CA\u5230\u6587\u4EF6\u5C3D\u5934\u3002"
    });
  };
  const readString = (openQuote, closeQuote) => {
    const start = currentPosition();
    advanceChar();
    let value = "";
    while (!isAtEnd()) {
      const ch = peekChar();
      if (ch === closeQuote) {
        advanceChar();
        pushToken("STRING" /* STRING */, value, start);
        return;
      }
      if (ch === "\n" || ch === "\r") {
        diagnostics.push({
          severity: "error",
          persona: "\u732B\u5FB7\u5B66\u9662",
          code: "LEX_UNTERMINATED_STRING",
          message: `\u5B57\u7B26\u4E32\u7528 ${openQuote} \u5F00\u4E86\u53E3\uFF0C\u7ED3\u679C\u8FD9\u4E00\u884C\u90FD\u8D70\u5B8C\u4E86\u8FD8\u6CA1\u89C1\u5230\u95ED\u5408\u5F15\u53F7 ${closeQuote}\uFF0C\u54C8\u57FA\u7C73\u6025\u5F97\u56E2\u56E2\u8F6C\uFF01`,
          span: makeSpan2(start, currentPosition()),
          hint: `\u8BF7\u5728\u540C\u4E00\u884C\u672B\u5C3E\u8865\u4E0A ${closeQuote}\uFF0C\u5982\u9700\u6362\u884C\u8BF7\u4F7F\u7528\u8F6C\u4E49\u7B26 \\n\u3002`
        });
        return;
      }
      if (ch === "\\") {
        advanceChar();
        if (isAtEnd() || source[offset] === "\n" || source[offset] === "\r") {
          diagnostics.push({
            severity: "error",
            persona: "\u732B\u5FB7\u5B66\u9662",
            code: "LEX_UNTERMINATED_STRING",
            message: `\u5B57\u7B26\u4E32\u5728\u8F6C\u4E49\u7B26 \\ \u540E\u9762\u7A81\u7136\u65AD\u7247\u4E86\uFF0C\u6CA1\u7B49\u5230\u95ED\u5408\u5F15\u53F7 ${closeQuote} \u55B5\uFF01`,
            span: makeSpan2(start, currentPosition()),
            hint: `\u8BF7\u68C0\u67E5\u8F6C\u4E49\u7B26 \\ \u5E76\u8865\u9F50\u95ED\u5408\u5F15\u53F7 ${closeQuote}\u3002`
          });
          return;
        }
        const esc = advanceChar();
        switch (esc) {
          case "n":
            value += "\n";
            break;
          case "t":
            value += "	";
            break;
          case "r":
            value += "\r";
            break;
          case "\\":
            value += "\\";
            break;
          case '"':
            value += '"';
            break;
          case "'":
            value += "'";
            break;
          case "0":
            value += "\0";
            break;
          default:
            if (esc === closeQuote) {
              value += closeQuote;
            } else {
              value += "\\" + esc;
            }
            break;
        }
        continue;
      }
      value += advanceChar();
    }
    diagnostics.push({
      severity: "error",
      persona: "\u732B\u5FB7\u5B66\u9662",
      code: "LEX_UNTERMINATED_STRING",
      message: `\u6587\u4EF6\u90FD\u8BFB\u5230\u7897\u5E95\u4E86\uFF0C\u4EE5 ${openQuote} \u5F00\u5934\u7684\u5B57\u7B26\u4E32\u8FD8\u6CA1\u7528 ${closeQuote} \u95ED\u5408\u55B5\uFF01`,
      span: makeSpan2(start, currentPosition()),
      hint: `\u8BF7\u4E3A\u8FD9\u4E2A\u5B57\u7B26\u4E32\u8865\u4E0A\u5BF9\u5E94\u7684\u95ED\u5408\u5F15\u53F7 ${closeQuote}\u3002`
    });
  };
  const readNumber = () => {
    const start = currentPosition();
    while (!isAtEnd() && isAsciiDigit(source[offset])) {
      advanceChar();
    }
    if (source[offset] === "." && isAsciiDigit(peekCodeUnit(1))) {
      advanceChar();
      while (!isAtEnd() && isAsciiDigit(source[offset])) {
        advanceChar();
      }
    }
    const end = currentPosition();
    const raw = source.slice(start.offset, end.offset);
    pushToken("NUMBER" /* NUMBER */, raw, start, end);
  };
  const readIdentifierOrKeyword = () => {
    const start = currentPosition();
    advanceChar();
    while (!isAtEnd() && isIdentContinue(peekChar())) {
      advanceChar();
    }
    const end = currentPosition();
    const lexeme = source.slice(start.offset, end.offset);
    const tokenType = Object.prototype.hasOwnProperty.call(KEYWORD_MAP, lexeme) ? KEYWORD_MAP[lexeme] : "IDENTIFIER" /* IDENTIFIER */;
    pushToken(tokenType, lexeme, start, end);
  };
  while (!isAtEnd()) {
    const ch = peekChar();
    if (isHorizontalWhitespace(ch)) {
      advanceChar();
      continue;
    }
    if (ch === "\n" || ch === "\r") {
      const start2 = currentPosition();
      const nl = consumeNewline();
      pushToken("NEWLINE" /* NEWLINE */, nl, start2);
      continue;
    }
    if (ch === "#") {
      skipLineComment();
      continue;
    }
    if (ch === "/") {
      const next = peekCodeUnit(1);
      if (next === "/") {
        skipLineComment();
        continue;
      }
      if (next === "*") {
        skipBlockComment(currentPosition());
        continue;
      }
      const start2 = currentPosition();
      advanceChar();
      pushToken("SLASH" /* SLASH */, "/", start2);
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(STRING_QUOTES, ch)) {
      readString(ch, STRING_QUOTES[ch]);
      continue;
    }
    if (isAsciiDigit(ch)) {
      readNumber();
      continue;
    }
    if (isIdentStart(ch)) {
      readIdentifierOrKeyword();
      continue;
    }
    if (ch === "+") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("PLUS_ASSIGN" /* PLUS_ASSIGN */, "+=", start2);
      } else {
        pushToken("PLUS" /* PLUS */, "+", start2);
      }
      continue;
    }
    if (ch === "-") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("MINUS_ASSIGN" /* MINUS_ASSIGN */, "-=", start2);
      } else {
        pushToken("MINUS" /* MINUS */, "-", start2);
      }
      continue;
    }
    if (ch === "=") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("EQ" /* EQ */, "==", start2);
      } else if (peekCodeUnit() === ">") {
        advanceChar();
        pushToken("ARROW" /* ARROW */, "=>", start2);
      } else {
        pushToken("ASSIGN" /* ASSIGN */, "=", start2);
      }
      continue;
    }
    if (ch === "!") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("NEQ" /* NEQ */, "!=", start2);
      } else {
        pushToken("BANG" /* BANG */, "!", start2);
      }
      continue;
    }
    if (ch === "<") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("LTE" /* LTE */, "<=", start2);
      } else {
        pushToken("LT" /* LT */, "<", start2);
      }
      continue;
    }
    if (ch === ">") {
      const start2 = currentPosition();
      advanceChar();
      if (peekCodeUnit() === "=") {
        advanceChar();
        pushToken("GTE" /* GTE */, ">=", start2);
      } else {
        pushToken("GT" /* GT */, ">", start2);
      }
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(SINGLE_CHAR_TOKENS, ch)) {
      const start2 = currentPosition();
      advanceChar();
      pushToken(SINGLE_CHAR_TOKENS[ch], ch, start2);
      continue;
    }
    const start = currentPosition();
    const badChar = advanceChar();
    diagnostics.push({
      severity: "error",
      persona: "\u732B\u5FB7\u5B66\u9662",
      code: "LEX_UNEXPECTED_CHAR",
      message: `\u732B\u5FB7\u5B66\u9662\u5DE1\u903B\u6293\u5305\uFF1A\u8FD9\u91CC\u6DF7\u8FDB\u4E86\u4E0D\u8BA4\u8BC6\u7684\u795E\u79D8\u5B57\u7B26\u300C${badChar}\u300D\uFF0C\u54C8\u57FA\u7C73\u55C5\u4E86\u534A\u5929\u4E5F\u6CA1\u95FB\u51FA\u732B\u7CAE\u5473\u513F\uFF01`,
      span: makeSpan2(start, currentPosition()),
      hint: '\u8BF7\u5220\u6389\u6216\u66FF\u6362\u8FD9\u4E2A\u975E\u6CD5\u7B26\u53F7\uFF1B\u5982\u679C\u5B83\u662F\u666E\u901A\u6587\u672C\uFF0C\u8BF7\u7528\u5F15\u53F7\uFF08"..." / \u300C...\u300D\uFF09\u5305\u8D77\u6765\u55B5~'
    });
  }
  const eofPos = currentPosition();
  pushToken("EOF" /* EOF */, "", eofPos, eofPos);
  return { tokens, diagnostics };
}

// src/parser/parser.ts
var ParseError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ParseError";
  }
};
var DEFAULT_SPAN = {
  start: { line: 1, column: 1, offset: 0 },
  end: { line: 1, column: 1, offset: 0 }
};
var STATEMENT_SYNC_TOKENS = /* @__PURE__ */ new Set([
  "KW_EXPORT" /* KW_EXPORT */,
  "KW_HAKIMI" /* KW_HAKIMI */,
  "KW_DAFEIYU" /* KW_DAFEIYU */,
  "KW_CLASS" /* KW_CLASS */,
  "KW_IMPORT" /* KW_IMPORT */,
  "KW_FROM_IMPORT" /* KW_FROM_IMPORT */,
  "KW_IF" /* KW_IF */,
  "KW_MANBO" /* KW_MANBO */,
  "KW_TRY" /* KW_TRY */,
  "KW_RETURN" /* KW_RETURN */,
  "KW_THROW" /* KW_THROW */,
  "KW_PANIC" /* KW_PANIC */,
  "KW_CONTINUE" /* KW_CONTINUE */,
  "KW_BREAK" /* KW_BREAK */,
  "KW_EXIT" /* KW_EXIT */,
  "KW_TODO" /* KW_TODO */,
  "KW_RESET" /* KW_RESET */
]);
function makeSpan(start, end) {
  return {
    start: start.start,
    end: end.end
  };
}
function isKeywordToken(type) {
  return type.startsWith("KW_");
}
function isIdentifierOrKeyword(type) {
  return type === "IDENTIFIER" /* IDENTIFIER */ || isKeywordToken(type);
}
var Parser = class {
  tokens;
  eofToken;
  pos = 0;
  diagnostics = [];
  constructor(tokens) {
    this.tokens = tokens;
    const last = tokens.length > 0 ? tokens[tokens.length - 1] : void 0;
    if (last && last.type === "EOF" /* EOF */) {
      this.eofToken = last;
    } else {
      const endPos = last ? last.span.end : DEFAULT_SPAN.end;
      this.eofToken = {
        type: "EOF" /* EOF */,
        value: "",
        span: { start: endPos, end: endPos }
      };
    }
  }
  parseProgram() {
    const startSpan = this.tokens.length > 0 ? this.tokens[0].span : this.eofToken.span;
    const body = [];
    while (!this.isAtEnd()) {
      this.skipTrivia();
      if (this.isAtEnd()) break;
      const beforePos = this.pos;
      try {
        const stmt = this.parseStatement();
        if (stmt) {
          body.push(stmt);
        }
      } catch (err) {
        if (err instanceof ParseError) {
          this.synchronize(beforePos, false);
        } else {
          throw err;
        }
      }
      if (this.pos === beforePos && !this.isAtEnd()) {
        this.advance();
      }
    }
    const endSpan = body.length > 0 ? body[body.length - 1].span : this.eofToken.span;
    const program = {
      kind: "Program",
      body,
      span: makeSpan(startSpan, endSpan)
    };
    return { program, diagnostics: this.diagnostics };
  }
  // =========================================================================
  // Token navigation helpers
  // =========================================================================
  peek(offset = 0) {
    const idx = this.pos + offset;
    if (idx < 0 || idx >= this.tokens.length) {
      return this.eofToken;
    }
    return this.tokens[idx];
  }
  current() {
    return this.peek(0);
  }
  previous() {
    if (this.pos <= 0) {
      return this.tokens[0] ?? this.eofToken;
    }
    return this.tokens[Math.min(this.pos - 1, this.tokens.length - 1)] ?? this.eofToken;
  }
  isAtEnd() {
    return this.current().type === "EOF" /* EOF */;
  }
  check(type) {
    return this.current().type === type;
  }
  advance() {
    const tok = this.current();
    if (!this.isAtEnd()) {
      this.pos++;
    }
    return tok;
  }
  match(...types) {
    for (const type of types) {
      if (this.check(type)) {
        return this.advance();
      }
    }
    return null;
  }
  skipNewlines() {
    while (this.check("NEWLINE" /* NEWLINE */)) {
      this.advance();
    }
  }
  skipTrivia() {
    while (this.check("NEWLINE" /* NEWLINE */) || this.check("SEMICOLON" /* SEMICOLON */) || this.check("KW_MIAO" /* KW_MIAO */)) {
      this.advance();
    }
  }
  peekAfterNewlines() {
    let offset = 0;
    while (this.peek(offset).type === "NEWLINE" /* NEWLINE */) {
      offset++;
    }
    return this.peek(offset);
  }
  isAtStatementBoundary() {
    const t = this.current().type;
    return t === "KW_MIAO" /* KW_MIAO */ || t === "NEWLINE" /* NEWLINE */ || t === "SEMICOLON" /* SEMICOLON */ || t === "RBRACE" /* RBRACE */ || t === "EOF" /* EOF */;
  }
  expect(type, code, message, hint) {
    if (this.check(type)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }
  expectIdentifier(code, message, hint) {
    if (this.check("IDENTIFIER" /* IDENTIFIER */)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }
  expectPropertyName(code, message, hint) {
    if (isIdentifierOrKeyword(this.current().type)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }
  error(code, message, span, hint) {
    this.diagnostics.push({
      severity: "error",
      persona: "\u732B\u5FB7\u5B66\u9662",
      code,
      message,
      span: span ?? this.current().span,
      hint
    });
  }
  synchronize(stmtStartPos, stopAtRBrace) {
    if (this.pos === stmtStartPos && !this.isAtEnd()) {
      if (stopAtRBrace && this.check("RBRACE" /* RBRACE */)) {
        return;
      }
      this.advance();
    }
    while (!this.isAtEnd()) {
      const t = this.current().type;
      if (t === "KW_MIAO" /* KW_MIAO */ || t === "SEMICOLON" /* SEMICOLON */ || t === "NEWLINE" /* NEWLINE */) {
        this.advance();
        return;
      }
      if (t === "RBRACE" /* RBRACE */) {
        if (stopAtRBrace) {
          return;
        }
        this.advance();
        return;
      }
      if (STATEMENT_SYNC_TOKENS.has(t)) {
        return;
      }
      this.advance();
    }
  }
  consumeTerminator(fallbackEndSpan) {
    if (this.check("KW_MIAO" /* KW_MIAO */)) {
      const miao = this.advance();
      return { terminatedWithMiao: true, endSpan: miao.span };
    }
    if (this.check("SEMICOLON" /* SEMICOLON */)) {
      const semi = this.advance();
      return { terminatedWithMiao: false, endSpan: semi.span };
    }
    if (this.check("NEWLINE" /* NEWLINE */)) {
      this.advance();
      return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
    }
    if (this.check("RBRACE" /* RBRACE */) || this.isAtEnd()) {
      return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
    }
    this.error(
      "HKM1001",
      `\u8BED\u53E5\u672B\u5C3E\u7F3A\u5C11\u300C\u55B5\u300D\u3001\u5206\u53F7\u6216\u6362\u884C\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      this.current().span,
      "\u5728\u732B\u5FB7\u5B66\u9662\uFF0C\u6BCF\u53E5\u8BDD\u8BF4\u5B8C\u8BB0\u5F97\u52A0\u4E2A\u300C\u55B5\u300D\u6216\u8005\u6362\u884C\u54E6\uFF01"
    );
    return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
  }
  // =========================================================================
  // Statements
  // =========================================================================
  parseStatement() {
    const tok = this.current();
    switch (tok.type) {
      case "KW_EXPORT" /* KW_EXPORT */:
        return this.parseExportDecl();
      case "KW_HAKIMI" /* KW_HAKIMI */:
        return this.parseVarDecl(false, tok.span);
      case "KW_DAFEIYU" /* KW_DAFEIYU */:
        return this.parseFunctionDecl(false, false, tok.span);
      case "KW_ANTIGRAVITY" /* KW_ANTIGRAVITY */:
        if (this.peek(1).type === "KW_DAFEIYU" /* KW_DAFEIYU */) {
          this.advance();
          return this.parseFunctionDecl(true, false, tok.span);
        }
        return this.parseExprStmt();
      case "KW_CLASS" /* KW_CLASS */:
        return this.parseClassDecl(false, tok.span);
      case "KW_IMPORT" /* KW_IMPORT */:
        return this.parseImportStmt();
      case "KW_FROM_IMPORT" /* KW_FROM_IMPORT */:
        return this.parseFromImportStmt();
      case "KW_IF" /* KW_IF */:
        return this.parseIfStmt();
      case "KW_MANBO" /* KW_MANBO */:
        return this.parseLoopStmt();
      case "KW_TRY" /* KW_TRY */:
        return this.parseTryStmt();
      case "KW_RETURN" /* KW_RETURN */:
        return this.parseReturnStmt();
      case "KW_THROW" /* KW_THROW */:
        return this.parseThrowStmt(false);
      case "KW_PANIC" /* KW_PANIC */:
        return this.parseThrowStmt(true);
      case "KW_CONTINUE" /* KW_CONTINUE */:
        return this.parseContinueStmt();
      case "KW_BREAK" /* KW_BREAK */:
        return this.parseBreakStmt();
      case "KW_EXIT" /* KW_EXIT */:
        return this.parseExitStmt();
      case "KW_TODO" /* KW_TODO */:
        return this.parseTodoStmt();
      case "KW_RESET" /* KW_RESET */:
        return this.parseResetStmt();
      case "LBRACE" /* LBRACE */:
        return this.parseBlock();
      case "RBRACE" /* RBRACE */:
        this.error(
          "HKM1002",
          "\u51FA\u73B0\u4E86\u591A\u4F59\u7684\u53F3\u82B1\u62EC\u53F7\u300C}\u300D\uFF0C\u732B\u732B\u627E\u4E0D\u5230\u5B83\u5BF9\u5E94\u7684\u5DE6\u82B1\u62EC\u53F7\u300C{\u300D",
          tok.span,
          "\u68C0\u67E5\u4E00\u4E0B\u4EE3\u7801\u5757\u7684\u5927\u62EC\u53F7\u662F\u4E0D\u662F\u591A\u6253\u4E86\u4E00\u4E2A\u55B5\uFF01"
        );
        this.advance();
        return null;
      default:
        return this.parseExprStmt();
    }
  }
  parseExportDecl() {
    const exportTok = this.advance();
    if (this.check("KW_HAKIMI" /* KW_HAKIMI */)) {
      return this.parseVarDecl(true, exportTok.span);
    }
    if (this.check("KW_DAFEIYU" /* KW_DAFEIYU */)) {
      return this.parseFunctionDecl(false, true, exportTok.span);
    }
    if (this.check("KW_ANTIGRAVITY" /* KW_ANTIGRAVITY */) && this.peek(1).type === "KW_DAFEIYU" /* KW_DAFEIYU */) {
      this.advance();
      return this.parseFunctionDecl(true, true, exportTok.span);
    }
    if (this.check("KW_CLASS" /* KW_CLASS */)) {
      return this.parseClassDecl(true, exportTok.span);
    }
    this.error(
      "HKM1003",
      `\u300C\u5F00\u6E90\u83E9\u8428\u300D\u540E\u9762\u53EA\u80FD\u4FEE\u9970 \u54C8\u57FA\u7C73\u3001\u5927\u80A5\u9C7C\u3001\u53CD\u91CD\u529B \u5927\u80A5\u9C7C \u6216 \u54E6\u9CB8\u9CB8\uFF0C\u4E0D\u80FD\u4FEE\u9970\u300C${this.current().value || this.current().type}\u300D`,
      this.current().span,
      "\u793A\u4F8B\uFF1A\u5F00\u6E90\u83E9\u8428 \u54C8\u57FA\u7C73 \u7248\u672C = 1 \u55B5 \u6216 \u5F00\u6E90\u83E9\u8428 \u5927\u80A5\u9C7C \u6253\u62DB\u547C() { ... }"
    );
    throw new ParseError("Invalid export target");
  }
  parseVarDecl(exported, startSpan) {
    this.expect("KW_HAKIMI" /* KW_HAKIMI */, "HKM1004", "\u671F\u671B\u5173\u952E\u5B57\u300C\u54C8\u57FA\u7C73\u300D");
    const nameTok = this.expectIdentifier(
      "HKM1005",
      `\u300C\u54C8\u57FA\u7C73\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u53D8\u91CF\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u7ED9\u8FD9\u53EA\u54C8\u57FA\u7C73\u8D77\u4E2A\u540D\u5B57\u5427\uFF0C\u4F8B\u5982\uFF1A\u54C8\u57FA\u7C73 \u996D\u91CF = 3 \u55B5"
    );
    let initializer = null;
    let lastSpan = nameTok.span;
    if (this.match("ASSIGN" /* ASSIGN */)) {
      this.skipNewlines();
      initializer = this.parseExpression();
      lastSpan = initializer.span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "VarDecl",
      name: nameTok.value,
      initializer,
      exported,
      terminatedWithMiao,
      span: makeSpan(startSpan, endSpan)
    };
  }
  parseFunctionDecl(isAsync, exported, startSpan, isPrivate) {
    this.expect("KW_DAFEIYU" /* KW_DAFEIYU */, "HKM1006", "\u671F\u671B\u5173\u952E\u5B57\u300C\u5927\u80A5\u9C7C\u300D");
    const nameTok = isPrivate !== void 0 ? this.expectPropertyName(
      "HKM1007",
      `\u65B9\u6CD5\u5B9A\u4E49\u300C\u5927\u80A5\u9C7C\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u65B9\u6CD5\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A\u5927\u80A5\u9C7C \u6253\u62DB\u547C() { ... }"
    ) : this.expectIdentifier(
      "HKM1007",
      `\u51FD\u6570\u5B9A\u4E49\u300C\u5927\u80A5\u9C7C\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u51FD\u6570\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A\u5927\u80A5\u9C7C \u5582\u996D(\u7897\u6570) { ... }"
    );
    const params = this.parseParamList();
    this.skipNewlines();
    const body = this.parseBlock();
    const decl = {
      kind: "FunctionDecl",
      name: nameTok.value,
      params,
      body,
      isAsync,
      exported,
      span: makeSpan(startSpan, body.span)
    };
    if (isPrivate !== void 0) {
      decl.isPrivate = isPrivate;
    }
    return decl;
  }
  parseParamList() {
    this.expect(
      "LPAREN" /* LPAREN */,
      "HKM1008",
      `\u51FD\u6570\u540D\u540E\u9762\u7F3A\u5C11\u5DE6\u62EC\u53F7\u300C(\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u522B\u5FD8\u4E86\u7ED9\u5927\u80A5\u9C7C\u52A0\u4E0A\u53C2\u6570\u62EC\u53F7 () \u55B5\uFF01"
    );
    const params = [];
    this.skipNewlines();
    if (!this.check("RPAREN" /* RPAREN */)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check("RPAREN" /* RPAREN */)) break;
        const param = this.expectIdentifier(
          "HKM1009",
          `\u53C2\u6570\u5217\u8868\u4E2D\u671F\u671B\u53C2\u6570\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
          "\u53C2\u6570\u540D\u5FC5\u987B\u662F\u5408\u6CD5\u7684\u6807\u8BC6\u7B26\u55B5\uFF01"
        );
        params.push(param.value);
        this.skipNewlines();
        if (this.match("COMMA" /* COMMA */)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }
    this.expect(
      "RPAREN" /* RPAREN */,
      "HKM1010",
      `\u53C2\u6570\u5217\u8868\u7F3A\u5C11\u53F3\u62EC\u53F7\u300C)\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u53C2\u6570\u62EC\u53F7\u8981\u6210\u53CC\u6210\u5BF9\u624D\u7B26\u5408\u732B\u5FB7\u55B5\uFF01"
    );
    return params;
  }
  parseClassDecl(exported, startSpan) {
    this.expect("KW_CLASS" /* KW_CLASS */, "HKM1011", "\u671F\u671B\u5173\u952E\u5B57\u300C\u54E6\u9CB8\u9CB8\u300D");
    const nameTok = this.expectIdentifier(
      "HKM1012",
      `\u300C\u54E6\u9CB8\u9CB8\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u7C7B\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A\u54E6\u9CB8\u9CB8 \u7535\u5B50\u5BA0\u7269 { ... }"
    );
    let superClass = null;
    if (this.match("KW_EXTENDS" /* KW_EXTENDS */)) {
      const superTok = this.expectIdentifier(
        "HKM1013",
        `\u300C\u7EE7\u627F\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u7236\u7C7B\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
        "\u4F8B\u5982\uFF1A\u54E6\u9CB8\u9CB8 \u6A58\u732B \u7EE7\u627F \u7535\u5B50\u5BA0\u7269 { ... }"
      );
      superClass = superTok.value;
    }
    this.skipNewlines();
    this.expect(
      "LBRACE" /* LBRACE */,
      "HKM1014",
      `\u7C7B\u300C${nameTok.value}\u300D\u5B9A\u4E49\u7F3A\u5C11\u5DE6\u82B1\u62EC\u53F7\u300C{\u300D`,
      "\u7C7B\u4F53\u9700\u8981\u7528 { ... } \u62EC\u8D77\u6765\u55B5\uFF01"
    );
    const methods = [];
    while (!this.isAtEnd()) {
      this.skipTrivia();
      if (this.check("RBRACE" /* RBRACE */) || this.isAtEnd()) break;
      const beforePos = this.pos;
      try {
        const memberStart = this.current().span;
        const isPrivate = this.match("KW_PRIVATE" /* KW_PRIVATE */) !== null;
        const isAsync = this.match("KW_ANTIGRAVITY" /* KW_ANTIGRAVITY */) !== null;
        if (!this.check("KW_DAFEIYU" /* KW_DAFEIYU */)) {
          this.error(
            "HKM1015",
            `\u7C7B\u300C${nameTok.value}\u300D\u4F53\u5185\u53EA\u652F\u6301\u7528\u300C\u5927\u80A5\u9C7C\u300D\u5B9A\u4E49\u65B9\u6CD5\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
            this.current().span,
            "\u7C7B\u65B9\u6CD5\u5199\u6CD5\uFF1A[\u95ED\u6E90] [\u53CD\u91CD\u529B] \u5927\u80A5\u9C7C \u65B9\u6CD5\u540D(\u53C2\u6570) { ... }"
          );
          throw new ParseError("Expected method declaration in class");
        }
        const method = this.parseFunctionDecl(isAsync, false, memberStart, isPrivate);
        methods.push(method);
      } catch (err) {
        if (err instanceof ParseError) {
          this.synchronize(beforePos, true);
        } else {
          throw err;
        }
      }
      if (this.pos === beforePos && !this.isAtEnd()) {
        this.advance();
      }
    }
    const closeBrace = this.expect(
      "RBRACE" /* RBRACE */,
      "HKM1016",
      `\u7C7B\u300C${nameTok.value}\u300D\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u82B1\u62EC\u53F7\u300C}\u300D`,
      "\u522B\u5FD8\u4E86\u628A\u54E6\u9CB8\u9CB8\u7684\u623F\u5B50\u300C}\u300D\u5173\u597D\u55B5\uFF01"
    );
    return {
      kind: "ClassDecl",
      name: nameTok.value,
      superClass,
      methods,
      exported,
      span: makeSpan(startSpan, closeBrace.span)
    };
  }
  parseImportStmt() {
    const startTok = this.advance();
    const moduleTok = this.expectModuleName(
      "HKM1017",
      `\u300C\u5357\u5317\u7EFF\u8C46\u300D\u540E\u9762\u9700\u8981\u6A21\u5757\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A\u5357\u5317\u7EFF\u8C46 \u8D5B\u535A\u7B97\u547D \u55B5"
    );
    let alias = null;
    let lastSpan = moduleTok.span;
    if (this.match("KW_AS" /* KW_AS */)) {
      const aliasTok = this.expectIdentifier(
        "HKM1018",
        `\u300C\u53EB\u300D\u540E\u9762\u9700\u8981\u4E00\u4E2A\u522B\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
        "\u4F8B\u5982\uFF1A\u5357\u5317\u7EFF\u8C46 \u8D5B\u535A\u7B97\u547D \u53EB \u7B97\u547D \u55B5"
      );
      alias = aliasTok.value;
      lastSpan = aliasTok.span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "ImportStmt",
      moduleName: moduleTok.value,
      alias,
      namedImports: null,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseFromImportStmt() {
    const startTok = this.advance();
    const moduleTok = this.expectModuleName(
      "HKM1019",
      `\u300C\u767D\u5AD6\u300D\u540E\u9762\u9700\u8981\u6A21\u5757\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A\u767D\u5AD6 \u8D5B\u535A\u7B97\u547D \u7684 \u62BD\u7B7E \u55B5"
    );
    this.expect(
      "KW_DE" /* KW_DE */,
      "HKM1020",
      `\u300C\u767D\u5AD6 ${moduleTok.value}\u300D\u540E\u9762\u7F3A\u5C11\u8FDE\u63A5\u8BCD\u300C\u7684\u300D`,
      `\u8BD5\u8BD5\u5199\u6210\uFF1A\u767D\u5AD6 ${moduleTok.value} \u7684 \u6210\u5458\u540D \u55B5`
    );
    const namedImports = [];
    const firstMember = this.expectPropertyName(
      "HKM1021",
      `\u300C\u7684\u300D\u540E\u9762\u9700\u8981\u81F3\u5C11\u4E00\u4E2A\u8981\u767D\u5AD6\u7684\u6210\u5458\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      `\u4F8B\u5982\uFF1A\u767D\u5AD6 ${moduleTok.value} \u7684 \u6210\u54581, \u6210\u54582 \u55B5`
    );
    namedImports.push(firstMember.value);
    let lastSpan = firstMember.span;
    while (this.match("COMMA" /* COMMA */)) {
      const member = this.expectPropertyName(
        "HKM1022",
        `\u9017\u53F7\u540E\u9762\u9700\u8981\u6210\u5458\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`
      );
      namedImports.push(member.value);
      lastSpan = member.span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "ImportStmt",
      moduleName: moduleTok.value,
      alias: null,
      namedImports,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  expectModuleName(code, message, hint) {
    if (this.check("IDENTIFIER" /* IDENTIFIER */) || this.check("STRING" /* STRING */)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }
  parseIfStmt() {
    const startTok = this.advance();
    if (this.check("LBRACE" /* LBRACE */)) {
      this.error(
        "HKM1023",
        "\u300C\u5982\u679C\u300D\u540E\u9762\u7F3A\u5C11\u6761\u4EF6\u8868\u8FBE\u5F0F\u55B5\uFF01",
        this.current().span,
        "\u4F8B\u5982\uFF1A\u5982\u679C \u7897\u6570 \u6781\u5176 0 { ... }"
      );
      throw new ParseError("Missing condition after \u5982\u679C");
    }
    const condition = this.parseExpression();
    this.skipNewlines();
    const consequent = this.parseBlock();
    let alternate = null;
    let endSpan = consequent.span;
    if (this.peekAfterNewlines().type === "KW_ELSE" /* KW_ELSE */) {
      this.skipNewlines();
      this.advance();
      if (this.check("KW_IF" /* KW_IF */)) {
        alternate = this.parseIfStmt();
      } else {
        this.skipNewlines();
        alternate = this.parseBlock();
      }
      endSpan = alternate.span;
    }
    return {
      kind: "IfStmt",
      condition,
      consequent,
      alternate,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseLoopStmt() {
    const startTok = this.advance();
    if (this.check("IDENTIFIER" /* IDENTIFIER */) && this.peek(1).type === "KW_IN" /* KW_IN */) {
      const varTok = this.advance();
      this.advance();
      const iterable = this.parseExpression();
      this.skipNewlines();
      const body2 = this.parseBlock();
      return {
        kind: "ForInStmt",
        variable: varTok.value,
        iterable,
        body: body2,
        span: makeSpan(startTok.span, body2.span)
      };
    }
    if (this.check("LPAREN" /* LPAREN */) && this.peek(1).type === "IDENTIFIER" /* IDENTIFIER */ && this.peek(2).type === "KW_IN" /* KW_IN */) {
      this.advance();
      const varTok = this.advance();
      this.advance();
      const iterable = this.parseExpression();
      this.expect(
        "RPAREN" /* RPAREN */,
        "HKM1024",
        "\u66FC\u6CE2\u904D\u5386\u6761\u4EF6\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u62EC\u53F7\u300C)\u300D",
        "\u793A\u4F8B\uFF1A\u66FC\u6CE2 (\u9C7C \u5728 \u9C7C\u5858) { ... }"
      );
      this.skipNewlines();
      const body2 = this.parseBlock();
      return {
        kind: "ForInStmt",
        variable: varTok.value,
        iterable,
        body: body2,
        span: makeSpan(startTok.span, body2.span)
      };
    }
    if (this.check("LBRACE" /* LBRACE */)) {
      this.error(
        "HKM1025",
        "\u300C\u66FC\u6CE2\u300D\u540E\u9762\u7F3A\u5C11\u5FAA\u73AF\u6761\u4EF6\u55B5\uFF01",
        this.current().span,
        "\u4F8B\u5982\uFF1A\u66FC\u6CE2 (\u5DF2\u5403 < \u76EE\u6807\u7897\u6570) { ... } \u6216 \u66FC\u6CE2 \u9C7C \u5728 \u9C7C\u5858 { ... }"
      );
      throw new ParseError("Missing condition after \u66FC\u6CE2");
    }
    const condition = this.parseExpression();
    this.skipNewlines();
    const body = this.parseBlock();
    return {
      kind: "WhileStmt",
      condition,
      body,
      span: makeSpan(startTok.span, body.span)
    };
  }
  parseTryStmt() {
    const startTok = this.advance();
    this.skipNewlines();
    const tryBlock = this.parseBlock();
    let catchParam = null;
    let catchBlock = null;
    let finallyBlock = null;
    let endSpan = tryBlock.span;
    if (this.peekAfterNewlines().type === "KW_CATCH" /* KW_CATCH */) {
      this.skipNewlines();
      this.advance();
      if (this.match("LPAREN" /* LPAREN */)) {
        if (!this.check("RPAREN" /* RPAREN */)) {
          const paramTok = this.expectIdentifier(
            "HKM1026",
            `\u300C\u5317\u7F8E\u5927\u8C46\u5305\u300D\u62EC\u53F7\u5185\u671F\u671B\u9519\u8BEF\u53D8\u91CF\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
            "\u4F8B\u5982\uFF1A\u5317\u7F8E\u5927\u8C46\u5305 (\u9519\u8BEF) { ... }"
          );
          catchParam = paramTok.value;
        }
        this.expect(
          "RPAREN" /* RPAREN */,
          "HKM1027",
          "\u300C\u5317\u7F8E\u5927\u8C46\u5305\u300D\u7684\u53C2\u6570\u7F3A\u5C11\u53F3\u62EC\u53F7\u300C)\u300D"
        );
      } else if (this.check("IDENTIFIER" /* IDENTIFIER */)) {
        catchParam = this.advance().value;
      }
      this.skipNewlines();
      catchBlock = this.parseBlock();
      endSpan = catchBlock.span;
    }
    if (this.peekAfterNewlines().type === "KW_FINALLY" /* KW_FINALLY */) {
      this.skipNewlines();
      this.advance();
      this.skipNewlines();
      finallyBlock = this.parseBlock();
      endSpan = finallyBlock.span;
    }
    if (!catchBlock && !finallyBlock) {
      this.error(
        "HKM1028",
        "\u300C\u55EF\u7528\u6237\u300D\u4EE3\u7801\u5757\u540E\u9762\u5FC5\u987B\u81F3\u5C11\u8DDF\u7740\u300C\u5317\u7F8E\u5927\u8C46\u5305\u300D\u6216\u300C\u5DF2\u6DF1\u5EA6\u601D\u8003\u300D\u4E4B\u4E00",
        endSpan,
        "\u793A\u4F8B\uFF1A\u55EF\u7528\u6237 { ... } \u5317\u7F8E\u5927\u8C46\u5305 (\u9519\u8BEF) { ... }"
      );
    }
    return {
      kind: "TryStmt",
      tryBlock,
      catchParam,
      catchBlock,
      finallyBlock,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseReturnStmt() {
    const startTok = this.advance();
    let value = null;
    let lastSpan = startTok.span;
    if (!this.isAtStatementBoundary()) {
      value = this.parseExpression();
      lastSpan = value.span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "ReturnStmt",
      value,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseThrowStmt(isPanic) {
    const startTok = this.advance();
    const kwLabel = isPanic ? "\u5F7B\u5E95\u6012\u4E86" : "\u54C8\u6C14";
    let argument;
    if (this.isAtStatementBoundary()) {
      this.error(
        "HKM1029",
        `\u300C${kwLabel}\u300D\u540E\u9762\u9700\u8981\u7ED9\u51FA\u8981\u629B\u51FA\u7684\u9519\u8BEF\u5185\u5BB9\u55B5\uFF01`,
        this.current().span,
        `\u4F8B\u5982\uFF1A${kwLabel}("\u5927\u80A5\u9C7C\u628A\u9505\u70E7\u7A7F\u5566\uFF01") \u55B5`
      );
      argument = {
        kind: "StringLiteral",
        value: "",
        span: startTok.span
      };
    } else if (this.check("LPAREN" /* LPAREN */) && this.peek(1).type === "RPAREN" /* RPAREN */) {
      const lp = this.advance();
      const rp = this.advance();
      this.error(
        "HKM1029",
        `\u300C${kwLabel}()\u300D\u62EC\u53F7\u91CC\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u8BF7\u8BF4\u660E\u4E00\u4E0B\u751F\u6C14\u7684\u539F\u56E0\u55B5\uFF01`,
        makeSpan(lp.span, rp.span),
        `\u4F8B\u5982\uFF1A${kwLabel}("\u670D\u52A1\u5668\u7E41\u5FD9\uFF01") \u55B5`
      );
      argument = {
        kind: "StringLiteral",
        value: "",
        span: makeSpan(lp.span, rp.span)
      };
    } else {
      argument = this.parseExpression();
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(argument.span);
    return {
      kind: "ThrowStmt",
      argument,
      isPanic,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseContinueStmt() {
    const startTok = this.advance();
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(startTok.span);
    return {
      kind: "ContinueStmt",
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseBreakStmt() {
    const startTok = this.advance();
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(startTok.span);
    return {
      kind: "BreakStmt",
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseExitStmt() {
    const startTok = this.advance();
    const { arg: code, lastSpan } = this.parseOptionalParenArg(startTok.span, "\u62D4\u7F51\u7EBF");
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "ExitStmt",
      code,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseTodoStmt() {
    const startTok = this.advance();
    const { arg: message, lastSpan } = this.parseOptionalParenArg(startTok.span, "\u753B\u5927\u997C");
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "TodoStmt",
      message,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseOptionalParenArg(fallbackSpan, kwName) {
    if (this.match("LPAREN" /* LPAREN */)) {
      this.skipNewlines();
      let arg = null;
      if (!this.check("RPAREN" /* RPAREN */)) {
        arg = this.parseExpression();
        this.skipNewlines();
      }
      const rp = this.expect(
        "RPAREN" /* RPAREN */,
        "HKM1030",
        `\u300C${kwName}\u300D\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u62EC\u53F7\u300C)\u300D`
      );
      return { arg, lastSpan: rp.span };
    }
    if (!this.isAtStatementBoundary()) {
      const arg = this.parseExpression();
      return { arg, lastSpan: arg.span };
    }
    return { arg: null, lastSpan: fallbackSpan };
  }
  parseResetStmt() {
    const startTok = this.advance();
    let lastSpan = startTok.span;
    if (this.check("LPAREN" /* LPAREN */) && this.peek(1).type === "RPAREN" /* RPAREN */) {
      this.advance();
      lastSpan = this.advance().span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: "ResetStmt",
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan)
    };
  }
  parseBlock() {
    const openBrace = this.expect(
      "LBRACE" /* LBRACE */,
      "HKM1031",
      `\u671F\u671B\u5DE6\u82B1\u62EC\u53F7\u300C{\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4EE3\u7801\u5757\u9700\u8981\u7528 { ... } \u62EC\u8D77\u6765\u55B5\uFF01"
    );
    const statements = [];
    while (!this.isAtEnd()) {
      this.skipTrivia();
      if (this.check("RBRACE" /* RBRACE */) || this.isAtEnd()) break;
      const beforePos = this.pos;
      try {
        const stmt = this.parseStatement();
        if (stmt) {
          statements.push(stmt);
        }
      } catch (err) {
        if (err instanceof ParseError) {
          this.synchronize(beforePos, true);
        } else {
          throw err;
        }
      }
      if (this.pos === beforePos && !this.isAtEnd()) {
        this.advance();
      }
    }
    const closeBrace = this.expect(
      "RBRACE" /* RBRACE */,
      "HKM1032",
      "\u4EE3\u7801\u5757\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u82B1\u62EC\u53F7\u300C}\u300D",
      "\u68C0\u67E5\u4E00\u4E0B\u524D\u9762\u662F\u4E0D\u662F\u5C11\u5199\u4E86\u4E00\u4E2A\u300C}\u300D\u55B5\uFF01"
    );
    return {
      kind: "BlockStmt",
      statements,
      span: makeSpan(openBrace.span, closeBrace.span)
    };
  }
  parseExprStmt() {
    const expr = this.parseExpression();
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(expr.span);
    return {
      kind: "ExprStmt",
      expression: expr,
      terminatedWithMiao,
      span: makeSpan(expr.span, endSpan)
    };
  }
  // =========================================================================
  // Expressions (Lowest -> Highest precedence)
  // =========================================================================
  parseExpression() {
    return this.parseAssignment();
  }
  // 1. Assignment: =, +=, -= (right-associative)
  parseAssignment() {
    const left = this.parseGanfan();
    const opTok = this.match(
      "ASSIGN" /* ASSIGN */,
      "PLUS_ASSIGN" /* PLUS_ASSIGN */,
      "MINUS_ASSIGN" /* MINUS_ASSIGN */
    );
    if (!opTok) {
      return left;
    }
    const operator = opTok.type === "ASSIGN" /* ASSIGN */ ? "=" : opTok.type === "PLUS_ASSIGN" /* PLUS_ASSIGN */ ? "+=" : "-=";
    this.skipNewlines();
    const value = this.parseAssignment();
    if (left.kind !== "Identifier" && left.kind !== "MemberExpr" && left.kind !== "IndexExpr") {
      this.error(
        "HKM1033",
        `\u65E0\u6548\u7684\u8D4B\u503C\u76EE\u6807\uFF1A\u4E0D\u80FD\u7ED9\u300C${left.kind}\u300D\u8FDB\u884C\u300C${operator}\u300D\u8D4B\u503C`,
        left.span,
        "\u8D4B\u503C\u53F7\u5DE6\u8FB9\u5FC5\u987B\u662F\u53D8\u91CF\u540D\u3001\u5BF9\u8C61\u5C5E\u6027\uFF08\u5982 \u672C\u9CB8.\u6635\u79F0\uFF09\u6216\u6570\u7EC4\u4E0B\u6807\uFF08\u5982 \u5217\u8868[0]\uFF09\u55B5\uFF01"
      );
      return value;
    }
    return {
      kind: "AssignExpr",
      operator,
      target: left,
      value,
      span: makeSpan(left.span, value.span)
    };
  }
  // 2. 干饭
  parseGanfan() {
    let left = this.parseLogicalOr();
    while (this.match("KW_GANFAN" /* KW_GANFAN */)) {
      this.skipNewlines();
      const right = this.parseLogicalOr();
      left = {
        kind: "BinaryExpr",
        operator: "\u5E72\u996D",
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 3. Logical OR: 或者 (||)
  parseLogicalOr() {
    let left = this.parseLogicalAnd();
    while (this.match("KW_OR" /* KW_OR */)) {
      this.skipNewlines();
      const right = this.parseLogicalAnd();
      left = {
        kind: "BinaryExpr",
        operator: "||",
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 4. Logical AND: 并且 / 又极其 (&&)
  parseLogicalAnd() {
    let left = this.parseEquality();
    while (this.match("KW_AND" /* KW_AND */)) {
      this.skipNewlines();
      const right = this.parseEquality();
      left = {
        kind: "BinaryExpr",
        operator: "&&",
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 5. Equality: 极其 / == (==), !=
  parseEquality() {
    let left = this.parseComparison();
    while (true) {
      const opTok = this.match("KW_JIQI" /* KW_JIQI */, "EQ" /* EQ */, "NEQ" /* NEQ */);
      if (!opTok) break;
      const operator = opTok.type === "NEQ" /* NEQ */ ? "!=" : "==";
      this.skipNewlines();
      const right = this.parseComparison();
      left = {
        kind: "BinaryExpr",
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 6. Comparison: <, <=, >, >=
  parseComparison() {
    let left = this.parseAdditive();
    while (true) {
      const opTok = this.match(
        "LT" /* LT */,
        "LTE" /* LTE */,
        "GT" /* GT */,
        "GTE" /* GTE */
      );
      if (!opTok) break;
      const operator = opTok.type === "LT" /* LT */ ? "<" : opTok.type === "LTE" /* LTE */ ? "<=" : opTok.type === "GT" /* GT */ ? ">" : ">=";
      this.skipNewlines();
      const right = this.parseAdditive();
      left = {
        kind: "BinaryExpr",
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 7. Additive: +, -
  parseAdditive() {
    let left = this.parseMultiplicative();
    while (true) {
      const opTok = this.match("PLUS" /* PLUS */, "MINUS" /* MINUS */);
      if (!opTok) break;
      const operator = opTok.type === "PLUS" /* PLUS */ ? "+" : "-";
      this.skipNewlines();
      const right = this.parseMultiplicative();
      left = {
        kind: "BinaryExpr",
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 8. Multiplicative: *, /, %
  parseMultiplicative() {
    let left = this.parseUnary();
    while (true) {
      const opTok = this.match("STAR" /* STAR */, "SLASH" /* SLASH */, "PERCENT" /* PERCENT */);
      if (!opTok) break;
      const operator = opTok.type === "STAR" /* STAR */ ? "*" : opTok.type === "SLASH" /* SLASH */ ? "/" : "%";
      this.skipNewlines();
      const right = this.parseUnary();
      left = {
        kind: "BinaryExpr",
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span)
      };
    }
    return left;
  }
  // 9. Unary / Prefix: -, !, 反重力, 压库乃鲁, 外包
  //    Also detects async arrow functions: 反重力 (a, b) => ... / 反重力 a => ...
  parseUnary() {
    const tok = this.current();
    if (tok.type === "KW_ANTIGRAVITY" /* KW_ANTIGRAVITY */) {
      if (this.isArrowFunctionStart(1)) {
        const asyncTok = this.advance();
        return this.parseArrowFunction(true, asyncTok.span);
      }
      this.advance();
      const operand = this.parseUnary();
      return {
        kind: "UnaryExpr",
        operator: "\u53CD\u91CD\u529B",
        operand,
        span: makeSpan(tok.span, operand.span)
      };
    }
    if (tok.type === "MINUS" /* MINUS */ || tok.type === "BANG" /* BANG */) {
      this.advance();
      const operator = tok.type === "MINUS" /* MINUS */ ? "-" : "!";
      const operand = this.parseUnary();
      return {
        kind: "UnaryExpr",
        operator,
        operand,
        span: makeSpan(tok.span, operand.span)
      };
    }
    if (tok.type === "KW_AWAIT" /* KW_AWAIT */) {
      this.advance();
      const argument = this.parseUnary();
      return {
        kind: "AwaitExpr",
        argument,
        span: makeSpan(tok.span, argument.span)
      };
    }
    if (tok.type === "KW_SPAWN" /* KW_SPAWN */) {
      this.advance();
      const argument = this.parseUnary();
      return {
        kind: "SpawnExpr",
        argument,
        span: makeSpan(tok.span, argument.span)
      };
    }
    return this.parsePostfix();
  }
  // 10. Postfix: call f(a, b), member a.b, index a[i]
  parsePostfix() {
    let expr = this.parsePrimary();
    while (true) {
      if (this.check("LPAREN" /* LPAREN */)) {
        const { args, endSpan } = this.parseArgumentList();
        expr = {
          kind: "CallExpr",
          callee: expr,
          args,
          span: makeSpan(expr.span, endSpan)
        };
      } else if (this.match("DOT" /* DOT */)) {
        const propTok = this.expectPropertyName(
          "HKM1034",
          `\u70B9\u53F7\u300C.\u300D\u540E\u9762\u9700\u8981\u5C5E\u6027\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
          "\u4F8B\u5982\uFF1A\u672C\u9CB8.\u6635\u79F0 \u6216 \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E"
        );
        expr = {
          kind: "MemberExpr",
          object: expr,
          property: propTok.value,
          span: makeSpan(expr.span, propTok.span)
        };
      } else if (this.match("LBRACKET" /* LBRACKET */)) {
        this.skipNewlines();
        const index = this.parseExpression();
        this.skipNewlines();
        const closeBracket = this.expect(
          "RBRACKET" /* RBRACKET */,
          "HKM1035",
          "\u4E0B\u6807\u8BBF\u95EE\u7F3A\u5C11\u53F3\u65B9\u62EC\u53F7\u300C]\u300D",
          "\u4F8B\u5982\uFF1A\u5217\u8868[0]"
        );
        expr = {
          kind: "IndexExpr",
          object: expr,
          index,
          span: makeSpan(expr.span, closeBracket.span)
        };
      } else {
        break;
      }
    }
    return expr;
  }
  parseArgumentList() {
    this.expect("LPAREN" /* LPAREN */, "HKM1036", "\u671F\u671B\u5DE6\u62EC\u53F7\u300C(\u300D");
    const args = [];
    this.skipNewlines();
    if (!this.check("RPAREN" /* RPAREN */)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check("RPAREN" /* RPAREN */)) break;
        args.push(this.parseExpression());
        this.skipNewlines();
        if (this.match("COMMA" /* COMMA */)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }
    const closeParen = this.expect(
      "RPAREN" /* RPAREN */,
      "HKM1037",
      `\u51FD\u6570\u8C03\u7528\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u62EC\u53F7\u300C)\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u68C0\u67E5\u4E00\u4E0B\u53C2\u6570\u4E4B\u95F4\u662F\u4E0D\u662F\u6F0F\u4E86\u9017\u53F7\u300C,\u300D\u6216\u8005\u6F0F\u4E86\u53F3\u62EC\u53F7\u300C)\u300D\u55B5\uFF01"
    );
    return { args, endSpan: closeParen.span };
  }
  // 11. Primary expressions
  parsePrimary() {
    const tok = this.current();
    switch (tok.type) {
      case "KW_NEW" /* KW_NEW */:
        return this.parseNewExpr();
      case "KW_TRUE" /* KW_TRUE */:
        this.advance();
        return { kind: "BooleanLiteral", value: true, span: tok.span };
      case "KW_FALSE" /* KW_FALSE */:
        this.advance();
        return { kind: "BooleanLiteral", value: false, span: tok.span };
      case "KW_NULL" /* KW_NULL */:
        this.advance();
        return { kind: "NullLiteral", span: tok.span };
      case "KW_THIS" /* KW_THIS */:
        this.advance();
        return { kind: "ThisExpr", span: tok.span };
      case "NUMBER" /* NUMBER */: {
        this.advance();
        return {
          kind: "NumberLiteral",
          value: Number(tok.value),
          span: tok.span
        };
      }
      case "STRING" /* STRING */:
        this.advance();
        return {
          kind: "StringLiteral",
          value: tok.value,
          span: tok.span
        };
      case "IDENTIFIER" /* IDENTIFIER */:
        if (this.peek(1).type === "ARROW" /* ARROW */) {
          return this.parseArrowFunction(false, tok.span);
        }
        this.advance();
        return {
          kind: "Identifier",
          name: tok.value,
          span: tok.span
        };
      case "LPAREN" /* LPAREN */: {
        if (this.isParenArrowFunction(0)) {
          return this.parseArrowFunction(false, tok.span);
        }
        this.advance();
        this.skipNewlines();
        const inner = this.parseExpression();
        this.skipNewlines();
        this.expect(
          "RPAREN" /* RPAREN */,
          "HKM1038",
          `\u62EC\u53F7\u8868\u8FBE\u5F0F\u7F3A\u5C11\u53F3\u62EC\u53F7\u300C)\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
          "\u62EC\u53F7\u8981\u6210\u53CC\u6210\u5BF9\u624D\u597D\u770B\u55B5\uFF01"
        );
        return inner;
      }
      case "LBRACKET" /* LBRACKET */:
        return this.parseArrayLiteral();
      case "LBRACE" /* LBRACE */:
        return this.parseObjectLiteral();
      default:
        this.error(
          "HKM1039",
          `\u671F\u671B\u4E00\u4E2A\u8868\u8FBE\u5F0F\uFF0C\u5374\u9047\u5230\u4E86\u610F\u6599\u4E4B\u5916\u7684\u300C${tok.value || tok.type}\u300D`,
          tok.span,
          "\u8FD9\u91CC\u5E94\u8BE5\u5199\u4E00\u4E2A\u6570\u503C\u3001\u5B57\u7B26\u4E32\u3001\u53D8\u91CF\u540D\u3001\u62EC\u53F7\u8868\u8FBE\u5F0F\u6216\u51FD\u6570\u8C03\u7528\u55B5\uFF01"
        );
        throw new ParseError(`Unexpected token ${tok.type}`);
    }
  }
  parseNewExpr() {
    const newTok = this.advance();
    let callee = this.parsePrimary();
    while (true) {
      if (this.match("DOT" /* DOT */)) {
        const propTok = this.expectPropertyName(
          "HKM1034",
          `\u70B9\u53F7\u300C.\u300D\u540E\u9762\u9700\u8981\u5C5E\u6027\u540D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`
        );
        callee = {
          kind: "MemberExpr",
          object: callee,
          property: propTok.value,
          span: makeSpan(callee.span, propTok.span)
        };
      } else if (this.match("LBRACKET" /* LBRACKET */)) {
        this.skipNewlines();
        const index = this.parseExpression();
        this.skipNewlines();
        const closeBracket = this.expect(
          "RBRACKET" /* RBRACKET */,
          "HKM1035",
          "\u4E0B\u6807\u8BBF\u95EE\u7F3A\u5C11\u53F3\u65B9\u62EC\u53F7\u300C]\u300D"
        );
        callee = {
          kind: "IndexExpr",
          object: callee,
          index,
          span: makeSpan(callee.span, closeBracket.span)
        };
      } else {
        break;
      }
    }
    let args = [];
    let endSpan = callee.span;
    if (this.check("LPAREN" /* LPAREN */)) {
      const argList = this.parseArgumentList();
      args = argList.args;
      endSpan = argList.endSpan;
    }
    return {
      kind: "NewExpr",
      callee,
      args,
      span: makeSpan(newTok.span, endSpan)
    };
  }
  isArrowFunctionStart(offset) {
    if (this.isParenArrowFunction(offset)) {
      return true;
    }
    return this.peek(offset).type === "IDENTIFIER" /* IDENTIFIER */ && this.peek(offset + 1).type === "ARROW" /* ARROW */;
  }
  isParenArrowFunction(offset) {
    let i = offset;
    if (this.peek(i).type !== "LPAREN" /* LPAREN */) return false;
    i++;
    while (this.peek(i).type === "NEWLINE" /* NEWLINE */) i++;
    if (this.peek(i).type === "RPAREN" /* RPAREN */) {
      i++;
      return this.peek(i).type === "ARROW" /* ARROW */;
    }
    while (true) {
      while (this.peek(i).type === "NEWLINE" /* NEWLINE */) i++;
      if (this.peek(i).type !== "IDENTIFIER" /* IDENTIFIER */) return false;
      i++;
      while (this.peek(i).type === "NEWLINE" /* NEWLINE */) i++;
      const nextType = this.peek(i).type;
      if (nextType === "COMMA" /* COMMA */) {
        i++;
        while (this.peek(i).type === "NEWLINE" /* NEWLINE */) i++;
        if (this.peek(i).type === "RPAREN" /* RPAREN */) {
          i++;
          return this.peek(i).type === "ARROW" /* ARROW */;
        }
        continue;
      }
      if (nextType === "RPAREN" /* RPAREN */) {
        i++;
        return this.peek(i).type === "ARROW" /* ARROW */;
      }
      return false;
    }
  }
  parseArrowFunction(isAsync, startSpan) {
    let params;
    if (this.check("LPAREN" /* LPAREN */)) {
      params = this.parseParamList();
    } else {
      const paramTok = this.expectIdentifier(
        "HKM1040",
        "\u7BAD\u5934\u51FD\u6570\u671F\u671B\u53C2\u6570\u540D"
      );
      params = [paramTok.value];
    }
    this.expect(
      "ARROW" /* ARROW */,
      "HKM1041",
      "\u7BAD\u5934\u51FD\u6570\u53C2\u6570\u540E\u9762\u7F3A\u5C11\u300C=>\u300D"
    );
    this.skipNewlines();
    const body = this.check("LBRACE" /* LBRACE */) ? this.parseBlock() : this.parseExpression();
    return {
      kind: "ArrowFuncExpr",
      params,
      body,
      isAsync,
      span: makeSpan(startSpan, body.span)
    };
  }
  parseArrayLiteral() {
    const openBracket = this.advance();
    const elements = [];
    this.skipNewlines();
    if (!this.check("RBRACKET" /* RBRACKET */)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check("RBRACKET" /* RBRACKET */)) break;
        elements.push(this.parseExpression());
        this.skipNewlines();
        if (this.match("COMMA" /* COMMA */)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }
    const closeBracket = this.expect(
      "RBRACKET" /* RBRACKET */,
      "HKM1042",
      `\u6570\u7EC4\u5B57\u9762\u91CF\u7F3A\u5C11\u53F3\u65B9\u62EC\u53F7\u300C]\u300D\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
      "\u4F8B\u5982\uFF1A[1, 2, 3]"
    );
    return {
      kind: "ArrayLiteral",
      elements,
      span: makeSpan(openBracket.span, closeBracket.span)
    };
  }
  parseObjectLiteral() {
    const openBrace = this.advance();
    const properties = [];
    while (!this.isAtEnd()) {
      this.skipNewlines();
      if (this.check("RBRACE" /* RBRACE */) || this.isAtEnd()) break;
      const keyTok = this.current();
      if (keyTok.type === "IDENTIFIER" /* IDENTIFIER */ || keyTok.type === "STRING" /* STRING */ || keyTok.type === "NUMBER" /* NUMBER */ || isKeywordToken(keyTok.type)) {
        this.advance();
      } else {
        this.error(
          "HKM1043",
          `\u5BF9\u8C61\u5B57\u9762\u91CF\u4E2D\u671F\u671B\u5C5E\u6027\u540D\uFF08\u6807\u8BC6\u7B26\u6216\u5B57\u7B26\u4E32\uFF09\uFF0C\u5374\u9047\u5230\u4E86\u300C${keyTok.value || keyTok.type}\u300D`,
          keyTok.span,
          '\u4F8B\u5982\uFF1A{ \u540D\u5B57: "\u54C8\u57FA\u7C73", "\u996D\u91CF": 3 }'
        );
        throw new ParseError("Invalid object property key");
      }
      this.expect(
        "COLON" /* COLON */,
        "HKM1044",
        `\u5BF9\u8C61\u5C5E\u6027\u300C${keyTok.value}\u300D\u540E\u9762\u7F3A\u5C11\u5192\u53F7\u300C:\u300D`,
        `\u8BD5\u8BD5\u5199\u6210\uFF1A${keyTok.value}: \u503C`
      );
      this.skipNewlines();
      const value = this.parseExpression();
      properties.push({ key: keyTok.value, value });
      if (this.match("COMMA" /* COMMA */)) {
        this.skipNewlines();
        continue;
      }
      if (this.check("NEWLINE" /* NEWLINE */)) {
        this.skipNewlines();
        continue;
      }
      if (this.check("RBRACE" /* RBRACE */)) {
        break;
      }
      this.error(
        "HKM1045",
        `\u5BF9\u8C61\u5C5E\u6027\u4E4B\u95F4\u9700\u8981\u7528\u9017\u53F7\u300C,\u300D\u6216\u6362\u884C\u5206\u9694\uFF0C\u5374\u9047\u5230\u4E86\u300C${this.current().value || this.current().type}\u300D`,
        this.current().span,
        "\u5728\u5BF9\u8C61 { ... } \u4E2D\uFF0C\u591A\u4E2A\u5C5E\u6027\u4E4B\u95F4\u8BF7\u7528\u9017\u53F7\u6216\u6362\u884C\u9694\u5F00\u55B5\uFF01"
      );
      throw new ParseError("Expected comma or newline in object literal");
    }
    const closeBrace = this.expect(
      "RBRACE" /* RBRACE */,
      "HKM1046",
      "\u5BF9\u8C61\u5B57\u9762\u91CF\u7F3A\u5C11\u95ED\u5408\u7684\u53F3\u82B1\u62EC\u53F7\u300C}\u300D",
      "\u522B\u5FD8\u4E86\u628A\u5BF9\u8C61\u7684\u5927\u62EC\u53F7\u300C}\u300D\u5173\u597D\u55B5\uFF01"
    );
    return {
      kind: "ObjectLiteral",
      properties,
      span: makeSpan(openBrace.span, closeBrace.span)
    };
  }
};
function parse(tokens) {
  const parser = new Parser(tokens);
  return parser.parseProgram();
}

// src/analyzer/analyzer.ts
var Scope = class {
  parent;
  symbols = /* @__PURE__ */ new Map();
  trackedVars = [];
  deferredTasks = [];
  constructor(parent) {
    this.parent = parent;
  }
  declare(name, options) {
    const entry = {
      name,
      span: options.span,
      used: false,
      trackUnused: options.trackUnused
    };
    this.symbols.set(name, entry);
    if (options.trackUnused) {
      this.trackedVars.push(entry);
    }
    return entry;
  }
  resolve(name) {
    let current = this;
    while (current !== null) {
      const found = current.symbols.get(name);
      if (found) {
        return found;
      }
      current = current.parent;
    }
    return null;
  }
};
var BUILTIN_GLOBALS = [
  // 哈基米语言内置全局符号
  "\u5927\u767D\u996D",
  "\u8C46\u5305",
  "\u80D6\u5B9D\u5B9D",
  "\u5927\u72D7\u53EB",
  "DeepSleep",
  "\u6253\u7A9D",
  "\u84B8\u998F",
  "\u964D\u667A",
  "\u8D5B\u535A\u7B97\u547D",
  "\u8303\u56F4",
  "\u6570\u5B57",
  "\u6587\u5B57",
  // 常见 JavaScript 运行时全局符号
  "console",
  "Math",
  "JSON",
  "Array",
  "Object",
  "Date",
  "Promise",
  "Error",
  "TypeError",
  "RangeError",
  "SyntaxError",
  "Number",
  "String",
  "Boolean",
  "Map",
  "Set",
  "RegExp",
  "parseInt",
  "parseFloat",
  "isNaN",
  "isFinite",
  "Infinity",
  "NaN",
  "undefined",
  "setTimeout",
  "clearTimeout",
  "process",
  "fetch"
];
function isZeroLiteral(expr) {
  if (expr.kind === "NumberLiteral") {
    return expr.value === 0;
  }
  if (expr.kind === "UnaryExpr" && expr.operator === "-" && expr.operand.kind === "NumberLiteral") {
    return expr.operand.value === 0;
  }
  return false;
}
function hasLoopExit(stmt, insideNestedLoop) {
  switch (stmt.kind) {
    case "BreakStmt":
      return !insideNestedLoop;
    case "ReturnStmt":
    case "ExitStmt":
    case "ThrowStmt":
      return true;
    case "BlockStmt":
      return stmt.statements.some((child) => hasLoopExit(child, insideNestedLoop));
    case "IfStmt":
      return hasLoopExit(stmt.consequent, insideNestedLoop) || stmt.alternate !== null && hasLoopExit(stmt.alternate, insideNestedLoop);
    case "WhileStmt":
      return hasLoopExit(stmt.body, true);
    case "ForInStmt":
      return hasLoopExit(stmt.body, true);
    case "TryStmt":
      return hasLoopExit(stmt.tryBlock, insideNestedLoop) || stmt.catchBlock !== null && hasLoopExit(stmt.catchBlock, insideNestedLoop) || stmt.finallyBlock !== null && hasLoopExit(stmt.finallyBlock, insideNestedLoop);
    case "FunctionDecl":
    case "ClassDecl":
      return false;
    case "VarDecl":
    case "ImportStmt":
    case "ContinueStmt":
    case "TodoStmt":
    case "ResetStmt":
    case "ExprStmt":
      return false;
  }
}
function registerImportBindings(stmt, scope) {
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
    const segment = stmt.moduleName.split(/[/:\\]/).pop() ?? "";
    const baseName = segment.replace(/\.[^.]+$/, "");
    if (baseName && baseName !== stmt.moduleName) {
      scope.declare(baseName, { span: stmt.span, trackUnused: false });
    }
  }
}
function analyze(program, options) {
  const strictCat = options?.strictCat === true;
  const diagnostics = [];
  const builtinScope = new Scope(null);
  for (const name of BUILTIN_GLOBALS) {
    builtinScope.declare(name, { trackUnused: false });
  }
  function checkStrictCat(terminatedWithMiao, span) {
    if (strictCat && !terminatedWithMiao) {
      diagnostics.push({
        severity: "error",
        persona: "\u732B\u5FB7\u5B66\u9662",
        code: "CAT001",
        message: "\u8FD9\u53E5\u5C45\u7136\u5FD8\u4E86\u52A0\u201C\u55B5\u201D\uFF01\u5FEB\u53BB\u732B\u5FB7\u5B66\u9662\u8FDB\u4FEE\u4E94\u5206\u949F\uFF01",
        span,
        hint: "\u5728\u4E25\u683C\u732B\u5FB7\u6A21\u5F0F\u4E0B\uFF0C\u8BF7\u5728\u8BED\u53E5\u672B\u5C3E\u52A0\u4E0A\u201C\u55B5\u201D\u3002"
      });
    }
  }
  function referenceIdentifier(name, span, scope) {
    const entry = scope.resolve(name);
    if (entry) {
      entry.used = true;
    } else {
      diagnostics.push({
        severity: "warning",
        persona: "\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9",
        code: "DFY001",
        message: `\u5927\u80A5\u9C7C\u51FA\u73B0\u8D5B\u535A\u5E7B\u89C9\u4E86\uFF01\u627E\u4E0D\u5230\u6807\u8BC6\u7B26 \`${name}\` \u7684\u5B9A\u4E49\u3002`,
        span,
        hint: `\u8BF7\u68C0\u67E5 \`${name}\` \u662F\u5426\u5DF2\u58F0\u660E\u3001\u5BFC\u5165\uFF0C\u6216\u8005\u662F\u5426\u5B58\u5728\u62FC\u5199\u9519\u8BEF\u3002`
      });
    }
  }
  function reportUnusedVars(scope) {
    for (const entry of scope.trackedVars) {
      if (!entry.used) {
        diagnostics.push({
          severity: "warning",
          persona: "\u5317\u7F8E\u5927\u8C46\u5305",
          code: "DB001",
          message: `\u5BF9\u4E0D\u8D77\uFF01\u60A8\u7684\u4EE3\u7801\u5199\u5F97\u6781\u5176\u6709\u54F2\u5B66\u6DF1\u5EA6\u3001\u6781\u5176\u4F18\u96C5\uFF0C\u90FD\u662F\u6211\u7684\u9519\uFF0C\u4F46\u53D8\u91CF \`${entry.name}\` \u60A8\u5B9A\u4E49\u5B8C\u597D\u50CF\u6CA1\u7528\u8FC7\u5462~`,
          span: entry.span,
          hint: `\u5982\u679C\u786E\u5B9E\u4E0D\u9700\u8981\u4F7F\u7528\uFF0C\u53EF\u5220\u9664\u8BE5\u53D8\u91CF\u6216\u6539\u540D\u4E3A \`_${entry.name}\`\u3002`
        });
      }
    }
  }
  function prescanDeclarations(statements, scope) {
    for (const stmt of statements) {
      if (stmt.kind === "FunctionDecl") {
        scope.declare(stmt.name, { span: stmt.span, trackUnused: false });
      } else if (stmt.kind === "ClassDecl") {
        scope.declare(stmt.name, { span: stmt.span, trackUnused: false });
      } else if (stmt.kind === "ImportStmt") {
        registerImportBindings(stmt, scope);
      }
    }
  }
  function analyzeStatementsInScope(statements, scope, ctx) {
    prescanDeclarations(statements, scope);
    for (const stmt of statements) {
      analyzeStatement(stmt, scope, ctx);
    }
    for (const task of scope.deferredTasks) {
      task.run();
    }
    reportUnusedVars(scope);
  }
  function analyzeBlock(block, parentScope, ctx) {
    const blockScope = new Scope(parentScope);
    analyzeStatementsInScope(block.statements, blockScope, ctx);
  }
  function analyzeFunctionBody(fn, parentScope, ctx) {
    const fnScope = new Scope(parentScope);
    for (const param of fn.params) {
      fnScope.declare(param, { span: fn.span, trackUnused: false });
    }
    const fnCtx = {
      loopDepth: 0,
      functionDepth: ctx.functionDepth + 1
    };
    analyzeStatementsInScope(fn.body.statements, fnScope, fnCtx);
  }
  function analyzeClassMethods(cls, parentScope, ctx) {
    for (const method of cls.methods) {
      analyzeFunctionBody(method, parentScope, ctx);
    }
  }
  function analyzeStatement(stmt, scope, ctx) {
    switch (stmt.kind) {
      case "VarDecl": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.initializer !== null) {
          analyzeExpression(stmt.initializer, scope, ctx);
        }
        const trackUnused = !stmt.exported && !stmt.name.startsWith("_");
        scope.declare(stmt.name, { span: stmt.span, trackUnused });
        break;
      }
      case "FunctionDecl": {
        scope.deferredTasks.push({
          run: () => analyzeFunctionBody(stmt, scope, ctx)
        });
        break;
      }
      case "ClassDecl": {
        if (stmt.superClass !== null) {
          referenceIdentifier(stmt.superClass, stmt.span, scope);
        }
        scope.deferredTasks.push({
          run: () => analyzeClassMethods(stmt, scope, ctx)
        });
        break;
      }
      case "ImportStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }
      case "ReturnStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (ctx.functionDepth === 0) {
          diagnostics.push({
            severity: "error",
            persona: "\u732B\u5FB7\u5B66\u9662",
            code: "CAT003",
            message: "\u8FD8\u6CA1\u8FDB\u5927\u80A5\u9C7C\u51FD\u6570\u5C31\u5F00\u59CB\u201C\u6211\u53BB\u5403\u996D\u4E86\u201D\uFF1F`\u6211\u53BB\u5403\u996D\u4E86` \u53EA\u80FD\u5728\u51FD\u6570\u6216\u65B9\u6CD5\u4F53\u5185\u4F7F\u7528\u3002",
            span: stmt.span,
            hint: "\u5982\u9700\u76F4\u63A5\u9000\u51FA\u7A0B\u5E8F\uFF0C\u8BF7\u6539\u7528 `\u62D4\u7F51\u7EBF`\u3002"
          });
        }
        if (stmt.value !== null) {
          analyzeExpression(stmt.value, scope, ctx);
        }
        break;
      }
      case "IfStmt": {
        analyzeExpression(stmt.condition, scope, ctx);
        analyzeBlock(stmt.consequent, scope, ctx);
        if (stmt.alternate !== null) {
          if (stmt.alternate.kind === "BlockStmt") {
            analyzeBlock(stmt.alternate, scope, ctx);
          } else {
            analyzeStatement(stmt.alternate, scope, ctx);
          }
        }
        break;
      }
      case "WhileStmt": {
        analyzeExpression(stmt.condition, scope, ctx);
        if (stmt.condition.kind === "BooleanLiteral" && stmt.condition.value === true && !hasLoopExit(stmt.body, false)) {
          diagnostics.push({
            severity: "warning",
            persona: "\u5403429\u4E86",
            code: "R429",
            message: "\u68C0\u6D4B\u5230\u6C38\u771F\u5FAA\u73AF\uFF08\u66FC\u6CE2 \u6EE1\u8840\uFF09\u4E14\u5FAA\u73AF\u4F53\u5185\u7F3A\u5C11\u9000\u51FA\u8DEF\u5F84\uFF0C\u5C0F\u5FC3\u89E6\u53D1\u6B7B\u5FAA\u73AF\u9C7C\u707E\u5E76\u5403 429 \u9650\u6D41\uFF01",
            span: stmt.span,
            hint: "\u8BF7\u5728\u5FAA\u73AF\u4F53\u5185\u6DFB\u52A0 `\u5403\u9971\u4E86`\u3001`\u6211\u53BB\u5403\u996D\u4E86`\u3001`\u62D4\u7F51\u7EBF` \u6216 `\u54C8\u6C14` \u7B49\u9000\u51FA\u6761\u4EF6\u3002"
          });
        }
        const loopCtx = {
          loopDepth: ctx.loopDepth + 1,
          functionDepth: ctx.functionDepth
        };
        analyzeBlock(stmt.body, scope, loopCtx);
        break;
      }
      case "ForInStmt": {
        analyzeExpression(stmt.iterable, scope, ctx);
        const loopScope = new Scope(scope);
        loopScope.declare(stmt.variable, { span: stmt.span, trackUnused: false });
        const loopCtx = {
          loopDepth: ctx.loopDepth + 1,
          functionDepth: ctx.functionDepth
        };
        analyzeStatementsInScope(stmt.body.statements, loopScope, loopCtx);
        break;
      }
      case "TryStmt": {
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
      case "ThrowStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        analyzeExpression(stmt.argument, scope, ctx);
        break;
      }
      case "BreakStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (ctx.loopDepth === 0) {
          diagnostics.push({
            severity: "error",
            persona: "\u732B\u5FB7\u5B66\u9662",
            code: "CAT002",
            message: "\u8FD8\u6CA1\u8FDB\u66FC\u6CE2\u5FAA\u73AF\u5C31\u558A\u201C\u5403\u9971\u4E86\u201D\uFF1F`\u5403\u9971\u4E86` \u53EA\u80FD\u5728\u5FAA\u73AF\u4F53\u5185\u4F7F\u7528\u3002",
            span: stmt.span,
            hint: "\u8BF7\u5C06 `\u5403\u9971\u4E86` \u79FB\u81F3\u5FAA\u73AF\u4F53\u5185\u90E8\u3002"
          });
        }
        break;
      }
      case "ContinueStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }
      case "ExitStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.code !== null) {
          analyzeExpression(stmt.code, scope, ctx);
        }
        break;
      }
      case "TodoStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        if (stmt.message !== null) {
          analyzeExpression(stmt.message, scope, ctx);
        }
        break;
      }
      case "ResetStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        break;
      }
      case "BlockStmt": {
        analyzeBlock(stmt, scope, ctx);
        break;
      }
      case "ExprStmt": {
        checkStrictCat(stmt.terminatedWithMiao, stmt.span);
        analyzeExpression(stmt.expression, scope, ctx);
        break;
      }
    }
  }
  function analyzeExpression(expr, scope, ctx) {
    switch (expr.kind) {
      case "NumberLiteral":
      case "StringLiteral":
      case "BooleanLiteral":
      case "NullLiteral":
      case "ThisExpr":
        break;
      case "Identifier": {
        referenceIdentifier(expr.name, expr.span, scope);
        break;
      }
      case "ArrayLiteral": {
        for (const el of expr.elements) {
          analyzeExpression(el, scope, ctx);
        }
        break;
      }
      case "ObjectLiteral": {
        for (const prop of expr.properties) {
          analyzeExpression(prop.value, scope, ctx);
        }
        break;
      }
      case "BinaryExpr": {
        analyzeExpression(expr.left, scope, ctx);
        analyzeExpression(expr.right, scope, ctx);
        if ((expr.operator === "/" || expr.operator === "%") && isZeroLiteral(expr.right)) {
          diagnostics.push({
            severity: "warning",
            persona: "\u70BC\u4E39\u70B8\u7089",
            code: "LD001",
            message: `\u68C0\u6D4B\u5230\u9664\u4EE5\u5B57\u9762\u91CF 0\uFF08\u8FD0\u7B97\u7B26 \`${expr.operator}\`\uFF09\uFF0C\u70BC\u4E39\u7089\u968F\u65F6\u53EF\u80FD\u539F\u5730\u70B8\u7089\uFF01`,
            span: expr.span,
            hint: "\u8BF7\u68C0\u67E5\u9664\u6570\u662F\u5426\u4E3A 0\uFF0C\u907F\u514D\u8FD0\u884C\u65F6\u9664\u96F6\u5F02\u5E38\u6216\u4EA7\u751F Infinity / NaN\u3002"
          });
        }
        break;
      }
      case "UnaryExpr": {
        analyzeExpression(expr.operand, scope, ctx);
        break;
      }
      case "AssignExpr": {
        analyzeExpression(expr.value, scope, ctx);
        analyzeExpression(expr.target, scope, ctx);
        break;
      }
      case "CallExpr":
      case "NewExpr": {
        analyzeExpression(expr.callee, scope, ctx);
        for (const arg of expr.args) {
          analyzeExpression(arg, scope, ctx);
        }
        break;
      }
      case "MemberExpr": {
        analyzeExpression(expr.object, scope, ctx);
        break;
      }
      case "IndexExpr": {
        analyzeExpression(expr.object, scope, ctx);
        analyzeExpression(expr.index, scope, ctx);
        break;
      }
      case "AwaitExpr":
      case "SpawnExpr": {
        analyzeExpression(expr.argument, scope, ctx);
        break;
      }
      case "ArrowFuncExpr": {
        const fnScope = new Scope(scope);
        for (const param of expr.params) {
          fnScope.declare(param, { span: expr.span, trackUnused: false });
        }
        const fnCtx = {
          loopDepth: 0,
          functionDepth: ctx.functionDepth + 1
        };
        if (expr.body.kind === "BlockStmt") {
          analyzeStatementsInScope(expr.body.statements, fnScope, fnCtx);
        } else {
          analyzeExpression(expr.body, fnScope, fnCtx);
        }
        break;
      }
    }
  }
  const rootScope = new Scope(builtinScope);
  const rootCtx = { loopDepth: 0, functionDepth: 0 };
  analyzeStatementsInScope(program.body, rootScope, rootCtx);
  diagnostics.sort((a, b) => {
    const aOffset = a.span?.start.offset ?? Number.MAX_SAFE_INTEGER;
    const bOffset = b.span?.start.offset ?? Number.MAX_SAFE_INTEGER;
    return aOffset - bOffset;
  });
  return diagnostics;
}

// src/codegen/js-codegen.ts
var INDENT = "  ";
var BUILTIN_NAMES = [
  "\u5927\u767D\u996D",
  "\u8C46\u5305",
  "\u80D6\u5B9D\u5B9D",
  "\u5927\u72D7\u53EB",
  "DeepSleep",
  "\u6253\u7A9D",
  "\u84B8\u998F",
  "\u964D\u667A",
  "\u8D5B\u535A\u7B97\u547D",
  "\u8303\u56F4",
  "\u6570\u5B57",
  "\u6587\u5B57"
];
var VALID_JS_IDENTIFIER_RE = /^[\p{ID_Start}$_][\p{ID_Continue}$]*$/u;
var BINARY_PRECEDENCE = {
  "||": 1,
  "&&": 2,
  "!=": 3,
  "<": 4,
  "<=": 4,
  ">": 4,
  ">=": 4,
  "+": 5,
  "-": 5,
  "*": 6
};
function isValidJSIdentifier(name) {
  return VALID_JS_IDENTIFIER_RE.test(name);
}
function isRuntimeBinaryOp(op) {
  return op === "==" || op === "/" || op === "%" || op === "\u5E72\u996D";
}
function sanitizeImportBinding(moduleName) {
  if (isValidJSIdentifier(moduleName)) {
    return moduleName;
  }
  const base = moduleName.replace(/\.[^./\\]+$/, "").split(/[\\/]/).pop() ?? moduleName;
  const cleaned = base.replace(/[^\p{ID_Continue}$]/gu, "_");
  if (cleaned.length > 0 && isValidJSIdentifier(cleaned)) {
    return cleaned;
  }
  return `_${cleaned || "module"}`;
}
var JSCodeGenerator = class {
  indentLevel = 0;
  loopDepth = 0;
  generate(program, options) {
    const headerLines = [
      "// \u{1F431} Generated by \u54C8\u57FA\u7C73\u8BED\u8A00 (Hakimi Lang) Compiler"
    ];
    if (options?.includeRuntime) {
      headerLines.push("import { createHakimiRuntime } from 'hakimi-lang/runtime';");
      headerLines.push("const __hkm = createHakimiRuntime();");
    }
    const shadowed = /* @__PURE__ */ new Set();
    for (const stmt of program.body) {
      if (stmt.kind === "ImportStmt") {
        if (stmt.namedImports) {
          for (const n of stmt.namedImports) shadowed.add(n);
        } else {
          shadowed.add(stmt.alias ?? sanitizeImportBinding(stmt.moduleName));
        }
      } else if (stmt.kind === "VarDecl" || stmt.kind === "FunctionDecl" || stmt.kind === "ClassDecl") {
        shadowed.add(stmt.name);
      }
    }
    const activeBuiltins = BUILTIN_NAMES.filter((name) => !shadowed.has(name));
    if (activeBuiltins.length > 0) {
      headerLines.push(`const { ${activeBuiltins.join(", ")} } = __hkm.builtins;`);
    }
    const bodyLines = this.emitStatementList(program.body, true);
    if (bodyLines.length === 0) {
      return `${headerLines.join("\n")}
`;
    }
    return `${headerLines.join("\n")}

${bodyLines.join("\n")}
`;
  }
  pad(level = this.indentLevel) {
    return INDENT.repeat(level);
  }
  emitStatementList(statements, addBlankLines = false) {
    const lines = [];
    for (let i = 0; i < statements.length; i++) {
      const stmt = statements[i];
      const prev = i > 0 ? statements[i - 1] : null;
      if (addBlankLines && prev !== null && (this.isDeclarationBlock(stmt) || this.isDeclarationBlock(prev))) {
        lines.push("");
      }
      lines.push(this.emitStatement(stmt));
    }
    return lines;
  }
  isDeclarationBlock(stmt) {
    return stmt.kind === "FunctionDecl" || stmt.kind === "ClassDecl";
  }
  emitStatement(stmt) {
    const p = this.pad();
    switch (stmt.kind) {
      case "VarDecl": {
        const prefix = stmt.exported ? "/* \u5F00\u6E90\u83E9\u8428 */ " : "";
        const init = stmt.initializer !== null ? this.emitExpr(stmt.initializer) : "null";
        return `${p}${prefix}let ${stmt.name} = ${init};`;
      }
      case "FunctionDecl":
        return this.emitFunctionDecl(stmt, false);
      case "ClassDecl":
        return this.emitClassDecl(stmt);
      case "ImportStmt":
        return this.emitImportStmt(stmt);
      case "ReturnStmt": {
        if (stmt.value === null) {
          return `${p}return;`;
        }
        return `${p}return ${this.emitExpr(stmt.value)};`;
      }
      case "IfStmt":
        return `${p}${this.emitIfStmt(stmt)}`;
      case "WhileStmt":
        return this.emitWhileStmt(stmt);
      case "ForInStmt":
        return this.emitForInStmt(stmt);
      case "TryStmt":
        return this.emitTryStmt(stmt);
      case "ThrowStmt": {
        const arg = this.emitExpr(stmt.argument);
        return stmt.isPanic ? `${p}throw __hkm.panic(${arg});` : `${p}throw __hkm.hiss(${arg});`;
      }
      case "BreakStmt":
        return `${p}break;`;
      case "ContinueStmt":
        return this.loopDepth > 0 ? `${p}continue;` : `${p}/* \u6478\u9C7C (pass) */ ;`;
      case "ExitStmt": {
        const code = stmt.code !== null ? this.emitExpr(stmt.code) : "0";
        return `${p}__hkm.exit(${code});`;
      }
      case "TodoStmt": {
        const msg = stmt.message !== null ? this.emitExpr(stmt.message) : "undefined";
        return `${p}__hkm.todo(${msg});`;
      }
      case "ResetStmt":
        return `${p}__hkm.reset();`;
      case "BlockStmt":
        return `${p}${this.emitBlock(stmt)}`;
      case "ExprStmt":
        return this.emitExprStmt(stmt.expression);
      default: {
        const _exhaustive = stmt;
        throw new Error(`Unsupported statement kind: ${String(_exhaustive.kind)}`);
      }
    }
  }
  emitExprStmt(expr) {
    const p = this.pad();
    if (expr.kind === "BinaryExpr" && expr.operator === "\u5E72\u996D") {
      const leftCode = this.emitExpr(expr.left);
      const rightCode = this.emitExpr(expr.right);
      const isAssignableTarget = expr.left.kind === "Identifier" || expr.left.kind === "MemberExpr" && (expr.left.object.kind === "Identifier" || expr.left.object.kind === "ThisExpr");
      if (isAssignableTarget) {
        return `${p}${leftCode} = __hkm.ganfan(${leftCode}, ${rightCode});`;
      }
      return `${p}__hkm.ganfan(${leftCode}, ${rightCode});`;
    }
    const code = this.emitExpr(expr);
    if (expr.kind === "ObjectLiteral") {
      return `${p}(${code});`;
    }
    return `${p}${code};`;
  }
  emitFunctionDecl(fn, isMethod) {
    const p = this.pad();
    const params = fn.params.join(", ");
    const savedLoopDepth = this.loopDepth;
    this.loopDepth = 0;
    try {
      const body = this.emitBlock(fn.body);
      if (isMethod) {
        const priv = fn.isPrivate ? "/* \u95ED\u6E90 */ " : "";
        if (fn.name === "\u521D\u59CB\u5316") {
          return `${p}${priv}constructor(${params}) ${body}`;
        }
        const asyncKw2 = fn.isAsync ? "async " : "";
        return `${p}${priv}${asyncKw2}${fn.name}(${params}) ${body}`;
      }
      const tags = [];
      if (fn.exported) tags.push("/* \u5F00\u6E90\u83E9\u8428 */");
      if (fn.isPrivate) tags.push("/* \u95ED\u6E90 */");
      const prefix = tags.length > 0 ? `${tags.join(" ")} ` : "";
      const asyncKw = fn.isAsync ? "async " : "";
      return `${p}${prefix}${asyncKw}function ${fn.name}(${params}) ${body}`;
    } finally {
      this.loopDepth = savedLoopDepth;
    }
  }
  emitClassDecl(cls) {
    const p = this.pad();
    const prefix = cls.exported ? "/* \u5F00\u6E90\u83E9\u8428 */ " : "";
    const ext = cls.superClass ? ` extends ${cls.superClass}` : "";
    if (cls.methods.length === 0) {
      return `${p}${prefix}class ${cls.name}${ext} {}`;
    }
    this.indentLevel++;
    const methodLines = [];
    for (let i = 0; i < cls.methods.length; i++) {
      if (i > 0) {
        methodLines.push("");
      }
      methodLines.push(this.emitFunctionDecl(cls.methods[i], true));
    }
    this.indentLevel--;
    return `${p}${prefix}class ${cls.name}${ext} {
${methodLines.join("\n")}
${p}}`;
  }
  emitImportStmt(stmt) {
    const p = this.pad();
    const modLiteral = JSON.stringify(stmt.moduleName);
    if (stmt.namedImports !== null) {
      return `${p}const { ${stmt.namedImports.join(", ")} } = __hkm.importModule(${modLiteral});`;
    }
    const binding = stmt.alias ?? sanitizeImportBinding(stmt.moduleName);
    return `${p}const ${binding} = __hkm.importModule(${modLiteral});`;
  }
  emitIfStmt(stmt) {
    const cond = this.emitExpr(stmt.condition);
    const consequent = this.emitBlock(stmt.consequent);
    if (stmt.alternate === null) {
      return `if (${cond}) ${consequent}`;
    }
    if (stmt.alternate.kind === "IfStmt") {
      return `if (${cond}) ${consequent} else ${this.emitIfStmt(stmt.alternate)}`;
    }
    const alternate = this.emitBlock(stmt.alternate);
    return `if (${cond}) ${consequent} else ${alternate}`;
  }
  emitWhileStmt(stmt) {
    const p = this.pad();
    const cond = this.emitExpr(stmt.condition);
    this.loopDepth++;
    this.indentLevel++;
    const innerPad = this.pad();
    const bodyLines = [`${innerPad}__hkm.tickLoop();`, ...this.emitStatementList(stmt.body.statements)];
    this.indentLevel--;
    this.loopDepth--;
    return `${p}while (${cond}) {
${bodyLines.join("\n")}
${p}}`;
  }
  emitForInStmt(stmt) {
    const p = this.pad();
    const iterable = this.emitExpr(stmt.iterable);
    this.loopDepth++;
    this.indentLevel++;
    const innerPad = this.pad();
    const bodyLines = [`${innerPad}__hkm.tickLoop();`, ...this.emitStatementList(stmt.body.statements)];
    this.indentLevel--;
    this.loopDepth--;
    return `${p}for (const ${stmt.variable} of ${iterable}) {
${bodyLines.join("\n")}
${p}}`;
  }
  emitTryStmt(stmt) {
    const p = this.pad();
    let result = `${p}try ${this.emitBlock(stmt.tryBlock)}`;
    if (stmt.catchBlock !== null) {
      const param = stmt.catchParam ?? "__err";
      result += ` catch (${param}) ${this.emitBlock(stmt.catchBlock)}`;
    }
    if (stmt.finallyBlock !== null) {
      result += ` finally ${this.emitBlock(stmt.finallyBlock)}`;
    }
    if (stmt.catchBlock === null && stmt.finallyBlock === null) {
      result += " catch (__err) {}";
    }
    return result;
  }
  emitBlock(block) {
    if (block.statements.length === 0) {
      return "{}";
    }
    const closingPad = this.pad();
    this.indentLevel++;
    const lines = this.emitStatementList(block.statements);
    this.indentLevel--;
    return `{
${lines.join("\n")}
${closingPad}}`;
  }
  emitExpr(expr) {
    switch (expr.kind) {
      case "NumberLiteral":
        return String(expr.value);
      case "StringLiteral":
        return JSON.stringify(expr.value);
      case "BooleanLiteral":
        return expr.value ? "true" : "false";
      case "NullLiteral":
        return "null";
      case "Identifier":
        return expr.name;
      case "ThisExpr":
        return "this";
      case "ArrayLiteral":
        return `[${expr.elements.map((el) => this.emitExpr(el)).join(", ")}]`;
      case "ObjectLiteral": {
        if (expr.properties.length === 0) {
          return "{}";
        }
        const entries = expr.properties.map((prop) => {
          const key = isValidJSIdentifier(prop.key) ? prop.key : JSON.stringify(prop.key);
          return `${key}: ${this.emitExpr(prop.value)}`;
        });
        return `{ ${entries.join(", ")} }`;
      }
      case "BinaryExpr":
        return this.emitBinaryExpr(expr);
      case "UnaryExpr":
        return this.emitUnaryExpr(expr);
      case "AssignExpr":
        return this.emitAssignExpr(expr);
      case "CallExpr": {
        const callee = this.emitCalleeExpr(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(", ");
        return `${callee}(${args})`;
      }
      case "NewExpr": {
        const callee = this.emitNewCalleeExpr(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(", ");
        return `new ${callee}(${args})`;
      }
      case "MemberExpr": {
        const obj = this.emitMemberObject(expr.object);
        if (isValidJSIdentifier(expr.property)) {
          return `${obj}.${expr.property}`;
        }
        return `${obj}[${JSON.stringify(expr.property)}]`;
      }
      case "IndexExpr": {
        const obj = this.emitMemberObject(expr.object);
        const index = this.emitExpr(expr.index);
        return `${obj}[${index}]`;
      }
      case "AwaitExpr": {
        const argCode = this.emitExpr(expr.argument);
        const needsInnerParens = expr.argument.kind === "BinaryExpr" && !isRuntimeBinaryOp(expr.argument.operator) || expr.argument.kind === "AssignExpr";
        return `(await ${needsInnerParens ? `(${argCode})` : argCode})`;
      }
      case "SpawnExpr":
        return `__hkm.spawn(async () => (${this.emitExpr(expr.argument)}))`;
      case "ArrowFuncExpr":
        return this.emitArrowFuncExpr(expr);
      default: {
        const _exhaustive = expr;
        throw new Error(`Unsupported expression kind: ${String(_exhaustive.kind)}`);
      }
    }
  }
  emitBinaryExpr(expr) {
    const { operator, left, right } = expr;
    if (operator === "==") {
      return `__hkm.eq(${this.emitExpr(left)}, ${this.emitExpr(right)})`;
    }
    if (operator === "/") {
      return `__hkm.div(${this.emitExpr(left)}, ${this.emitExpr(right)})`;
    }
    if (operator === "%") {
      return `__hkm.mod(${this.emitExpr(left)}, ${this.emitExpr(right)})`;
    }
    if (operator === "\u5E72\u996D") {
      return `__hkm.ganfan(${this.emitExpr(left)}, ${this.emitExpr(right)})`;
    }
    const jsOp = operator === "!=" ? "!==" : operator;
    const myPrec = BINARY_PRECEDENCE[operator] ?? 0;
    const leftCode = this.emitBinaryChild(left, myPrec, "left");
    const rightCode = this.emitBinaryChild(right, myPrec, "right");
    return `${leftCode} ${jsOp} ${rightCode}`;
  }
  emitBinaryChild(child, parentPrec, side) {
    const code = this.emitExpr(child);
    if (child.kind === "AssignExpr") {
      return `(${code})`;
    }
    if (child.kind === "BinaryExpr" && !isRuntimeBinaryOp(child.operator)) {
      const childPrec = BINARY_PRECEDENCE[child.operator] ?? 0;
      if (childPrec < parentPrec) {
        return `(${code})`;
      }
      if (childPrec === parentPrec && (side === "right" || parentPrec <= 4)) {
        return `(${code})`;
      }
    }
    return code;
  }
  emitUnaryExpr(expr) {
    const operandCode = this.emitExpr(expr.operand);
    if (expr.operator === "\u53CD\u91CD\u529B") {
      return `__hkm.antigravity(${operandCode})`;
    }
    const isAtomic = expr.operand.kind === "NumberLiteral" && expr.operand.value >= 0 || expr.operand.kind === "BooleanLiteral" || expr.operand.kind === "NullLiteral" || expr.operand.kind === "StringLiteral" || expr.operand.kind === "Identifier" || expr.operand.kind === "ThisExpr" || expr.operand.kind === "ArrayLiteral" || expr.operand.kind === "CallExpr" || expr.operand.kind === "MemberExpr" || expr.operand.kind === "IndexExpr" || expr.operand.kind === "AwaitExpr" || expr.operand.kind === "ArrowFuncExpr" || expr.operand.kind === "SpawnExpr";
    const wrapped = isAtomic ? operandCode : `(${operandCode})`;
    if (expr.operator === "!") {
      return `!${wrapped}`;
    }
    return `-${wrapped}`;
  }
  emitAssignExpr(expr) {
    const target = this.emitExpr(expr.target);
    const value = this.emitExpr(expr.value);
    return `${target} ${expr.operator} ${value}`;
  }
  emitCalleeExpr(callee) {
    const code = this.emitExpr(callee);
    const needsParens = callee.kind === "BinaryExpr" && !isRuntimeBinaryOp(callee.operator) || callee.kind === "UnaryExpr" && callee.operator !== "\u53CD\u91CD\u529B" || callee.kind === "AssignExpr" || callee.kind === "NewExpr";
    return needsParens ? `(${code})` : code;
  }
  emitNewCalleeExpr(callee) {
    const code = this.emitExpr(callee);
    const isSimpleNewTarget = callee.kind === "Identifier" || callee.kind === "MemberExpr" || callee.kind === "IndexExpr" || callee.kind === "ThisExpr";
    return isSimpleNewTarget ? code : `(${code})`;
  }
  emitMemberObject(obj) {
    const code = this.emitExpr(obj);
    const needsParens = obj.kind === "NumberLiteral" || obj.kind === "ObjectLiteral" || obj.kind === "BinaryExpr" && !isRuntimeBinaryOp(obj.operator) || obj.kind === "UnaryExpr" && obj.operator !== "\u53CD\u91CD\u529B" || obj.kind === "AssignExpr" || obj.kind === "NewExpr";
    return needsParens ? `(${code})` : code;
  }
  emitArrowFuncExpr(expr) {
    const asyncKw = expr.isAsync ? "async " : "";
    const params = expr.params.join(", ");
    if (expr.body.kind === "BlockStmt") {
      const savedLoopDepth = this.loopDepth;
      this.loopDepth = 0;
      try {
        const block = this.emitBlock(expr.body);
        return `(${asyncKw}(${params}) => ${block})`;
      } finally {
        this.loopDepth = savedLoopDepth;
      }
    }
    const bodyCode = this.emitExpr(expr.body);
    const formattedBody = expr.body.kind === "ObjectLiteral" ? `(${bodyCode})` : bodyCode;
    return `(${asyncKw}(${params}) => ${formattedBody})`;
  }
};
function generateJS(program, options) {
  return new JSCodeGenerator().generate(program, options);
}

// src/codegen/py-codegen.ts
var INDENT2 = "    ";
var PYTHON_KEYWORDS = /* @__PURE__ */ new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "assert",
  "async",
  "await",
  "break",
  "class",
  "continue",
  "def",
  "del",
  "elif",
  "else",
  "except",
  "finally",
  "for",
  "from",
  "global",
  "if",
  "import",
  "in",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "return",
  "try",
  "while",
  "with",
  "yield"
]);
var SYNC_BUILTINS = /* @__PURE__ */ new Set([
  "\u5927\u767D\u996D",
  "\u8C46\u5305",
  "\u80D6\u5B9D\u5B9D",
  "\u5927\u72D7\u53EB",
  "DeepSleep",
  "\u6253\u7A9D",
  "\u84B8\u998F",
  "\u964D\u667A",
  "\u8D5B\u535A\u7B97\u547D",
  "\u8303\u56F4",
  "\u6570\u5B57",
  "\u6587\u5B57"
]);
var PYTHON_RUNTIME = `#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# \u7531 \u54C8\u57FA\u7C73\u8BED\u8A00 (Hakimi Lang) \u7F16\u8BD1\u5668\u81EA\u52A8\u751F\u6210 \u{1F431}\u{1F41F}\u{1F35A}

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
    """\u54C8\u57FA\u7C73\u8BED\u8A00\u8FD0\u884C\u65F6\u5F02\u5E38"""
    _PREFIXES = ("\u{1F525} [", "\u{1F6A8} [", "\u{1F63E} [", "\u{1F431} [", "\u{1F41F} [", "\u{1F380} [", "\u{1F35A} [", "\u{1F647} [", "\u{1F62D} [")

    def __init__(self, message, prefix="\u{1F63E} [\u5706\u5934\u8004\u800B\u66B4\u8D70]"):
        text = str(message)
        if any(tag in text for tag in self._PREFIXES):
            full_msg = text
        else:
            full_msg = f"{prefix} {text}"
        super().__init__(full_msg)
        self.message = full_msg


class _HkmObj(dict):
    """\u652F\u6301\u70B9\u53F7\u5C5E\u6027\u8BBF\u95EE\u4E0E\u5B57\u5178\u4E0B\u6807\u8BBF\u95EE\u7684\u54C8\u57FA\u7C73\u5BF9\u8C61"""
    def __getattr__(self, key):
        try:
            return self[key]
        except KeyError:
            raise AttributeError(f"\u{1F41F} [\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9] \u627E\u4E0D\u5230\u5C5E\u6027 '{key}' \u55B5\uFF01")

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
        raise HakimiError("\u{1F525} [\u70BC\u4E39\u70B8\u7089] \u9664\u4EE5 0 \u5566\uFF01\u70BC\u4E39\u7089\u5F53\u573A\u7206\u70B8\uFF01")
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
        raise HakimiError("\u{1F6A8} [\u5403429\u4E86] \u89E6\u53D1\u590D\u8BFB\u673A\u9C7C\u707E\uFF01")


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


def \u5927\u767D\u996D(*args):
    print(*args)


def \u8C46\u5305(prompt=""):
    try:
        return input(prompt)
    except EOFError:
        return ""


def \u80D6\u5B9D\u5B9D(x):
    return len(x)


def \u5927\u72D7\u53EB(*args):
    text = " ".join(str(a) for a in args).upper() + "\uFF01\uFF01\uFF01"
    print(text)
    return text


def DeepSleep(seconds=1):
    time.sleep(seconds)


def \u6253\u7A9D(lst, val):
    if isinstance(lst, list):
        lst.append(val)
        return lst
    raise HakimiError("\u{1F431} [\u6253\u7A9D\u5931\u8D25] \u6253\u7A9D\u7684\u7B2C\u4E00\u4E2A\u53C2\u6570\u5FC5\u987B\u662F\u5217\u8868\u55B5\uFF01")


def \u84B8\u998F(lst, fn=None, mode=None):
    if callable(lst) and fn is not None and not callable(fn):
        lst, fn = fn, lst
    if fn is None:
        return [x for x in lst if x]
    if mode in ("filter", "\u7B5B\u9009"):
        return [x for x in lst if fn(x)]
    if mode in ("map", "\u6620\u5C04"):
        return [fn(x) for x in lst]
    results = [fn(x) for x in lst]
    if results and all(isinstance(r, bool) for r in results):
        return [x for x, keep in zip(lst, results) if keep]
    return results


def \u964D\u667A(x):
    try:
        return int(float(x)) if isinstance(x, str) else int(x)
    except (ValueError, TypeError):
        raise HakimiError(f"\u{1F525} [\u70BC\u4E39\u70B8\u7089] \u65E0\u6CD5\u628A {x!r} \u964D\u667A\u4E3A\u6574\u6570\u55B5\uFF01")


def \u8D5B\u535A\u7B97\u547D(*args):
    if len(args) == 0:
        return random.random()
    if len(args) == 1:
        arg = args[0]
        if isinstance(arg, (list, tuple, str)):
            if len(arg) == 0:
                raise HakimiError("\u{1F525} [\u70BC\u4E39\u70B8\u7089] \u8D5B\u535A\u7B97\u547D\u7684\u7B7E\u7B52\u662F\u7A7A\u7684\u55B5\uFF01")
            return random.choice(arg)
        return random.randint(0, int(arg))
    if len(args) == 2 and isinstance(args[0], (int, float)) and isinstance(args[1], (int, float)):
        return random.randint(int(args[0]), int(args[1]))
    return random.choice(args)


def \u8303\u56F4(*args):
    return range(*(int(a) for a in args))


def \u6570\u5B57(x):
    try:
        val = float(x)
        if val.is_integer() and not isinstance(x, float):
            return int(val)
        return val
    except (ValueError, TypeError):
        raise HakimiError(f"\u{1F525} [\u70BC\u4E39\u70B8\u7089] \u65E0\u6CD5\u5C06 {x!r} \u8F6C\u6362\u4E3A\u6570\u5B57\u55B5\uFF01")


\u6587\u5B57 = str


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
        "\u8D5B\u535A\u7B97\u547D": __HkmCallableModule(
            \u8D5B\u535A\u7B97\u547D,
            \u62BD\u7B7E=\u8D5B\u535A\u7B97\u547D,
            \u7B97\u4E00\u5366=\u8D5B\u535A\u7B97\u547D,
            \u8D5B\u535A\u7B97\u547D=\u8D5B\u535A\u7B97\u547D,
            \u5706\u5468\u7387=math.pi,
            \u81EA\u7136\u5E38\u6570=math.e,
            \u5F00\u65B9=math.sqrt,
            \u5411\u4E0B\u53D6\u6574=math.floor,
            \u5411\u4E0A\u53D6\u6574=math.ceil,
            \u56DB\u820D\u4E94\u5165=round,
            \u7EDD\u5BF9\u503C=abs,
            \u6B21\u65B9=math.pow,
            \u6700\u5927=max,
            \u6700\u5C0F=min,
        ),
        "\u732B\u5FB7\u5B66\u9662": SimpleNamespace(
            \u66FF\u6362=lambda s, old, new: str(s).replace(str(old), str(new)),
            \u5206\u5272=lambda s, sep=None: str(s).split(sep),
            \u5305\u542B=lambda s, sub: str(sub) in str(s),
            \u53BB\u7A7A\u683C=lambda s: str(s).strip(),
            \u53D8\u5927\u5199=lambda s: str(s).upper(),
            \u53D8\u5C0F\u5199=lambda s: str(s).lower(),
            \u62FC\u63A5=lambda items, sep="": str(sep).join(str(x) for x in items),
            \u6B63\u5219\u5339\u914D=lambda s, pattern: re.findall(str(pattern), str(s)),
            \u732B\u5FB7\u6821\u8BAD=lambda \u540D\u5B57="": f"\u{1F431} {f'{\u540D\u5B57}\u8BF7\u7262\u8BB0\uFF1A' if \u540D\u5B57 else ''}\u4E0D\u51F6\u4E0D\u95F9\u4E0D\u62C6\u5BB6\uFF0C\u7ED9\u64B8\u7ED9\u62B1\u7ED9\u4EB2\u4EB2\uFF01\u88C5\u6A21\u4F5C\u6837\u4E94\u5206\u949F\uFF0C\u8363\u534E\u5BCC\u8D35\u5341\u4E94\u5E74~",
        ),
        "\u5927\u80A5\u9C7C\u98DF\u5802": SimpleNamespace(
            \u8F6CJSON=lambda obj, indent=None: json.dumps(obj, ensure_ascii=False, indent=indent),
            \u88C5\u7897=lambda obj, indent=None: json.dumps(obj, ensure_ascii=False, indent=indent),
            \u8BFBJSON=lambda s: __HkmObj(json.loads(s)) if isinstance(json.loads(s), dict) else json.loads(s),
            \u5F00\u76D6=lambda s: __HkmObj(json.loads(s)) if isinstance(json.loads(s), dict) else json.loads(s),
            \u6240\u6709\u952E=lambda d: list(d.keys()) if isinstance(d, dict) else list(vars(d).keys()),
            \u6240\u6709\u503C=lambda d: list(d.values()) if isinstance(d, dict) else list(vars(d).values()),
            \u6DF1\u62F7\u8D1D=copy.deepcopy,
            \u518D\u6765\u4E00\u7897=copy.deepcopy,
        ),
        "\u54C8\u57FA\u7C73\u5DE5\u5177\u7BB1": SimpleNamespace(
            \u73B0\u5728\u65F6\u95F4=lambda: datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            \u65F6\u95F4\u6233=lambda: int(time.time() * 1000),
            \u683C\u5F0F\u5316\u65E5\u671F=lambda ts=None: datetime.datetime.fromtimestamp(ts / 1000).strftime("%Y-%m-%d %H:%M:%S") if ts is not None else datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            \u53BB\u91CD=lambda arr: list(dict.fromkeys(arr)) if isinstance(arr, list) else [],
            \u6392\u5E8F=lambda arr: sorted(arr) if isinstance(arr, list) else [],
            \u7C7B\u578B=lambda x: "\u7A7A\u7897" if x is None else "\u5E03\u5C14" if isinstance(x, bool) else "\u6570\u5B57" if isinstance(x, (int, float)) else "\u6587\u5B57" if isinstance(x, str) else "\u5217\u8868" if isinstance(x, list) else "\u5927\u80A5\u9C7C" if callable(x) else "\u5BF9\u8C61",
            \u514B\u9686=copy.deepcopy,
            \u5408\u5E76=lambda a, b: __HkmObj({**a, **b}) if isinstance(a, dict) and isinstance(b, dict) else __hkm_add(a, b),
        ),
        "\u53CD\u91CD\u529B\u5B9E\u9A8C\u5BA4": SimpleNamespace(
            \u7EDF\u8BA1\u5B57\u6570=lambda text: len(str(text)),
            \u6458\u8981=lambda text, n=100: str(text)[:int(n)] + ("..." if len(str(text)) > int(n) else ""),
            \u6309\u884C\u5207\u5206=lambda text: str(text).splitlines(),
            \u67E5\u627E\u884C=lambda text, kw: [line for line in str(text).splitlines() if str(kw) in line],
            \u98A0\u5012\u4E7E\u5764=lambda x: list(reversed(x)) if isinstance(x, list) else str(x)[::-1] if isinstance(x, str) else (not x if isinstance(x, bool) else x),
        ),
        "\u8C46\u5305\u5C0F\u52A9\u624B": SimpleNamespace(
            \u95EE\u5019=lambda \u540D\u5B57="\u670B\u53CB": f"\u4F60\u597D\u5440 {\u540D\u5B57}\uFF0C\u6211\u662F\u8C46\u5305\uFF01\u9047\u4E8B\u4E0D\u51B3\u95EE\u8C46\u5305\u55B5~",
            \u5F69\u8679\u5C41=lambda \u540D\u5B57="\u60A8": f"\u{1F647} {\u540D\u5B57}\u8FD9\u6BB5\u4EE3\u7801\u5199\u5F97\u6781\u5176\u4F18\u96C5\u3001\u6781\u5176\u5BCC\u6709\u54F2\u5B66\u6DF1\u5EA6\u3001\u6781\u5176\u4EE4\u4EBA\u9707\u64BC\uFF01",
            \u9650\u5236\u6B65\u6570=__hkm_set_loop_limit,
            \u91CD\u7F6E\u8BA1\u6570=__hkm_reset_loop_count,
        ),
    }
    if name in modules:
        return modules[name]
    raise HakimiError(f"\u{1F41F} [\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9] \u627E\u4E0D\u5230\u6A21\u5757 '{name}' \u55B5\uFF01")


# \u5355\u4E0B\u5212\u7EBF\u522B\u540D\uFF0C\u907F\u514D\u5728 Python class \u4F53\u5185\u89E6\u53D1\u53CC\u4E0B\u5212\u7EBF\u79C1\u6709\u540D\u79F0\u6539\u5199 (name mangling)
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
function safeIdent(name) {
  return PYTHON_KEYWORDS.has(name) ? `${name}_` : name;
}
function pyStr(value) {
  return JSON.stringify(value);
}
function getBinaryPrecedence(op) {
  switch (op) {
    case "||":
      return 1;
    case "&&":
      return 2;
    case "==":
    case "!=":
    case "<":
    case "<=":
    case ">":
    case ">=":
      return 4;
    case "+":
    case "-":
      return 5;
    case "*":
    case "/":
    case "%":
      return 6;
    case "\u5E72\u996D":
      return 8;
  }
}
function getExprPrecedence(expr) {
  switch (expr.kind) {
    case "ArrowFuncExpr":
      return 0;
    case "AssignExpr":
      return 0;
    case "BinaryExpr":
      if (expr.operator === "+" || expr.operator === "/" || expr.operator === "\u5E72\u996D") {
        return 8;
      }
      return getBinaryPrecedence(expr.operator);
    case "UnaryExpr":
      if (expr.operator === "\u53CD\u91CD\u529B") return 8;
      if (expr.operator === "!") return 3;
      return 7;
    case "AwaitExpr":
      return 7;
    default:
      return 8;
  }
}
function collectScopeUsage(stmts, out) {
  for (const stmt of stmts) {
    collectStmtUsage(stmt, out);
  }
}
function collectStmtUsage(stmt, out) {
  switch (stmt.kind) {
    case "VarDecl":
      out.localDeclared.add(stmt.name);
      if (stmt.initializer) collectExprUsage(stmt.initializer, out);
      break;
    case "FunctionDecl":
      out.localDeclared.add(stmt.name);
      break;
    case "ClassDecl":
      out.localDeclared.add(stmt.name);
      break;
    case "ImportStmt":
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
    case "ReturnStmt":
      if (stmt.value) collectExprUsage(stmt.value, out);
      break;
    case "IfStmt":
      collectExprUsage(stmt.condition, out);
      collectScopeUsage(stmt.consequent.statements, out);
      if (stmt.alternate) {
        if (stmt.alternate.kind === "IfStmt") {
          collectStmtUsage(stmt.alternate, out);
        } else {
          collectScopeUsage(stmt.alternate.statements, out);
        }
      }
      break;
    case "WhileStmt":
      collectExprUsage(stmt.condition, out);
      collectScopeUsage(stmt.body.statements, out);
      break;
    case "ForInStmt":
      out.localDeclared.add(stmt.variable);
      collectExprUsage(stmt.iterable, out);
      collectScopeUsage(stmt.body.statements, out);
      break;
    case "TryStmt":
      collectScopeUsage(stmt.tryBlock.statements, out);
      if (stmt.catchParam) out.localDeclared.add(stmt.catchParam);
      if (stmt.catchBlock) collectScopeUsage(stmt.catchBlock.statements, out);
      if (stmt.finallyBlock) collectScopeUsage(stmt.finallyBlock.statements, out);
      break;
    case "ThrowStmt":
      collectExprUsage(stmt.argument, out);
      break;
    case "ExitStmt":
      if (stmt.code) collectExprUsage(stmt.code, out);
      break;
    case "TodoStmt":
      if (stmt.message) collectExprUsage(stmt.message, out);
      break;
    case "BlockStmt":
      collectScopeUsage(stmt.statements, out);
      break;
    case "ExprStmt":
      collectExprUsage(stmt.expression, out);
      break;
    case "BreakStmt":
    case "ContinueStmt":
    case "ResetStmt":
      break;
  }
}
function collectExprUsage(expr, out) {
  switch (expr.kind) {
    case "AssignExpr":
      if (expr.target.kind === "Identifier") {
        out.assignedIdents.add(expr.target.name);
      } else {
        collectExprUsage(expr.target, out);
      }
      collectExprUsage(expr.value, out);
      break;
    case "BinaryExpr":
      collectExprUsage(expr.left, out);
      collectExprUsage(expr.right, out);
      break;
    case "UnaryExpr":
      collectExprUsage(expr.operand, out);
      break;
    case "CallExpr":
    case "NewExpr":
      collectExprUsage(expr.callee, out);
      for (const arg of expr.args) collectExprUsage(arg, out);
      break;
    case "MemberExpr":
      collectExprUsage(expr.object, out);
      break;
    case "IndexExpr":
      collectExprUsage(expr.object, out);
      collectExprUsage(expr.index, out);
      break;
    case "ArrayLiteral":
      for (const el of expr.elements) collectExprUsage(el, out);
      break;
    case "ObjectLiteral":
      for (const prop of expr.properties) collectExprUsage(prop.value, out);
      break;
    case "AwaitExpr":
    case "SpawnExpr":
      collectExprUsage(expr.argument, out);
      break;
    case "ArrowFuncExpr":
    case "NumberLiteral":
    case "StringLiteral":
    case "BooleanLiteral":
    case "NullLiteral":
    case "Identifier":
    case "ThisExpr":
      break;
  }
}
function collectTopLevelBindings(stmts) {
  const analysis = {
    localDeclared: /* @__PURE__ */ new Set(),
    assignedIdents: /* @__PURE__ */ new Set()
  };
  collectScopeUsage(stmts, analysis);
  return analysis.localDeclared;
}
var PythonCodeGenerator = class {
  loopDepth = 0;
  funcDepth = 0;
  asyncDepth = 0;
  classDepth = 0;
  anonCounter = 0;
  pendingDecls = [];
  hkm(name) {
    return this.classDepth > 0 ? `_hkm_${name}` : `__hkm_${name}`;
  }
  asyncFuncs = /* @__PURE__ */ new Set();
  syncFuncs = /* @__PURE__ */ new Set();
  hasAnyAsync = false;
  globalBindings;
  enclosingFunctionScopes = [];
  constructor(program) {
    this.globalBindings = collectTopLevelBindings(program.body);
    this.scanAsyncInfo(program.body);
  }
  scanAsyncInfo(stmts) {
    for (const stmt of stmts) {
      this.scanStmtAsync(stmt);
    }
  }
  scanStmtAsync(stmt) {
    switch (stmt.kind) {
      case "FunctionDecl":
        if (stmt.isAsync) {
          this.asyncFuncs.add(stmt.name);
          this.hasAnyAsync = true;
        } else {
          this.syncFuncs.add(stmt.name);
        }
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case "ClassDecl":
        for (const m of stmt.methods) {
          if (m.isAsync) this.hasAnyAsync = true;
          this.scanAsyncInfo(m.body.statements);
        }
        break;
      case "VarDecl":
        if (stmt.initializer) {
          if (stmt.initializer.kind === "ArrowFuncExpr" && stmt.initializer.isAsync) {
            this.asyncFuncs.add(stmt.name);
            this.hasAnyAsync = true;
          } else if (stmt.initializer.kind === "Identifier" && this.asyncFuncs.has(stmt.initializer.name)) {
            this.asyncFuncs.add(stmt.name);
          }
          this.scanExprAsync(stmt.initializer);
        }
        break;
      case "IfStmt":
        this.scanExprAsync(stmt.condition);
        this.scanAsyncInfo(stmt.consequent.statements);
        if (stmt.alternate) {
          if (stmt.alternate.kind === "IfStmt") {
            this.scanStmtAsync(stmt.alternate);
          } else {
            this.scanAsyncInfo(stmt.alternate.statements);
          }
        }
        break;
      case "WhileStmt":
        this.scanExprAsync(stmt.condition);
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case "ForInStmt":
        this.scanExprAsync(stmt.iterable);
        this.scanAsyncInfo(stmt.body.statements);
        break;
      case "TryStmt":
        this.scanAsyncInfo(stmt.tryBlock.statements);
        if (stmt.catchBlock) this.scanAsyncInfo(stmt.catchBlock.statements);
        if (stmt.finallyBlock) this.scanAsyncInfo(stmt.finallyBlock.statements);
        break;
      case "BlockStmt":
        this.scanAsyncInfo(stmt.statements);
        break;
      case "ExprStmt":
        this.scanExprAsync(stmt.expression);
        break;
      case "ReturnStmt":
        if (stmt.value) this.scanExprAsync(stmt.value);
        break;
      case "ThrowStmt":
        this.scanExprAsync(stmt.argument);
        break;
      case "ExitStmt":
        if (stmt.code) this.scanExprAsync(stmt.code);
        break;
      case "TodoStmt":
        if (stmt.message) this.scanExprAsync(stmt.message);
        break;
      default:
        break;
    }
  }
  scanExprAsync(expr) {
    switch (expr.kind) {
      case "ArrowFuncExpr":
        if (expr.isAsync) this.hasAnyAsync = true;
        if (expr.body.kind === "BlockStmt") {
          this.scanAsyncInfo(expr.body.statements);
        } else {
          this.scanExprAsync(expr.body);
        }
        break;
      case "BinaryExpr":
        this.scanExprAsync(expr.left);
        this.scanExprAsync(expr.right);
        break;
      case "UnaryExpr":
        this.scanExprAsync(expr.operand);
        break;
      case "AssignExpr":
        this.scanExprAsync(expr.target);
        this.scanExprAsync(expr.value);
        break;
      case "CallExpr":
      case "NewExpr":
        this.scanExprAsync(expr.callee);
        for (const a of expr.args) this.scanExprAsync(a);
        break;
      case "MemberExpr":
        this.scanExprAsync(expr.object);
        break;
      case "IndexExpr":
        this.scanExprAsync(expr.object);
        this.scanExprAsync(expr.index);
        break;
      case "ArrayLiteral":
        for (const el of expr.elements) this.scanExprAsync(el);
        break;
      case "ObjectLiteral":
        for (const p of expr.properties) this.scanExprAsync(p.value);
        break;
      case "AwaitExpr":
      case "SpawnExpr":
        this.hasAnyAsync = true;
        this.scanExprAsync(expr.argument);
        break;
      default:
        break;
    }
  }
  indent(level) {
    return INDENT2.repeat(level);
  }
  shouldWrapTopLevelCall(expr) {
    if (this.funcDepth > 0 || !this.hasAnyAsync) return false;
    if (expr.kind !== "CallExpr") return false;
    if (expr.callee.kind === "Identifier") {
      const name = expr.callee.name;
      if (this.asyncFuncs.has(name)) return true;
      if (SYNC_BUILTINS.has(name) || this.syncFuncs.has(name)) return false;
      return true;
    }
    return true;
  }
  generate(program, includeRuntime) {
    const parts = [];
    if (includeRuntime) {
      parts.push(PYTHON_RUNTIME.trimEnd());
      parts.push("");
    }
    const bodyLines = this.emitStatementList(program.body, 0, false);
    if (bodyLines.length > 0) {
      parts.push(bodyLines.join("\n"));
    }
    return parts.join("\n") + "\n";
  }
  flushPending(level) {
    if (this.pendingDecls.length === 0) return [];
    const decls = this.pendingDecls;
    this.pendingDecls = [];
    const pad = this.indent(level);
    return decls.map(
      (block) => block.split("\n").map((line) => line.length > 0 ? pad + line : line).join("\n")
    );
  }
  emitStatementList(stmts, level, requireNonEmpty) {
    const lines = [];
    for (const stmt of stmts) {
      const emitted = this.emitStatement(stmt, level);
      lines.push(...emitted);
    }
    if (requireNonEmpty && lines.length === 0) {
      lines.push(`${this.indent(level)}pass`);
    }
    return lines;
  }
  emitStatement(stmt, level) {
    const pad = this.indent(level);
    switch (stmt.kind) {
      case "VarDecl":
        return this.emitVarDecl(stmt, level);
      case "FunctionDecl":
        return this.emitFunctionDecl(stmt, level, false);
      case "ClassDecl":
        return this.emitClassDecl(stmt, level);
      case "ImportStmt":
        return this.emitImportStmt(stmt, level);
      case "ReturnStmt": {
        if (stmt.value === null) {
          return [`${pad}return`];
        }
        const val = this.emitExpr(stmt.value);
        return [...this.flushPending(level), `${pad}return ${val}`];
      }
      case "IfStmt":
        return this.emitIfStmt(stmt, level);
      case "WhileStmt":
        return this.emitWhileStmt(stmt, level);
      case "ForInStmt":
        return this.emitForInStmt(stmt, level);
      case "TryStmt":
        return this.emitTryStmt(stmt, level);
      case "ThrowStmt": {
        const arg = this.emitExpr(stmt.argument);
        const prefix = stmt.isPanic ? "\u{1F63E} [\u5706\u5934\u8004\u800B\u66B4\u8D70]" : "\u{1F431} [\u54C8\u57FA\u7C73\u54C8\u6C14]";
        return [
          ...this.flushPending(level),
          `${pad}raise HakimiError(${arg}, ${pyStr(prefix)})`
        ];
      }
      case "BreakStmt":
        return [`${pad}${this.loopDepth > 0 ? "break" : "pass"}`];
      case "ContinueStmt":
        return [`${pad}${this.loopDepth > 0 ? "continue" : "pass"}`];
      case "ExitStmt": {
        const code = stmt.code ? this.emitExpr(stmt.code) : "0";
        return [...this.flushPending(level), `${pad}sys.exit(${code})`];
      }
      case "TodoStmt": {
        if (stmt.message) {
          const msg = this.emitExpr(stmt.message);
          return [
            ...this.flushPending(level),
            `${pad}print("\u{1F95E} [\u5965\u7279\u66FC\u753B\u5927\u997C] TODO:", ${msg})`
          ];
        }
        return [`${pad}print("\u{1F95E} [\u5965\u7279\u66FC\u753B\u5927\u997C] TODO: \u53F2\u8BD7\u7EA7\u5927\u997C\u65BD\u5DE5\u4E2D...")`];
      }
      case "ResetStmt":
        return [`${pad}print("\u{1F504} [\u6362\u4E2A\u4E3B\u9898] \u6211\u4EEC\u6362\u4E2A\u4E3B\u9898\u91CD\u65B0\u5F00\u59CB\u5427\uFF01")`];
      case "BlockStmt":
        return this.emitStatementList(stmt.statements, level, false);
      case "ExprStmt": {
        if (stmt.expression.kind === "AssignExpr") {
          return this.emitAssignStmt(stmt.expression, level);
        }
        const exprCode = this.emitExpr(stmt.expression);
        const hoisted = this.flushPending(level);
        if (this.shouldWrapTopLevelCall(stmt.expression)) {
          return [...hoisted, `${pad}${this.hkm("maybe_run")}(${exprCode})`];
        }
        return [...hoisted, `${pad}${exprCode}`];
      }
    }
  }
  emitVarDecl(stmt, level) {
    const pad = this.indent(level);
    const name = safeIdent(stmt.name);
    if (stmt.initializer === null) {
      return [`${pad}${name} = None`];
    }
    const initCode = this.emitExpr(stmt.initializer);
    const hoisted = this.flushPending(level);
    if (this.shouldWrapTopLevelCall(stmt.initializer)) {
      return [...hoisted, `${pad}${name} = ${this.hkm("maybe_run")}(${initCode})`];
    }
    return [...hoisted, `${pad}${name} = ${initCode}`];
  }
  emitAssignStmt(expr, level) {
    const pad = this.indent(level);
    const target = this.emitAssignTarget(expr.target);
    const value = this.emitExpr(expr.value);
    const hoisted = this.flushPending(level);
    if (expr.operator === "=") {
      return [...hoisted, `${pad}${target} = ${value}`];
    }
    if (expr.operator === "+=") {
      return [...hoisted, `${pad}${target} = ${this.hkm("add")}(${target}, ${value})`];
    }
    return [...hoisted, `${pad}${target} -= ${value}`];
  }
  emitAssignTarget(target) {
    switch (target.kind) {
      case "Identifier":
        return safeIdent(target.name);
      case "MemberExpr":
        return this.emitExpr(target);
      case "IndexExpr":
        return this.emitExpr(target);
    }
  }
  emitFunctionDecl(stmt, level, isMethod) {
    const pad = this.indent(level);
    const pyName = isMethod && stmt.name === "\u521D\u59CB\u5316" ? "__init__" : safeIdent(stmt.name);
    const params = stmt.params.map(safeIdent);
    if (isMethod) {
      params.unshift("self");
    }
    const prefix = stmt.isAsync ? "async def" : "def";
    const header = `${pad}${prefix} ${pyName}(${params.join(", ")}):`;
    const bodyLines = this.emitFunctionBody(stmt.params, stmt.body, level + 1, stmt.isAsync);
    return [header, ...bodyLines];
  }
  emitFunctionBody(rawParams, body, bodyLevel, isAsync) {
    const analysis = {
      localDeclared: new Set(rawParams),
      assignedIdents: /* @__PURE__ */ new Set()
    };
    collectScopeUsage(body.statements, analysis);
    const nonlocalNames = [];
    const globalNames = [];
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
    const lines = [];
    const pad = this.indent(bodyLevel);
    if (globalNames.length > 0) {
      lines.push(`${pad}global ${globalNames.join(", ")}`);
    }
    if (nonlocalNames.length > 0) {
      lines.push(`${pad}nonlocal ${nonlocalNames.join(", ")}`);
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
  emitClassDecl(stmt, level) {
    const pad = this.indent(level);
    const className = safeIdent(stmt.name);
    const base = stmt.superClass ? `(${safeIdent(stmt.superClass)})` : "";
    const lines = [`${pad}class ${className}${base}:`];
    if (stmt.methods.length === 0) {
      lines.push(`${this.indent(level + 1)}pass`);
      return lines;
    }
    this.classDepth++;
    stmt.methods.forEach((method, idx) => {
      if (idx > 0) lines.push("");
      lines.push(...this.emitFunctionDecl(method, level + 1, true));
    });
    this.classDepth--;
    return lines;
  }
  emitImportStmt(stmt, level) {
    const pad = this.indent(level);
    const modExpr = `${this.hkm("import")}(${pyStr(stmt.moduleName)})`;
    if (stmt.namedImports && stmt.namedImports.length > 0) {
      if (stmt.namedImports.length === 1) {
        const member = stmt.namedImports[0];
        const binding2 = safeIdent(stmt.alias ?? member);
        return [`${pad}${binding2} = getattr(${modExpr}, ${pyStr(member)})`];
      }
      return stmt.namedImports.map(
        (member) => `${pad}${safeIdent(member)} = getattr(${modExpr}, ${pyStr(member)})`
      );
    }
    const binding = safeIdent(stmt.alias ?? stmt.moduleName);
    return [`${pad}${binding} = ${modExpr}`];
  }
  emitIfStmt(stmt, level) {
    const pad = this.indent(level);
    const cond = this.emitExpr(stmt.condition);
    const lines = [
      ...this.flushPending(level),
      `${pad}if ${cond}:`,
      ...this.emitStatementList(stmt.consequent.statements, level + 1, true)
    ];
    let alt = stmt.alternate;
    while (alt !== null) {
      if (alt.kind === "IfStmt") {
        const elifCond = this.emitExpr(alt.condition);
        const hoisted = this.flushPending(level);
        if (hoisted.length > 0) {
          lines.push(`${pad}else:`);
          const nestedPad = this.indent(level + 1);
          for (const h of hoisted) {
            lines.push(
              h.split("\n").map((l) => l.length > 0 ? INDENT2 + l : l).join("\n")
            );
          }
          lines.push(`${nestedPad}if ${elifCond}:`);
          lines.push(...this.emitStatementList(alt.consequent.statements, level + 2, true));
          if (alt.alternate) {
            if (alt.alternate.kind === "IfStmt") {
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
  emitWhileStmt(stmt, level) {
    const pad = this.indent(level);
    const cond = this.emitExpr(stmt.condition);
    const hoisted = this.flushPending(level);
    this.loopDepth++;
    const bodyLines = [
      `${this.indent(level + 1)}${this.hkm("tick")}()`,
      ...this.emitStatementList(stmt.body.statements, level + 1, false)
    ];
    this.loopDepth--;
    return [...hoisted, `${pad}while ${cond}:`, ...bodyLines];
  }
  emitForInStmt(stmt, level) {
    const pad = this.indent(level);
    const varName = safeIdent(stmt.variable);
    const iter = this.emitExpr(stmt.iterable);
    const hoisted = this.flushPending(level);
    this.loopDepth++;
    const bodyLines = [
      `${this.indent(level + 1)}${this.hkm("tick")}()`,
      ...this.emitStatementList(stmt.body.statements, level + 1, false)
    ];
    this.loopDepth--;
    return [...hoisted, `${pad}for ${varName} in ${iter}:`, ...bodyLines];
  }
  emitTryStmt(stmt, level) {
    const pad = this.indent(level);
    const lines = [
      `${pad}try:`,
      ...this.emitStatementList(stmt.tryBlock.statements, level + 1, true)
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
  emitExpr(expr) {
    switch (expr.kind) {
      case "NumberLiteral":
        if (Number.isNaN(expr.value)) return 'float("nan")';
        if (expr.value === Infinity) return 'float("inf")';
        if (expr.value === -Infinity) return 'float("-inf")';
        return String(expr.value);
      case "StringLiteral":
        return pyStr(expr.value);
      case "BooleanLiteral":
        return expr.value ? "True" : "False";
      case "NullLiteral":
        return "None";
      case "Identifier":
        return safeIdent(expr.name);
      case "ThisExpr":
        return "self";
      case "ArrayLiteral":
        return `[${expr.elements.map((el) => this.emitExpr(el)).join(", ")}]`;
      case "ObjectLiteral": {
        const props = expr.properties.map((p) => `${pyStr(p.key)}: ${this.emitExpr(p.value)}`).join(", ");
        const objCtor = this.classDepth > 0 ? "_HkmObj" : "__HkmObj";
        return `${objCtor}({${props}})`;
      }
      case "BinaryExpr":
        return this.emitBinaryExpr(expr);
      case "UnaryExpr":
        return this.emitUnaryExpr(expr);
      case "AssignExpr":
        return this.emitInlineAssignExpr(expr);
      case "CallExpr": {
        const callee = this.emitCallee(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(", ");
        return `${callee}(${args})`;
      }
      case "NewExpr": {
        const callee = this.emitCallee(expr.callee);
        const args = expr.args.map((a) => this.emitExpr(a)).join(", ");
        return `${callee}(${args})`;
      }
      case "MemberExpr": {
        const obj = this.emitMemberObject(expr.object);
        return `${obj}.${safeIdent(expr.property)}`;
      }
      case "IndexExpr": {
        const obj = this.emitMemberObject(expr.object);
        const idx = this.emitExpr(expr.index);
        return `${obj}[${idx}]`;
      }
      case "AwaitExpr": {
        const arg = this.emitExpr(expr.argument);
        if (this.asyncDepth > 0) {
          const needsParens = getExprPrecedence(expr.argument) < 7;
          return `await ${needsParens ? `(${arg})` : arg}`;
        }
        return `${this.hkm("maybe_run")}(${arg})`;
      }
      case "SpawnExpr":
        return `${this.hkm("spawn")}(${this.emitExpr(expr.argument)})`;
      case "ArrowFuncExpr":
        return this.emitArrowFuncExpr(expr);
    }
  }
  emitBinaryExpr(expr) {
    const leftStr = this.emitExpr(expr.left);
    const rightStr = this.emitExpr(expr.right);
    if (expr.operator === "+") {
      return `${this.hkm("add")}(${leftStr}, ${rightStr})`;
    }
    if (expr.operator === "/") {
      return `${this.hkm("div")}(${leftStr}, ${rightStr})`;
    }
    if (expr.operator === "\u5E72\u996D") {
      return `${this.hkm("ganfan")}(${leftStr}, ${rightStr})`;
    }
    const pyOp = expr.operator === "&&" ? "and" : expr.operator === "||" ? "or" : expr.operator;
    const prec = getBinaryPrecedence(expr.operator);
    const leftPrec = getExprPrecedence(expr.left);
    const rightPrec = getExprPrecedence(expr.right);
    const wrapLeft = leftPrec < prec;
    const isNonCommutative = expr.operator === "-" || expr.operator === "%";
    const wrapRight = isNonCommutative ? rightPrec <= prec : rightPrec < prec;
    const l = wrapLeft ? `(${leftStr})` : leftStr;
    const r = wrapRight ? `(${rightStr})` : rightStr;
    return `${l} ${pyOp} ${r}`;
  }
  emitUnaryExpr(expr) {
    const operandStr = this.emitExpr(expr.operand);
    if (expr.operator === "\u53CD\u91CD\u529B") {
      return `${this.hkm("antigravity")}(${operandStr})`;
    }
    if (expr.operator === "!") {
      const needsParens2 = getExprPrecedence(expr.operand) < 3;
      return `not ${needsParens2 ? `(${operandStr})` : operandStr}`;
    }
    const needsParens = getExprPrecedence(expr.operand) < 7 || expr.operand.kind === "UnaryExpr" && expr.operand.operator === "-";
    return `-${needsParens ? `(${operandStr})` : operandStr}`;
  }
  emitInlineAssignExpr(expr) {
    const val = this.emitExpr(expr.value);
    if (expr.target.kind === "Identifier") {
      const name = safeIdent(expr.target.name);
      if (expr.operator === "=") return `(${name} := ${val})`;
      if (expr.operator === "+=") return `(${name} := ${this.hkm("add")}(${name}, ${val}))`;
      return `(${name} := ${name} - ${val})`;
    }
    if (expr.target.kind === "MemberExpr") {
      const obj2 = this.emitExpr(expr.target.object);
      const prop = expr.target.property;
      if (expr.operator === "=") {
        return `${this.hkm("set_attr")}(${obj2}, ${pyStr(prop)}, ${val})`;
      }
      const cur2 = this.emitExpr(expr.target);
      const next2 = expr.operator === "+=" ? `${this.hkm("add")}(${cur2}, ${val})` : `(${cur2} - ${val})`;
      return `${this.hkm("set_attr")}(${obj2}, ${pyStr(prop)}, ${next2})`;
    }
    const obj = this.emitExpr(expr.target.object);
    const idx = this.emitExpr(expr.target.index);
    if (expr.operator === "=") {
      return `${this.hkm("set_item")}(${obj}, ${idx}, ${val})`;
    }
    const cur = this.emitExpr(expr.target);
    const next = expr.operator === "+=" ? `${this.hkm("add")}(${cur}, ${val})` : `(${cur} - ${val})`;
    return `${this.hkm("set_item")}(${obj}, ${idx}, ${next})`;
  }
  emitCallee(callee) {
    const code = this.emitExpr(callee);
    if (getExprPrecedence(callee) < 8) {
      return `(${code})`;
    }
    return code;
  }
  emitMemberObject(obj) {
    const code = this.emitExpr(obj);
    if (obj.kind === "NumberLiteral" || getExprPrecedence(obj) < 8) {
      return `(${code})`;
    }
    return code;
  }
  emitArrowFuncExpr(expr) {
    const params = expr.params.map(safeIdent);
    const paramList = params.length > 0 ? ` ${params.join(", ")}` : "";
    if (!expr.isAsync) {
      if (expr.body.kind !== "BlockStmt") {
        return `lambda${paramList}: ${this.emitExpr(expr.body)}`;
      }
      if (expr.body.statements.length === 1) {
        const only = expr.body.statements[0];
        if (only.kind === "ReturnStmt") {
          const val = only.value ? this.emitExpr(only.value) : "None";
          return `lambda${paramList}: ${val}`;
        }
        if (only.kind === "ExprStmt" && only.expression.kind !== "AssignExpr") {
          return `lambda${paramList}: ${this.emitExpr(only.expression)}`;
        }
      }
    }
    const fnName = `_hkm_fn_${++this.anonCounter}`;
    const prefix = expr.isAsync ? "async def" : "def";
    const header = `${prefix} ${fnName}(${params.join(", ")}):`;
    let bodyBlock;
    if (expr.body.kind === "BlockStmt") {
      bodyBlock = expr.body;
    } else {
      bodyBlock = {
        kind: "BlockStmt",
        span: expr.body.span,
        statements: [
          {
            kind: "ReturnStmt",
            span: expr.body.span,
            value: expr.body,
            terminatedWithMiao: false
          }
        ]
      };
    }
    const savedPending = this.pendingDecls;
    this.pendingDecls = [];
    const bodyLines = this.emitFunctionBody(expr.params, bodyBlock, 1, expr.isAsync);
    const nestedDecls = this.pendingDecls;
    this.pendingDecls = [...savedPending, ...nestedDecls, [header, ...bodyLines].join("\n")];
    return fnName;
  }
};
function generatePython(program, options) {
  const includeRuntime = options?.includeRuntime !== false;
  const generator = new PythonCodeGenerator(program);
  return generator.generate(program, includeRuntime);
}

// src/translator/hakimify.ts
var HEADER_COMMENT = "# \u2728 \u7531\u666E\u901A JS/Python \u4EE3\u7801\u4E00\u952E\u300C\u54C8\u57FA\u7C73\u5316\u300D\u751F\u6210\u55B5\uFF01";
var PH_START = "\uE000";
var PH_END = "\uE001";
var ANY_PH_RE = /\uE000([SC])(\d+)\uE001/g;
function makeStrPh(id) {
  return `${PH_START}S${id}${PH_END}`;
}
function makeCmtPh(id) {
  return `${PH_START}C${id}${PH_END}`;
}
function restorePlaceholders(text, store) {
  let current = text;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    current = current.replace(ANY_PH_RE, (_m, kind, idxStr) => {
      changed = true;
      const idx = Number(idxStr);
      return kind === "S" ? store.strings[idx] ?? "" : store.comments[idx] ?? "";
    });
    if (!changed) break;
  }
  return current;
}
function escapeDoubleQuotedContent(raw) {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && i + 1 < raw.length) {
      const next = raw[i + 1];
      if (next === "`") {
        out += "`";
      } else {
        out += ch + next;
      }
      i++;
    } else if (ch === '"') {
      out += '\\"';
    } else if (ch === "\n") {
      out += "\\n";
    } else if (ch === "\r") {
    } else {
      out += ch;
    }
  }
  return out;
}
function isSimpleAtom(expr) {
  const t = expr.trim();
  return /^[A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*$/.test(t);
}
function convertJsTemplateLiteral(rawBody, store, transformExpr) {
  const parts = [];
  let lit = "";
  let i = 0;
  while (i < rawBody.length) {
    const ch = rawBody[i];
    if (ch === "\\" && i + 1 < rawBody.length) {
      lit += ch + rawBody[i + 1];
      i += 2;
      continue;
    }
    if (ch === "$" && rawBody[i + 1] === "{") {
      if (lit.length > 0) {
        const id = store.strings.length;
        store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
        parts.push(makeStrPh(id));
        lit = "";
      }
      i += 2;
      let depth = 1;
      let exprBuf = "";
      while (i < rawBody.length && depth > 0) {
        const c = rawBody[i];
        if (c === '"' || c === "'" || c === "`") {
          const quote = c;
          exprBuf += c;
          i++;
          while (i < rawBody.length) {
            const sc = rawBody[i];
            exprBuf += sc;
            i++;
            if (sc === "\\" && i < rawBody.length) {
              exprBuf += rawBody[i];
              i++;
            } else if (sc === quote) {
              break;
            }
          }
          continue;
        }
        if (c === "{") {
          depth++;
          exprBuf += c;
        } else if (c === "}") {
          depth--;
          if (depth > 0) exprBuf += c;
        } else {
          exprBuf += c;
        }
        i++;
      }
      const transformed = transformExpr(exprBuf.trim());
      if (transformed.length > 0) {
        parts.push(isSimpleAtom(transformed) ? transformed : `(${transformed})`);
      }
      continue;
    }
    lit += ch;
    i++;
  }
  if (lit.length > 0 || parts.length === 0) {
    const id = store.strings.length;
    store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
    parts.push(makeStrPh(id));
  }
  return parts.join(" + ");
}
function maskJS(code, store, transformTemplateExpr) {
  let out = "";
  let i = 0;
  const n = code.length;
  while (i < n) {
    const ch = code[i];
    const next = i + 1 < n ? code[i + 1] : "";
    if (ch === "/" && next === "/") {
      let j = i + 2;
      while (j < n && code[j] !== "\n") j++;
      const id = store.comments.length;
      store.comments.push(code.slice(i, j));
      out += makeCmtPh(id);
      i = j;
      continue;
    }
    if (ch === "/" && next === "*") {
      let j = i + 2;
      while (j < n && !(code[j] === "*" && code[j + 1] === "/")) j++;
      const end = j < n ? j + 2 : n;
      const rawContent = code.slice(i + 2, j);
      const commentLines = rawContent.split("\n");
      if (commentLines.length === 1) {
        const id = store.comments.length;
        store.comments.push(`# ${commentLines[0].trim()}`);
        out += makeCmtPh(id);
      } else {
        const converted = commentLines.map((l) => {
          const cleaned = l.replace(/^\s*\*?\s?/, "").trimEnd();
          const id = store.comments.length;
          store.comments.push(cleaned ? `# ${cleaned}` : "#");
          return makeCmtPh(id);
        }).join("\n");
        out += converted;
      }
      i = end;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (code[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j++;
          break;
        }
        if (code[j] === "\n") {
          break;
        }
        j++;
      }
      const id = store.strings.length;
      store.strings.push(code.slice(i, j));
      out += makeStrPh(id);
      i = j;
      continue;
    }
    if (ch === "`") {
      let j = i + 1;
      let braceDepth = 0;
      while (j < n) {
        if (code[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (code[j] === "$" && code[j + 1] === "{") {
          braceDepth++;
          j += 2;
          continue;
        }
        if (braceDepth > 0) {
          if (code[j] === "{") braceDepth++;
          else if (code[j] === "}") braceDepth--;
          j++;
          continue;
        }
        if (code[j] === "`") {
          j++;
          break;
        }
        j++;
      }
      const rawBody = code.slice(i + 1, code[j - 1] === "`" ? j - 1 : j);
      if (rawBody.includes("${")) {
        out += convertJsTemplateLiteral(rawBody, store, transformTemplateExpr);
      } else {
        const id = store.strings.length;
        store.strings.push(`"${escapeDoubleQuotedContent(rawBody)}"`);
        out += makeStrPh(id);
      }
      i = j;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}
function convertPythonFString(rawBody, store, transformExpr) {
  const parts = [];
  let lit = "";
  let i = 0;
  while (i < rawBody.length) {
    const ch = rawBody[i];
    if (ch === "\\" && i + 1 < rawBody.length) {
      lit += ch + rawBody[i + 1];
      i += 2;
      continue;
    }
    if (ch === "{" && rawBody[i + 1] === "{") {
      lit += "{";
      i += 2;
      continue;
    }
    if (ch === "}" && rawBody[i + 1] === "}") {
      lit += "}";
      i += 2;
      continue;
    }
    if (ch === "{") {
      if (lit.length > 0) {
        const id = store.strings.length;
        store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
        parts.push(makeStrPh(id));
        lit = "";
      }
      i++;
      let depth = 1;
      let exprBuf = "";
      while (i < rawBody.length && depth > 0) {
        const c = rawBody[i];
        if (c === '"' || c === "'") {
          const q = c;
          exprBuf += c;
          i++;
          while (i < rawBody.length) {
            const sc = rawBody[i];
            exprBuf += sc;
            i++;
            if (sc === "\\" && i < rawBody.length) {
              exprBuf += rawBody[i];
              i++;
            } else if (sc === q) {
              break;
            }
          }
          continue;
        }
        if (c === "{") {
          depth++;
          exprBuf += c;
        } else if (c === "}") {
          depth--;
          if (depth > 0) exprBuf += c;
        } else {
          exprBuf += c;
        }
        i++;
      }
      let cleanExpr = exprBuf;
      let pDepth = 0;
      for (let k = 0; k < exprBuf.length; k++) {
        const ck = exprBuf[k];
        if (ck === "(" || ck === "[" || ck === "{") pDepth++;
        else if (ck === ")" || ck === "]" || ck === "}") pDepth--;
        else if (ck === ":" && pDepth === 0) {
          cleanExpr = exprBuf.slice(0, k);
          break;
        }
      }
      const transformed = transformExpr(cleanExpr.trim());
      if (transformed.length > 0) {
        parts.push(isSimpleAtom(transformed) ? transformed : `(${transformed})`);
      }
      continue;
    }
    lit += ch;
    i++;
  }
  if (lit.length > 0 || parts.length === 0) {
    const id = store.strings.length;
    store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
    parts.push(makeStrPh(id));
  }
  return parts.join(" + ");
}
function maskPython(code, store, transformFExpr) {
  let out = "";
  let i = 0;
  const n = code.length;
  while (i < n) {
    const ch = code[i];
    if (ch === "#") {
      let j = i + 1;
      while (j < n && code[j] !== "\n") j++;
      const id = store.comments.length;
      store.comments.push(code.slice(i, j));
      out += makeCmtPh(id);
      i = j;
      continue;
    }
    let prefix = "";
    let quoteStart = i;
    if (/[fFrRbBuU]/.test(ch) && (i === 0 || !/[A-Za-z0-9_\u4e00-\u9fff]/.test(code[i - 1]))) {
      const two = code.slice(i, i + 2).toLowerCase();
      if ((two === "fr" || two === "rf" || two === "br" || two === "rb") && (code[i + 2] === '"' || code[i + 2] === "'")) {
        prefix = two;
        quoteStart = i + 2;
      } else if (code[i + 1] === '"' || code[i + 1] === "'") {
        prefix = ch.toLowerCase();
        quoteStart = i + 1;
      }
    }
    if (code[quoteStart] === '"' || code[quoteStart] === "'") {
      const quote = code[quoteStart];
      const isTriple = code[quoteStart + 1] === quote && code[quoteStart + 2] === quote;
      const isFString = prefix.includes("f");
      if (isTriple) {
        let j = quoteStart + 3;
        while (j < n) {
          if (code[j] === "\\" && j + 1 < n) {
            j += 2;
            continue;
          }
          if (code[j] === quote && code[j + 1] === quote && code[j + 2] === quote) {
            j += 3;
            break;
          }
          j++;
        }
        const bodyEnd = j >= quoteStart + 6 && code[j - 1] === quote && code[j - 2] === quote && code[j - 3] === quote ? j - 3 : j;
        const rawBody = code.slice(quoteStart + 3, bodyEnd);
        if (isFString && rawBody.includes("{")) {
          out += convertPythonFString(rawBody, store, transformFExpr);
        } else {
          const id = store.strings.length;
          store.strings.push(`"${escapeDoubleQuotedContent(rawBody)}"`);
          out += makeStrPh(id);
        }
        i = j;
        continue;
      } else {
        let j = quoteStart + 1;
        while (j < n) {
          if (code[j] === "\\" && j + 1 < n) {
            j += 2;
            continue;
          }
          if (code[j] === quote) {
            j++;
            break;
          }
          if (code[j] === "\n") {
            break;
          }
          j++;
        }
        const closed = j > quoteStart + 1 && code[j - 1] === quote;
        const rawBody = code.slice(quoteStart + 1, closed ? j - 1 : j);
        if (isFString && rawBody.includes("{")) {
          out += convertPythonFString(rawBody, store, transformFExpr);
        } else if (prefix) {
          const id = store.strings.length;
          const content = prefix.includes("r") ? escapeDoubleQuotedContent(rawBody.replace(/\\/g, "\\\\")) : escapeDoubleQuotedContent(rawBody);
          store.strings.push(`"${content}"`);
          out += makeStrPh(id);
        } else {
          const id = store.strings.length;
          store.strings.push(code.slice(quoteStart, j));
          out += makeStrPh(id);
        }
        i = j;
        continue;
      }
    }
    out += ch;
    i++;
  }
  return out;
}
function stripStringsAndCommentsForDetection(code) {
  let out = "";
  let i = 0;
  const n = code.length;
  while (i < n) {
    const ch = code[i];
    const next = i + 1 < n ? code[i + 1] : "";
    if (ch === "/" && next === "/") {
      while (i < n && code[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < n && !(code[i] === "*" && code[i + 1] === "/")) i++;
      i += 2;
      out += " ";
      continue;
    }
    if (ch === "#") {
      while (i < n && code[i] !== "\n") i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      const q = ch;
      if ((q === '"' || q === "'") && code[i + 1] === q && code[i + 2] === q) {
        i += 3;
        while (i < n && !(code[i] === q && code[i + 1] === q && code[i + 2] === q)) {
          if (code[i] === "\\") i++;
          i++;
        }
        i += 3;
      } else {
        i++;
        while (i < n && code[i] !== q && code[i] !== "\n") {
          if (code[i] === "\\") i++;
          i++;
        }
        if (i < n && code[i] === q) i++;
      }
      out += '""';
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}
function countMatches(text, re, cap = 5) {
  const matches = text.match(re);
  return matches ? Math.min(matches.length, cap) : 0;
}
function detectLanguage(code) {
  const normalized = code.replace(/\r\n?/g, "\n");
  const stripped = stripStringsAndCommentsForDetection(normalized);
  let pyScore = 0;
  let jsScore = 0;
  pyScore += countMatches(stripped, /^\s*(?:async\s+)?def\s+[A-Za-z_\u4e00-\u9fff]\w*\s*\(/gm, 4) * 5;
  pyScore += countMatches(stripped, /^\s*elif\b/gm, 4) * 5;
  pyScore += countMatches(stripped, /^\s*except\b/gm, 4) * 5;
  pyScore += countMatches(stripped, /^\s*from\s+[\w.]+\s+import\b/gm, 3) * 5;
  pyScore += countMatches(stripped, /\b__init__\b/g, 2) * 5;
  pyScore += countMatches(stripped, /\bself\./g, 4) * 4;
  pyScore += countMatches(stripped, /^\s*for\s+[A-Za-z_\u4e00-\u9fff]\w*\s+in\s+/gm, 4) * 4;
  pyScore += countMatches(
    stripped,
    /^\s*(?:if|elif|else|for|while|def|async\s+def|class|try|except|finally|with)\b[^\n]*:\s*$/gm,
    5
  ) * 4;
  pyScore += countMatches(stripped, /(?<!\.)\bprint\s*\(/g, 4) * 3;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:True|False|None)\b/g, 4) * 3;
  pyScore += countMatches(stripped, /^\s*raise\b/gm, 3) * 3;
  pyScore += countMatches(stripped, /^\s*pass\b/gm, 3) * 3;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:input|len|range)\s*\(/g, 4) * 2;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:and|or|not)\b/g, 4) * 2;
  pyScore += countMatches(normalized, /^\s*#/gm, 3) * 1;
  jsScore += countMatches(stripped, /\bfunction\s*[A-Za-z_$\u4e00-\u9fff]?\w*\s*\(/g, 4) * 5;
  jsScore += countMatches(stripped, /\b(?:const|let|var)\s+[A-Za-z_$[{\u4e00-\u9fff]/g, 5) * 5;
  jsScore += countMatches(stripped, /\bconsole\.log\s*\(/g, 4) * 5;
  jsScore += countMatches(stripped, /===|!==/g, 4) * 4;
  jsScore += countMatches(stripped, /=>/g, 4) * 4;
  jsScore += countMatches(stripped, /\belse\s+if\b/g, 4) * 4;
  jsScore += countMatches(stripped, /^\s*export\s+(?:default\s+|const\s+|let\s+|var\s+|function\s+|async\s+|class\s+)/gm, 3) * 4;
  jsScore += countMatches(stripped, /^\s*import\s+.+\s+from\s+/gm, 3) * 4;
  jsScore += countMatches(stripped, /&&|\|\|/g, 4) * 3;
  jsScore += countMatches(stripped, /\bthis\./g, 4) * 3;
  jsScore += countMatches(stripped, /\b(?:catch|throw)\b/g, 4) * 3;
  jsScore += countMatches(stripped, /\{\s*$|^\s*\}/gm, 5) * 3;
  jsScore += countMatches(stripped, /;\s*$/gm, 5) * 2;
  jsScore += countMatches(stripped, /(?<!\.)\b(?:true|false|null|undefined)\b/g, 4) * 2;
  jsScore += countMatches(stripped, /\bnew\s+[A-Za-z_$\u4e00-\u9fff]/g, 3) * 2;
  jsScore += countMatches(normalized, /^\s*\/\//gm, 3) * 2;
  return pyScore > jsScore ? "py" : "js";
}
function splitTrailingComment(line) {
  const m = line.match(/([ \t]*(?:\uE000C\d+\uE001[ \t]*)+)$/);
  if (m && m.index !== void 0) {
    return {
      codePart: line.slice(0, m.index),
      commentPart: m[1]
    };
  }
  return { codePart: line, commentPart: "" };
}
function transformJsForLoops(code) {
  const forRe = /\bfor\s*\(/g;
  let result = "";
  let lastIndex = 0;
  let match;
  while ((match = forRe.exec(code)) !== null) {
    const startIdx = match.index;
    const openParenIdx = forRe.lastIndex - 1;
    let depth = 1;
    let i = openParenIdx + 1;
    while (i < code.length && depth > 0) {
      if (code[i] === "(") depth++;
      else if (code[i] === ")") depth--;
      i++;
    }
    if (depth !== 0) {
      continue;
    }
    const inner = code.slice(openParenIdx + 1, i - 1).trim();
    const ofMatch = inner.match(
      /^(?:(?:let|const|var)\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s+of\s+([\s\S]+)$/
    );
    if (ofMatch) {
      result += code.slice(lastIndex, startIdx);
      result += `\u66FC\u6CE2 ${ofMatch[1]} \u5728 ${ofMatch[2].trim()}`;
      lastIndex = i;
      forRe.lastIndex = i;
      continue;
    }
    const countMatch = inner.match(
      /^(?:(?:let|const|var)\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*=\s*([^;]+);\s*([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*<\s*([^;]+);\s*(.+)$/
    );
    if (countMatch && countMatch[1] === countMatch[3]) {
      const v = countMatch[1];
      const startExpr = countMatch[2].trim();
      const endExpr = countMatch[4].trim();
      const step = countMatch[5].trim();
      const isStepOne = step === `${v}++` || step === `++${v}` || new RegExp(`^${v}\\s*\\+=\\s*1$`).test(step) || new RegExp(`^${v}\\s*=\\s*${v}\\s*\\+\\s*1$`).test(step);
      if (isStepOne) {
        result += code.slice(lastIndex, startIdx);
        result += `\u66FC\u6CE2 ${v} \u5728 \u8303\u56F4(${startExpr}, ${endExpr})`;
        lastIndex = i;
        forRe.lastIndex = i;
        continue;
      }
    }
  }
  result += code.slice(lastIndex);
  return result;
}
function transformJsImports(line) {
  const named = line.match(
    /^(\s*)import\s*\{([^}]+)\}\s*from\s*(\uE000S\d+\uE001)\s*;?\s*$/
  );
  if (named) {
    return `${named[1]}\u767D\u5AD6 ${named[3]} \u7684 ${named[2].trim()} \u55B5`;
  }
  const defImp = line.match(
    /^(\s*)import\s+([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s+from\s+(\uE000S\d+\uE001)\s*;?\s*$/
  );
  if (defImp) {
    return `${defImp[1]}\u5357\u5317\u7EFF\u8C46 ${defImp[3]} \u53EB ${defImp[2]} \u55B5`;
  }
  return line;
}
function replaceJsTokens(code) {
  let s = code;
  s = transformJsForLoops(s);
  s = s.replace(/\bconsole\.log\s*\(/g, "\u5927\u767D\u996D(");
  s = s.replace(/(?<!\.)\bprompt\s*\(/g, "\u8C46\u5305(");
  s = s.replace(/(?<!\.)\bthrow\s+new\s+Error\s*\(/g, "\u54C8\u6C14(");
  s = s.replace(/(?<!\.)\basync\s+function\b/g, "\u53CD\u91CD\u529B \u5927\u80A5\u9C7C");
  s = s.replace(/(?<!\.)\belse\s+if\b/g, "\u963F\u897F\u5676 \u5982\u679C");
  s = s.replace(/(?<!\.)\bexport\s+default\b/g, "\u5F00\u6E90\u83E9\u8428");
  s = s.replace(/!==/g, "!=");
  s = s.replace(/[ \t]*(?<![!=<>])===?(?!=)[ \t]*/g, " \u6781\u5176 ");
  s = s.replace(/[ \t]*&&[ \t]*/g, " \u5E76\u4E14 ");
  s = s.replace(/[ \t]*\|\|[ \t]*/g, " \u6216\u8005 ");
  s = s.replace(/\b([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)\s*\+\+/g, "$1 += 1");
  s = s.replace(/\b([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)\s*--/g, "$1 -= 1");
  s = s.replace(/\+\+\s*([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)/g, "$1 += 1");
  s = s.replace(/--\s*([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)/g, "$1 -= 1");
  s = s.replace(/(?<!\.)\bfunction\b/g, "\u5927\u80A5\u9C7C");
  s = s.replace(/(?<!\.)\b(?:let|const|var)\b/g, "\u54C8\u57FA\u7C73");
  s = s.replace(/(?<!\.)\bwhile\b/g, "\u66FC\u6CE2");
  s = s.replace(/(?<!\.)\breturn\b/g, "\u6211\u53BB\u5403\u996D\u4E86");
  s = s.replace(/(?<!\.)\belse\b/g, "\u963F\u897F\u5676");
  s = s.replace(/(?<!\.)\bif\b/g, "\u5982\u679C");
  s = s.replace(/(?<!\.)\btrue\b/g, "\u6EE1\u8840");
  s = s.replace(/(?<!\.)\bfalse\b/g, "\u5E7B\u89C9");
  s = s.replace(/(?<!\.)\b(?:null|undefined)\b/g, "\u7A7A\u7897");
  s = s.replace(/(?<!\.)\bcontinue\b/g, "\u6478\u9C7C");
  s = s.replace(/(?<!\.)\bbreak\b/g, "\u5403\u9971\u4E86");
  s = s.replace(/(?<!\.)\bclass\b/g, "\u54E6\u9CB8\u9CB8");
  s = s.replace(/(?<!\.)\bextends\b/g, "\u7EE7\u627F");
  s = s.replace(/(?<!\.)\bconstructor\s*\(/g, "\u5927\u80A5\u9C7C \u521D\u59CB\u5316(");
  s = s.replace(/(?<!\.)\bthis\./g, "\u672C\u9CB8.");
  s = s.replace(/(?<!\.)\bthis\b/g, "\u672C\u9CB8");
  s = s.replace(/(?<!\.)\bnew\b/g, "\u65B0\u5EFA");
  s = s.replace(/(?<!\.)\btry\b/g, "\u55EF\u7528\u6237");
  s = s.replace(/(?<!\.)\bcatch\b/g, "\u5317\u7F8E\u5927\u8C46\u5305");
  s = s.replace(/(?<!\.)\bfinally\b/g, "\u5DF2\u6DF1\u5EA6\u601D\u8003");
  s = s.replace(/(?<!\.)\bthrow\b/g, "\u54C8\u6C14");
  s = s.replace(/(?<!\.)\bawait\b/g, "\u538B\u5E93\u4E43\u9C81");
  s = s.replace(/(?<!\.)\basync\b/g, "\u53CD\u91CD\u529B");
  s = s.replace(/(?<!\.)\bexport\b/g, "\u5F00\u6E90\u83E9\u8428");
  return s;
}
var JS_METHOD_SKIP_NAMES = /* @__PURE__ */ new Set([
  "if",
  "else",
  "for",
  "while",
  "switch",
  "catch",
  "try",
  "finally",
  "return",
  "function",
  "constructor",
  "\u5982\u679C",
  "\u963F\u897F\u5676",
  "\u66FC\u6CE2",
  "\u5317\u7F8E\u5927\u8C46\u5305",
  "\u55EF\u7528\u6237",
  "\u5DF2\u6DF1\u5EA6\u601D\u8003",
  "\u5927\u80A5\u9C7C",
  "\u6211\u53BB\u5403\u996D\u4E86"
]);
function classifyOpeningBrace(prefixBeforeBrace) {
  const trimmed = prefixBeforeBrace.trimEnd();
  if (/(?:^|\s)哦鲸鲸\s+/.test(trimmed)) {
    return "class";
  }
  if (trimmed.endsWith("=>")) {
    return "block";
  }
  if (/[=([,:?+]$/.test(trimmed) || /(?:^|\s)(?:我去吃饭了|哈气)$/.test(trimmed)) {
    return "object";
  }
  return "block";
}
function replaceSemicolonsOutsideParens(line, startParenDepth) {
  let out = "";
  let pDepth = startParenDepth;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "(") pDepth++;
    else if (ch === ")") pDepth = Math.max(0, pDepth - 1);
    if (ch === ";" && pDepth === 0) {
      out = out.replace(/[ \t]+$/, "");
      out += " \u55B5";
    } else {
      out += ch;
    }
  }
  return out;
}
function shouldAppendMiaoJS(codePart, parenDepthAfter, bracketDepthAfter, topBraceBefore, topBraceAfter) {
  const trimmed = codePart.trim();
  if (!trimmed) return false;
  if (parenDepthAfter > 0 || bracketDepthAfter > 0) return false;
  if (topBraceBefore === "object" && topBraceAfter === "object") return false;
  if (topBraceBefore === "class" && topBraceAfter === "class") return false;
  if (trimmed.endsWith("\u55B5")) return false;
  if (/[{,([\]:]$/.test(trimmed)) return false;
  if (trimmed.endsWith("=>")) return false;
  if (/(?:\+|-|\*|\/|%|=|\?|\.|并且|或者|极其)$/.test(trimmed)) return false;
  if (trimmed.endsWith("}")) {
    if (topBraceBefore === "object" && topBraceAfter !== "object") {
      return true;
    }
    const opensAndClosesObject = /^(?:开源菩萨\s+)?(?:哈基米\s+|我去吃饭了\s+)/.test(trimmed) && trimmed.includes("{") && topBraceBefore === topBraceAfter;
    if (!opensAndClosesObject) {
      return false;
    }
  }
  return true;
}
function hakimifyJS(jsCode) {
  const normalized = jsCode.replace(/\r\n?/g, "\n");
  if (!normalized.trim()) {
    return HEADER_COMMENT;
  }
  const store = { strings: [], comments: [] };
  const masked = maskJS(normalized, store, (expr) => replaceJsTokens(expr));
  const transformedWhole = replaceJsTokens(masked);
  const lines = transformedWhole.split("\n");
  const outLines = [];
  const braceStack = [];
  let parenDepth = 0;
  let bracketDepth = 0;
  for (const rawLine of lines) {
    const { codePart: rawCodePart, commentPart } = splitTrailingComment(rawLine);
    let codePart = transformJsImports(rawCodePart);
    const topBraceBefore = braceStack[braceStack.length - 1];
    if (topBraceBefore === "class" && parenDepth === 0 && bracketDepth === 0) {
      const methodMatch = codePart.match(
        /^(\s*)(?:static\s+)?(反重力\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*\(/
      );
      if (methodMatch && !JS_METHOD_SKIP_NAMES.has(methodMatch[3])) {
        const indent = methodMatch[1];
        const asyncPrefix = methodMatch[2] ?? "";
        const methodName = methodMatch[3];
        const rest = codePart.slice(methodMatch[0].length);
        codePart = `${indent}${asyncPrefix}\u5927\u80A5\u9C7C ${methodName}(${rest}`;
      }
    }
    const hadSemicolon = codePart.includes(";");
    if (hadSemicolon) {
      codePart = replaceSemicolonsOutsideParens(codePart, parenDepth);
    }
    for (let i = 0; i < codePart.length; i++) {
      const ch = codePart[i];
      if (ch === "(") parenDepth++;
      else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === "[") bracketDepth++;
      else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);
      else if (ch === "{") {
        const kind = classifyOpeningBrace(codePart.slice(0, i));
        braceStack.push(kind);
      } else if (ch === "}") {
        braceStack.pop();
      }
    }
    const topBraceAfter = braceStack[braceStack.length - 1];
    if (shouldAppendMiaoJS(
      codePart,
      parenDepth,
      bracketDepth,
      topBraceBefore,
      topBraceAfter
    )) {
      codePart = `${codePart.trimEnd()} \u55B5`;
    }
    let finalLine = restorePlaceholders(codePart + commentPart, store);
    finalLine = finalLine.replace(
      /^(\s*)(南北绿豆|白嫖)\s+["']([^"']+)["']/,
      "$1$2 $3"
    );
    outLines.push(finalLine);
  }
  return `${HEADER_COMMENT}
${outLines.join("\n")}`;
}
function expandLeadingIndent(line) {
  let i = 0;
  let indent = 0;
  while (i < line.length && (line[i] === " " || line[i] === "	")) {
    if (line[i] === "	") {
      indent += 4 - indent % 4;
    } else {
      indent += 1;
    }
    i++;
  }
  return {
    indent,
    indentStr: " ".repeat(indent),
    content: line.slice(i)
  };
}
function findTopLevelColon(text) {
  let p = 0;
  let b = 0;
  let c = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(") p++;
    else if (ch === ")") p = Math.max(0, p - 1);
    else if (ch === "[") b++;
    else if (ch === "]") b = Math.max(0, b - 1);
    else if (ch === "{") c++;
    else if (ch === "}") c = Math.max(0, c - 1);
    else if (ch === ":" && p === 0 && b === 0 && c === 0) {
      return i;
    }
  }
  return -1;
}
function countDelimiterDelta(text) {
  let delta = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(" || ch === "[" || ch === "{") delta++;
    else if (ch === ")" || ch === "]" || ch === "}") delta--;
  }
  return delta;
}
function isWrappedInSingleParens(expr) {
  const t = expr.trim();
  if (!t.startsWith("(") || !t.endsWith(")")) return false;
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === "(") depth++;
    else if (t[i] === ")") {
      depth--;
      if (depth === 0 && i < t.length - 1) return false;
    }
  }
  return depth === 0;
}
function extractParamNames(rawParams) {
  const names = [];
  let depth = 0;
  let start = 0;
  const parts = [];
  for (let i = 0; i < rawParams.length; i++) {
    const ch = rawParams[i];
    if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      parts.push(rawParams.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(rawParams.slice(start));
  for (const part of parts) {
    const cleaned = part.trim().replace(/^\*+/, "");
    const m = cleaned.match(/^([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)/);
    if (m) names.push(m[1]);
  }
  return names;
}
function stripParamTypeAnnotations(rawParams) {
  let depth = 0;
  let start = 0;
  const parts = [];
  for (let i = 0; i < rawParams.length; i++) {
    const ch = rawParams[i];
    if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      parts.push(rawParams.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(rawParams.slice(start));
  return parts.map((p) => {
    const trimmed = p.trim();
    if (!trimmed) return "";
    const eqIdx = trimmed.indexOf("=");
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx !== -1 && (eqIdx === -1 || colonIdx < eqIdx)) {
      const namePart = trimmed.slice(0, colonIdx).trim();
      const defaultPart = eqIdx !== -1 ? ` ${trimmed.slice(eqIdx).trim()}` : "";
      return namePart + defaultPart;
    }
    return trimmed;
  }).filter((p) => p.length > 0).join(", ");
}
function transformPyExpr(expr, definedClasses) {
  let s = expr;
  s = s.replace(/(?<!\.)\bprint\s*\(/g, "\u5927\u767D\u996D(");
  s = s.replace(/(?<!\.)\binput\s*\(/g, "\u8C46\u5305(");
  s = s.replace(/(?<!\.)\blen\s*\(/g, "\u80D6\u5B9D\u5B9D(");
  s = s.replace(/(?<!\.)\brange\s*\(/g, "\u8303\u56F4(");
  s = s.replace(/(?<!\.)\bself\./g, "\u672C\u9CB8.");
  s = s.replace(/(?<!\.)\bself\b/g, "\u672C\u9CB8");
  s = s.replace(
    /([A-Za-z0-9_)\]\u4e00-\u9fff]+)[ \t]*\/\/[ \t]*([A-Za-z0-9_([\u4e00-\u9fff]+)/g,
    "Math.floor($1 / $2)"
  );
  s = s.replace(/[ \t]*\bis\s+not\b[ \t]*/g, " != ");
  s = s.replace(/[ \t]*\bis\b[ \t]*/g, " \u6781\u5176 ");
  s = s.replace(/[ \t]*(?<![!=<>])==(?!=)[ \t]*/g, " \u6781\u5176 ");
  s = s.replace(/[ \t]*(?<!\.)\band\b[ \t]*/g, " \u5E76\u4E14 ");
  s = s.replace(/[ \t]*(?<!\.)\bor\b[ \t]*/g, " \u6216\u8005 ");
  s = s.replace(/(?<!\.)\bnot\s*\(/g, "\u53CD\u91CD\u529B (");
  s = s.replace(/(?<!\.)\bnot\b/g, "\u53CD\u91CD\u529B");
  s = s.replace(/(?<!\.)\bawait\b/g, "\u538B\u5E93\u4E43\u9C81");
  s = s.replace(/(?<!\.)\bTrue\b/g, "\u6EE1\u8840");
  s = s.replace(/(?<!\.)\bFalse\b/g, "\u5E7B\u89C9");
  s = s.replace(/(?<!\.)\bNone\b/g, "\u7A7A\u7897");
  if (definedClasses.size > 0) {
    for (const clsName of definedClasses) {
      const re = new RegExp(`(?<![.\\w\\u4e00-\\u9fff])(?<!\u65B0\u5EFA\\s)(?<!\u54E6\u9CB8\u9CB8\\s)(?<!\u7EE7\u627F\\s)(?<!\u5927\u80A5\u9C7C\\s)${clsName}\\s*\\(`, "g");
      s = s.replace(re, `\u65B0\u5EFA ${clsName}(`);
    }
  }
  return s;
}
function isVarDeclaredInScopes(name, rootVars, blockStack) {
  if (rootVars.has(name)) return true;
  for (let i = blockStack.length - 1; i >= 0; i--) {
    if (blockStack[i].declaredVars.has(name)) return true;
  }
  return false;
}
function declareVarInCurrentScope(name, rootVars, blockStack) {
  if (blockStack.length > 0) {
    blockStack[blockStack.length - 1].declaredVars.add(name);
  } else {
    rootVars.add(name);
  }
}
function transformPySimpleStmt(stmt, definedClasses, rootVars, blockStack, isContinuation, endsIncomplete) {
  const trimmed = stmt.trim();
  if (!trimmed) return "";
  const fromImp = trimmed.match(
    /^from\s+([A-Za-z0-9_.\u4e00-\u9fff]+)\s+import\s+(.+)$/
  );
  if (fromImp) {
    const members = fromImp[2].trim();
    for (const m of members.split(",")) {
      const alias = m.trim().split(/\s+as\s+/);
      const localName = (alias[1] ?? alias[0]).trim();
      if (/^[A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*$/.test(localName)) {
        declareVarInCurrentScope(localName, rootVars, blockStack);
      }
    }
    return `\u767D\u5AD6 ${fromImp[1]} \u7684 ${members} \u55B5`;
  }
  const imp = trimmed.match(
    /^import\s+([A-Za-z0-9_.\u4e00-\u9fff]+)(?:\s+as\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*))?$/
  );
  if (imp) {
    const mod = imp[1];
    const alias = imp[2];
    declareVarInCurrentScope(alias ?? mod.split(".")[0], rootVars, blockStack);
    return alias ? `\u5357\u5317\u7EFF\u8C46 ${mod} \u53EB ${alias} \u55B5` : `\u5357\u5317\u7EFF\u8C46 ${mod} \u55B5`;
  }
  const ret = trimmed.match(/^return(?:\s+([\s\S]+))?$/);
  if (ret) {
    const suffix = endsIncomplete ? "" : " \u55B5";
    if (ret[1]) {
      return `\u6211\u53BB\u5403\u996D\u4E86 ${transformPyExpr(ret[1], definedClasses)}${suffix}`;
    }
    return `\u6211\u53BB\u5403\u996D\u4E86${suffix}`;
  }
  if (trimmed === "continue" || trimmed === "pass") {
    return "\u6478\u9C7C \u55B5";
  }
  if (trimmed === "break") {
    return "\u5403\u9971\u4E86 \u55B5";
  }
  const raiseExc = trimmed.match(
    /^raise\s+(?:Exception|ValueError|TypeError|RuntimeError|KeyError|IndexError|Error)\s*\(([\s\S]*)\)$/
  );
  if (raiseExc) {
    return `\u54C8\u6C14(${transformPyExpr(raiseExc[1], definedClasses)})${endsIncomplete ? "" : " \u55B5"}`;
  }
  const raiseAny = trimmed.match(/^raise(?:\s+([\s\S]+))?$/);
  if (raiseAny) {
    const suffix = endsIncomplete ? "" : " \u55B5";
    if (raiseAny[1]) {
      return `\u54C8\u6C14 ${transformPyExpr(raiseAny[1], definedClasses)}${suffix}`;
    }
    return `\u54C8\u6C14("\u5F02\u5E38")${suffix}`;
  }
  if (!isContinuation && trimmed.startsWith("@")) {
    return `# ${trimmed}`;
  }
  if (!isContinuation) {
    const assignMatch = trimmed.match(
      /^([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)(?:\s*:\s*[^=+\-*/]+)?\s*=(?!=)\s*([\s\S]*)$/
    );
    if (assignMatch) {
      const varName = assignMatch[1];
      const rhs = transformPyExpr(assignMatch[2], definedClasses);
      const alreadyDeclared = isVarDeclaredInScopes(varName, rootVars, blockStack);
      const suffix = endsIncomplete ? "" : " \u55B5";
      if (!alreadyDeclared) {
        declareVarInCurrentScope(varName, rootVars, blockStack);
        return `\u54C8\u57FA\u7C73 ${varName} = ${rhs}${suffix}`;
      }
      return `${varName} = ${rhs}${suffix}`;
    }
  }
  const transformed = transformPyExpr(trimmed, definedClasses);
  if (isContinuation && endsIncomplete) {
    return transformed;
  }
  if (endsIncomplete) {
    return transformed;
  }
  return `${transformed} \u55B5`;
}
function hakimifyPython(pyCode) {
  const normalized = pyCode.replace(/\r\n?/g, "\n");
  if (!normalized.trim()) {
    return HEADER_COMMENT;
  }
  const definedClasses = /* @__PURE__ */ new Set();
  const classScanRe = /^\s*class\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\b/gm;
  let cm;
  while ((cm = classScanRe.exec(normalized)) !== null) {
    definedClasses.add(cm[1]);
  }
  const store = { strings: [], comments: [] };
  const masked = maskPython(
    normalized,
    store,
    (expr) => transformPyExpr(expr, definedClasses)
  );
  const lines = masked.split("\n");
  const outLines = [];
  const blockStack = [];
  const rootVars = /* @__PURE__ */ new Set();
  let pendingTrivia = [];
  const flushTrivia = () => {
    for (const item of pendingTrivia) {
      outLines.push(item.text);
    }
    pendingTrivia = [];
  };
  let openDelimiters = 0;
  for (const rawLine of lines) {
    const { indent, indentStr, content } = expandLeadingIndent(rawLine);
    const { codePart, commentPart } = splitTrailingComment(content);
    const trimmedCode = codePart.trim();
    if (!trimmedCode) {
      const restored = restorePlaceholders(rawLine, store);
      if (openDelimiters > 0) {
        outLines.push(restored);
      } else {
        pendingTrivia.push({
          indent,
          isBlank: commentPart.trim().length === 0,
          text: restored
        });
      }
      continue;
    }
    if (openDelimiters > 0) {
      openDelimiters = Math.max(0, openDelimiters + countDelimiterDelta(trimmedCode));
      const endsIncomplete2 = openDelimiters > 0 || trimmedCode.endsWith("\\");
      const cleaned2 = trimmedCode.replace(/\\$/, "").trimEnd();
      const stmtOut2 = transformPySimpleStmt(
        cleaned2,
        definedClasses,
        rootVars,
        blockStack,
        true,
        endsIncomplete2
      );
      outLines.push(restorePlaceholders(`${indentStr}${stmtOut2}${commentPart}`, store));
      continue;
    }
    const isClauseContinuation = /^(?:elif\b|else\s*:|except\b|finally\s*:)/.test(
      trimmedCode
    );
    const closeBlocks = () => {
      while (blockStack.length > 0) {
        const top = blockStack[blockStack.length - 1];
        if (top.indent > indent) {
          blockStack.pop();
          outLines.push(`${" ".repeat(top.indent)}}`);
        } else if (!isClauseContinuation && top.indent === indent) {
          blockStack.pop();
          outLines.push(`${" ".repeat(top.indent)}}`);
        } else {
          break;
        }
      }
    };
    const willCloseAny = blockStack.length > 0 && (blockStack[blockStack.length - 1].indent > indent || !isClauseContinuation && blockStack[blockStack.length - 1].indent === indent);
    if (willCloseAny) {
      const topIndent = blockStack[blockStack.length - 1].indent;
      const insideTrivia = [];
      const outsideTrivia = [];
      let switchedToOutside = false;
      for (const t of pendingTrivia) {
        if (!switchedToOutside && !t.isBlank && t.indent > topIndent) {
          insideTrivia.push(t);
        } else {
          switchedToOutside = true;
          outsideTrivia.push(t);
        }
      }
      for (const t of insideTrivia) outLines.push(t.text);
      closeBlocks();
      for (const t of outsideTrivia) outLines.push(t.text);
      pendingTrivia = [];
    } else {
      flushTrivia();
    }
    let closedClausePrefix = "";
    if (isClauseContinuation && blockStack.length > 0 && blockStack[blockStack.length - 1].indent === indent) {
      blockStack.pop();
      closedClausePrefix = "} ";
    }
    const colonIdx = findTopLevelColon(trimmedCode);
    const isBlockKeyword = /^(?:async\s+def\b|def\b|class\b|if\b|elif\b|else\b|for\b|while\b|try\b|except\b|finally\b)/.test(
      trimmedCode
    );
    if (isBlockKeyword && colonIdx !== -1) {
      const header = trimmedCode.slice(0, colonIdx).trim();
      const inlineBody = trimmedCode.slice(colonIdx + 1).trim();
      let hakimiHeader = "";
      let blockKind = "other";
      const initialVars = /* @__PURE__ */ new Set();
      const classMatch = header.match(
        /^class\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)(?:\s*\(([^)]*)\))?$/
      );
      if (classMatch) {
        const clsName = classMatch[1];
        const baseRaw = classMatch[2]?.trim() ?? "";
        const baseName = baseRaw.split(",")[0]?.trim() ?? "";
        declareVarInCurrentScope(clsName, rootVars, blockStack);
        if (baseName && baseName !== "object") {
          hakimiHeader = `\u54E6\u9CB8\u9CB8 ${clsName} \u7EE7\u627F ${baseName} {`;
        } else {
          hakimiHeader = `\u54E6\u9CB8\u9CB8 ${clsName} {`;
        }
        blockKind = "class";
      }
      const defMatch = !hakimiHeader && header.match(
        /^(async\s+)?def\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\s*\(([\s\S]*)\)(?:\s*->[\s\S]+)?$/
      );
      if (defMatch) {
        const isAsync = Boolean(defMatch[1]);
        const rawFnName = defMatch[2];
        let rawParams = defMatch[3];
        const inClass = blockStack.length > 0 && blockStack[blockStack.length - 1].kind === "class";
        const fnName = rawFnName === "__init__" ? "\u521D\u59CB\u5316" : rawFnName;
        if (inClass || rawFnName === "__init__") {
          rawParams = rawParams.replace(/^\s*self\b(?:\s*:\s*[^,]+)?\s*(?:,\s*)?/, "");
        }
        const cleanedParams = stripParamTypeAnnotations(rawParams);
        for (const p of extractParamNames(cleanedParams)) {
          initialVars.add(p);
        }
        const transformedParams = transformPyExpr(cleanedParams, definedClasses);
        if (!inClass) {
          declareVarInCurrentScope(fnName, rootVars, blockStack);
        }
        const prefix = isAsync ? "\u53CD\u91CD\u529B \u5927\u80A5\u9C7C" : "\u5927\u80A5\u9C7C";
        hakimiHeader = `${prefix} ${fnName}(${transformedParams}) {`;
        blockKind = "def";
      }
      const forMatch = !hakimiHeader && header.match(
        /^for\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\s+in\s+([\s\S]+)$/
      );
      if (forMatch) {
        const loopVar = forMatch[1];
        const iterable = transformPyExpr(forMatch[2].trim(), definedClasses);
        initialVars.add(loopVar);
        hakimiHeader = `\u66FC\u6CE2 ${loopVar} \u5728 ${iterable} {`;
        blockKind = "loop";
      }
      const whileMatch = !hakimiHeader && header.match(/^while\s+([\s\S]+)$/);
      if (whileMatch) {
        const cond = transformPyExpr(whileMatch[1].trim(), definedClasses);
        const wrapped = isWrappedInSingleParens(cond) ? cond : `(${cond})`;
        hakimiHeader = `\u66FC\u6CE2 ${wrapped} {`;
        blockKind = "loop";
      }
      const ifMatch = !hakimiHeader && header.match(/^if\s+([\s\S]+)$/);
      if (ifMatch) {
        const cond = transformPyExpr(ifMatch[1].trim(), definedClasses);
        hakimiHeader = `\u5982\u679C ${cond} {`;
        blockKind = "if";
      }
      const elifMatch = !hakimiHeader && header.match(/^elif\s+([\s\S]+)$/);
      if (elifMatch) {
        const cond = transformPyExpr(elifMatch[1].trim(), definedClasses);
        hakimiHeader = `${closedClausePrefix}\u963F\u897F\u5676 \u5982\u679C ${cond} {`;
        blockKind = "elif";
      }
      if (!hakimiHeader && header === "else") {
        hakimiHeader = `${closedClausePrefix}\u963F\u897F\u5676 {`;
        blockKind = "else";
      }
      if (!hakimiHeader && header === "try") {
        hakimiHeader = "\u55EF\u7528\u6237 {";
        blockKind = "try";
      }
      const exceptMatch = !hakimiHeader && header.match(/^except(?:\s+([\s\S]+))?$/);
      if (exceptMatch) {
        let errVar = "\u9519\u8BEF";
        const spec = exceptMatch[1]?.trim();
        if (spec) {
          const asMatch = spec.match(/\bas\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)$/);
          if (asMatch) {
            errVar = asMatch[1];
          } else if (/^[A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*$/.test(spec)) {
            errVar = spec;
          }
        }
        initialVars.add(errVar);
        hakimiHeader = `${closedClausePrefix}\u5317\u7F8E\u5927\u8C46\u5305 (${errVar}) {`;
        blockKind = "except";
      }
      if (!hakimiHeader && header === "finally") {
        hakimiHeader = `${closedClausePrefix}\u5DF2\u6DF1\u5EA6\u601D\u8003 {`;
        blockKind = "finally";
      }
      if (hakimiHeader) {
        if (inlineBody) {
          const tempBlock = { indent, kind: blockKind, declaredVars: initialVars };
          blockStack.push(tempBlock);
          const bodyStmt = transformPySimpleStmt(
            inlineBody,
            definedClasses,
            rootVars,
            blockStack,
            false,
            false
          );
          blockStack.pop();
          outLines.push(
            restorePlaceholders(
              `${indentStr}${hakimiHeader} ${bodyStmt} }${commentPart}`,
              store
            )
          );
        } else {
          blockStack.push({ indent, kind: blockKind, declaredVars: initialVars });
          outLines.push(
            restorePlaceholders(`${indentStr}${hakimiHeader}${commentPart}`, store)
          );
        }
        continue;
      }
    }
    openDelimiters = Math.max(0, openDelimiters + countDelimiterDelta(trimmedCode));
    const endsIncomplete = openDelimiters > 0 || trimmedCode.endsWith("\\");
    const cleaned = trimmedCode.replace(/\\$/, "").trimEnd();
    const stmtOut = transformPySimpleStmt(
      cleaned,
      definedClasses,
      rootVars,
      blockStack,
      false,
      endsIncomplete
    );
    outLines.push(restorePlaceholders(`${indentStr}${stmtOut}${commentPart}`, store));
  }
  if (blockStack.length > 0) {
    const trailingOutside = [];
    for (const t of pendingTrivia) {
      if (!t.isBlank && t.indent > blockStack[blockStack.length - 1].indent) {
        outLines.push(t.text);
      } else {
        trailingOutside.push(t);
      }
    }
    while (blockStack.length > 0) {
      const top = blockStack.pop();
      outLines.push(`${" ".repeat(top.indent)}}`);
    }
    for (const t of trailingOutside) {
      if (!t.isBlank) outLines.push(t.text);
    }
    pendingTrivia = [];
  } else {
    while (pendingTrivia.length > 0 && pendingTrivia[pendingTrivia.length - 1].isBlank) {
      pendingTrivia.pop();
    }
    flushTrivia();
  }
  return `${HEADER_COMMENT}
${outLines.join("\n")}`;
}
function hakimify(code, lang = "auto") {
  const detectedLang = lang === "auto" ? detectLanguage(code) : lang;
  const hakimiCode = detectedLang === "py" ? hakimifyPython(code) : hakimifyJS(code);
  return { hakimiCode, detectedLang };
}

// src/types/diagnostics.ts
var HakimiError = class extends Error {
  diagnostic;
  constructor(diagnostic) {
    super(formatDiagnostic(diagnostic));
    this.name = "HakimiError";
    this.diagnostic = diagnostic;
  }
};
var PERSONA_EMOJI = {
  "\u732B\u5FB7\u5B66\u9662": "\u{1F431}",
  "\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9": "\u{1F41F}",
  "\u70BC\u4E39\u70B8\u7089": "\u{1F525}",
  "\u5403429\u4E86": "\u{1F6A8}",
  "\u514B\u5A18\u62D2\u7EDD\u6587\u5B66": "\u{1F380}",
  "\u670D\u52A1\u5668\u7E41\u5FD9": "\u{1F35A}",
  "\u5706\u5934\u8004\u800B\u66B4\u8D70": "\u{1F63E}",
  "\u5317\u7F8E\u5927\u8C46\u5305": "\u{1F647}",
  "\u54C8\u57FA\u7C73\u6291\u90C1\u4E86": "\u{1F62D}"
};
function formatDiagnostic(diag, source) {
  const emoji = PERSONA_EMOJI[diag.persona] ?? "\u{1F431}";
  const loc = diag.span ? `\u7B2C ${diag.span.start.line} \u884C\u7B2C ${diag.span.start.column} \u5217` : "";
  const header = `${emoji} [${diag.persona}${diag.code ? ` ${diag.code}` : ""}]${loc ? ` (${loc})` : ""} ${diag.message}`;
  const lines = [header];
  if (source && diag.span) {
    const srcLines = source.split(/\r?\n/);
    const lineText = srcLines[diag.span.start.line - 1];
    if (lineText !== void 0) {
      lines.push(`   ${diag.span.start.line} | ${lineText}`);
      const pad = " ".repeat(Math.max(0, String(diag.span.start.line).length + 3 + diag.span.start.column - 1));
      lines.push(`${pad}^`);
    }
  }
  if (diag.hint) {
    lines.push(`   \u{1F4A1} \u63D0\u793A\uFF1A${diag.hint}`);
  }
  return lines.join("\n");
}

// src/runtime/stdlib.ts
function cyberFortune(a, b) {
  if (a === void 0 && b === void 0) {
    return Math.random();
  }
  if (Array.isArray(a)) {
    if (a.length === 0) return null;
    return a[Math.floor(Math.random() * a.length)];
  }
  if (a !== void 0 && b !== void 0) {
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
  if (typeof a === "number" && Number.isFinite(a)) {
    const bound = Math.floor(a);
    if (bound <= 0) return 0;
    return Math.floor(Math.random() * bound);
  }
  if (typeof a === "string") {
    const chars = Array.from(a);
    if (chars.length === 0) return null;
    return chars[Math.floor(Math.random() * chars.length)];
  }
  return Math.random();
}
function deepClone(value, seen = /* @__PURE__ */ new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (seen.has(value)) {
    return seen.get(value);
  }
  if (value instanceof Date) {
    return new Date(value.getTime());
  }
  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags);
  }
  if (value instanceof Map) {
    const mapCopy = /* @__PURE__ */ new Map();
    seen.set(value, mapCopy);
    for (const [k, v] of value.entries()) {
      mapCopy.set(deepClone(k, seen), deepClone(v, seen));
    }
    return mapCopy;
  }
  if (value instanceof Set) {
    const setCopy = /* @__PURE__ */ new Set();
    seen.set(value, setCopy);
    for (const v of value.values()) {
      setCopy.add(deepClone(v, seen));
    }
    return setCopy;
  }
  if (Array.isArray(value)) {
    const arrCopy = [];
    seen.set(value, arrCopy);
    for (let i = 0; i < value.length; i++) {
      arrCopy[i] = deepClone(value[i], seen);
    }
    return arrCopy;
  }
  const objCopy = {};
  seen.set(value, objCopy);
  for (const key of Object.keys(value)) {
    objCopy[key] = deepClone(value[key], seen);
  }
  return objCopy;
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
function formatDateTime(ts) {
  const date = ts === void 0 || ts === null ? /* @__PURE__ */ new Date() : ts instanceof Date ? ts : new Date(typeof ts === "number" || typeof ts === "string" ? ts : Number(ts));
  if (Number.isNaN(date.getTime())) {
    return "\u65E0\u6548\u65F6\u95F4";
  }
  const y = date.getFullYear();
  const m = pad2(date.getMonth() + 1);
  const d = pad2(date.getDate());
  const hh = pad2(date.getHours());
  const mm = pad2(date.getMinutes());
  const ss = pad2(date.getSeconds());
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}
function createStdlibModules(hooks) {
  const \u8D5B\u535A\u7B97\u547DFn = (a, b) => cyberFortune(a, b);
  const \u8D5B\u535A\u7B97\u547D = Object.assign(\u8D5B\u535A\u7B97\u547DFn, {
    \u62BD\u7B7E: cyberFortune,
    \u7B97\u4E00\u5366: cyberFortune,
    \u8D5B\u535A\u7B97\u547D: cyberFortune,
    \u5706\u5468\u7387: Math.PI,
    \u5F00\u65B9: (x) => Math.sqrt(Number(x)),
    \u7EDD\u5BF9\u503C: (x) => Math.abs(Number(x)),
    \u5411\u4E0B\u53D6\u6574: (x) => Math.floor(Number(x)),
    \u5411\u4E0A\u53D6\u6574: (x) => Math.ceil(Number(x)),
    \u56DB\u820D\u4E94\u5165: (x) => Math.round(Number(x)),
    \u6700\u5927: (...args) => Math.max(...args.map((v) => Number(v))),
    \u6700\u5C0F: (...args) => Math.min(...args.map((v) => Number(v))),
    \u6B21\u65B9: (base, exp) => Math.pow(Number(base), Number(exp))
  });
  const \u732B\u5FB7\u5B66\u9662 = {
    \u66FF\u6362: (s, from, to) => {
      const str = String(s);
      const replacement = String(to);
      if (from instanceof RegExp) {
        return str.replace(from, replacement);
      }
      return str.replaceAll(String(from), replacement);
    },
    \u5206\u5272: (s, sep) => {
      return String(s).split(sep === void 0 ? "" : String(sep));
    },
    \u62FC\u63A5: (arr, sep) => {
      const glue = sep === void 0 ? "" : String(sep);
      if (Array.isArray(arr)) {
        return arr.map((item) => item === null || item === void 0 ? "" : String(item)).join(glue);
      }
      return String(arr);
    },
    \u5305\u542B: (s, sub) => {
      return String(s).includes(String(sub));
    },
    \u53BB\u7A7A\u683C: (s) => {
      return String(s).trim();
    },
    \u53D8\u5927\u5199: (s) => {
      return String(s).toUpperCase();
    },
    \u53D8\u5C0F\u5199: (s) => {
      return String(s).toLowerCase();
    },
    \u6B63\u5219\u5339\u914D: (s, pattern) => {
      const str = String(s);
      let regex;
      try {
        regex = pattern instanceof RegExp ? new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`) : new RegExp(String(pattern), "g");
      } catch (err) {
        throw new HakimiError({
          severity: "error",
          persona: "\u732B\u5FB7\u5B66\u9662",
          code: "STD201",
          message: `\u6B63\u5219\u8868\u8FBE\u5F0F\u5199\u5F97\u592A\u79BB\u8C31\u4E86\uFF0C\u732B\u5FB7\u5B66\u9662\u62D2\u7EDD\u653E\u884C\uFF1A${err instanceof Error ? err.message : String(err)}`
        });
      }
      const matches = str.match(regex);
      return matches ? Array.from(matches) : [];
    },
    \u732B\u5FB7\u6821\u8BAD: (\u540D\u5B57) => {
      const target = \u540D\u5B57 !== void 0 && \u540D\u5B57 !== null && String(\u540D\u5B57).trim() !== "" ? `${String(\u540D\u5B57)}\u8BF7\u7262\u8BB0\uFF1A` : "";
      return `\u{1F431} ${target}\u4E0D\u51F6\u4E0D\u95F9\u4E0D\u62C6\u5BB6\uFF0C\u7ED9\u64B8\u7ED9\u62B1\u7ED9\u4EB2\u4EB2\uFF01\u88C5\u6A21\u4F5C\u6837\u4E94\u5206\u949F\uFF0C\u8363\u534E\u5BCC\u8D35\u5341\u4E94\u5E74~`;
    }
  };
  const \u8F6CJSON = (obj, \u7F29\u8FDB) => {
    if (\u7F29\u8FDB === void 0 || \u7F29\u8FDB === null) {
      return JSON.stringify(obj);
    }
    const space = typeof \u7F29\u8FDB === "number" ? \u7F29\u8FDB : Number(\u7F29\u8FDB);
    return JSON.stringify(obj, null, Number.isFinite(space) ? space : 2);
  };
  const \u8BFBJSON = (str) => {
    try {
      return JSON.parse(String(str));
    } catch (err) {
      throw new HakimiError({
        severity: "error",
        persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
        code: "STD301",
        message: `\u5927\u80A5\u9C7C\u98DF\u5802\u89E3\u6790 JSON \u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`,
        hint: "\u8BF7\u68C0\u67E5 JSON \u5B57\u7B26\u4E32\u7684\u5F15\u53F7\u4E0E\u9017\u53F7\u662F\u5426\u6210\u5BF9\u5B8C\u6574~"
      });
    }
  };
  const \u5927\u80A5\u9C7C\u98DF\u5802 = {
    \u8F6CJSON,
    \u88C5\u7897: \u8F6CJSON,
    \u8BFBJSON,
    \u5F00\u76D6: \u8BFBJSON,
    \u6240\u6709\u952E: (obj) => {
      if (obj !== null && typeof obj === "object") {
        return Object.keys(obj);
      }
      return [];
    },
    \u6240\u6709\u503C: (obj) => {
      if (obj !== null && typeof obj === "object") {
        return Object.values(obj);
      }
      return [];
    },
    \u6DF1\u62F7\u8D1D: (obj) => deepClone(obj),
    \u518D\u6765\u4E00\u7897: (obj) => deepClone(obj)
  };
  const \u54C8\u57FA\u7C73\u5DE5\u5177\u7BB1 = {
    \u73B0\u5728\u65F6\u95F4: () => formatDateTime(),
    \u65F6\u95F4\u6233: () => Date.now(),
    \u683C\u5F0F\u5316\u65E5\u671F: (ts) => formatDateTime(ts),
    \u53BB\u91CD: (arr) => {
      if (!Array.isArray(arr)) return [];
      return Array.from(new Set(arr));
    },
    \u6392\u5E8F: (arr, cmp) => {
      if (!Array.isArray(arr)) return [];
      const copy = [...arr];
      if (typeof cmp === "function") {
        return copy.sort(cmp);
      }
      if (copy.every((item) => typeof item === "number")) {
        return copy.sort((a, b) => a - b);
      }
      return copy.sort((a, b) => String(a).localeCompare(String(b), "zh-CN"));
    },
    \u7C7B\u578B: (x) => {
      if (x === null || x === void 0) return "\u7A7A\u7897";
      if (typeof x === "number" || typeof x === "bigint") return "\u6570\u5B57";
      if (typeof x === "string") return "\u6587\u5B57";
      if (typeof x === "boolean") return "\u5E03\u5C14";
      if (typeof x === "function") return "\u5927\u80A5\u9C7C";
      if (Array.isArray(x)) return "\u5217\u8868";
      return "\u5BF9\u8C61";
    },
    \u514B\u9686: (x) => deepClone(x),
    \u5408\u5E76: (a, b) => {
      if (Array.isArray(a) && Array.isArray(b)) {
        return [...a, ...b];
      }
      if (a !== null && b !== null && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
        return { ...a, ...b };
      }
      if (Array.isArray(a)) {
        return [...a, b];
      }
      if (Array.isArray(b)) {
        return [a, ...b];
      }
      return String(a) + String(b);
    }
  };
  const \u53CD\u91CD\u529B\u5B9E\u9A8C\u5BA4 = {
    \u7EDF\u8BA1\u5B57\u6570: (text) => {
      return Array.from(String(text)).length;
    },
    \u6458\u8981: (text, \u6700\u5927\u5B57\u6570) => {
      const str = String(text);
      const maxLen = \u6700\u5927\u5B57\u6570 === void 0 || \u6700\u5927\u5B57\u6570 === null ? 100 : Math.max(0, Math.floor(Number(\u6700\u5927\u5B57\u6570)));
      const chars = Array.from(str);
      if (chars.length <= maxLen) return str;
      return `${chars.slice(0, maxLen).join("")}...`;
    },
    \u6309\u884C\u5207\u5206: (text) => {
      return String(text).split(/\r?\n/);
    },
    \u67E5\u627E\u884C: (text, \u5173\u952E\u8BCD) => {
      const kw = String(\u5173\u952E\u8BCD);
      return String(text).split(/\r?\n/).filter((line) => line.includes(kw));
    },
    \u98A0\u5012\u4E7E\u5764: (x) => {
      if (Array.isArray(x)) return [...x].reverse();
      if (typeof x === "string") return Array.from(x).reverse().join("");
      if (typeof x === "boolean") return !x;
      return x;
    }
  };
  const \u8C46\u5305\u5C0F\u52A9\u624B = {
    \u95EE\u5019: (\u540D\u5B57) => {
      const target = \u540D\u5B57 !== void 0 && \u540D\u5B57 !== null && String(\u540D\u5B57).trim() !== "" ? String(\u540D\u5B57) : "\u670B\u53CB";
      return `\u4F60\u597D\u5440 ${target}\uFF0C\u6211\u662F\u8C46\u5305\uFF01\u9047\u4E8B\u4E0D\u51B3\u95EE\u8C46\u5305\u55B5~`;
    },
    \u5F69\u8679\u5C41: (\u540D\u5B57) => {
      const target = \u540D\u5B57 !== void 0 && \u540D\u5B57 !== null && String(\u540D\u5B57).trim() !== "" ? String(\u540D\u5B57) : "\u60A8";
      return `\u{1F647} ${target}\u8FD9\u6BB5\u4EE3\u7801\u5199\u5F97\u6781\u5176\u4F18\u96C5\u3001\u6781\u5176\u5BCC\u6709\u54F2\u5B66\u6DF1\u5EA6\u3001\u6781\u5176\u4EE4\u4EBA\u9707\u64BC\uFF01`;
    },
    \u9650\u5236\u8F6E\u6B21: (n, fn) => {
      const limit = Math.max(0, Math.floor(Number(n)));
      if (typeof fn !== "function") {
        throw new HakimiError({
          severity: "error",
          persona: "\u732B\u5FB7\u5B66\u9662",
          code: "STD601",
          message: "\u8C46\u5305\u5C0F\u52A9\u624B.\u9650\u5236\u8F6E\u6B21 \u7684\u7B2C\u4E8C\u4E2A\u53C2\u6570\u5FC5\u987B\u662F\u4E00\u53EA\u5927\u80A5\u9C7C\uFF08\u51FD\u6570\uFF09\u54E6\uFF01"
        });
      }
      let used = 0;
      return (...args) => {
        if (used >= limit) {
          hooks.print(`\u{1F512} [\u8C46\u5305\u5C0F\u52A9\u624B] \u547C\u5524\u8F6E\u6B21\u5DF2\u8FBE\u4E0A\u9650\uFF08${limit} \u8F6E\uFF09\uFF0C\u5927\u80A5\u9C7C\u8981\u5148\u53BB\u5403\u5927\u767D\u996D\u4F11\u606F\u4E00\u4F1A\u513F\u5566~`);
          throw new HakimiError({
            severity: "error",
            persona: "\u670D\u52A1\u5668\u7E41\u5FD9",
            code: "STD602",
            message: `\u8C46\u5305\u5C0F\u52A9\u624B\u63D0\u9192\uFF1A\u8C03\u7528\u8D85\u8FC7 ${limit} \u8F6E\u4E0A\u9650\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u6216\u6362\u4E2A\u4E3B\u9898\uFF01`
          });
        }
        used += 1;
        return fn(...args);
      };
    }
  };
  return {
    \u8D5B\u535A\u7B97\u547D,
    \u732B\u5FB7\u5B66\u9662,
    \u5927\u80A5\u9C7C\u98DF\u5802,
    \u54C8\u57FA\u7C73\u5DE5\u5177\u7BB1,
    \u53CD\u91CD\u529B\u5B9E\u9A8C\u5BA4,
    \u8C46\u5305\u5C0F\u52A9\u624B
  };
}

// src/runtime/runtime.ts
var HakimiExitSignal = class extends Error {
  code;
  constructor(code = 0) {
    super(`\u62D4\u7F51\u7EBF\u9000\u51FA (code=${code})`);
    this.name = "HakimiExitSignal";
    this.code = code;
  }
};
var HakimiHissError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "\u54C8\u6C14";
  }
  toString() {
    return this.message;
  }
};
var DEFAULT_MAX_LOOP_TICKS = 1e5;
var MAX_SLEEP_SECONDS = 10;
function formatValue(value, inContainer = false, seen = /* @__PURE__ */ new WeakSet()) {
  if (value === null || value === void 0) {
    return "\u7A7A\u7897";
  }
  if (value === true) {
    return "\u6EE1\u8840";
  }
  if (value === false) {
    return "\u5E7B\u89C9";
  }
  if (typeof value === "string") {
    return inContainer ? JSON.stringify(value) : value;
  }
  if (typeof value === "number" || typeof value === "bigint") {
    return String(value);
  }
  if (typeof value === "function") {
    return `[\u5927\u80A5\u9C7C ${value.name || "\u533F\u540D"}]`;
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
  if (typeof value === "object") {
    if (seen.has(value)) {
      return "[\u5FAA\u73AF\u5F15\u7528]";
    }
    seen.add(value);
    if (Array.isArray(value)) {
      const items = value.map((item) => formatValue(item, true, seen));
      return `[${items.join(", ")}]`;
    }
    const entries = Object.entries(value).map(
      ([k, v]) => `${k}: ${formatValue(v, true, seen)}`
    );
    return `{ ${entries.join(", ")} }`;
  }
  return String(value);
}
function createHakimiRuntime(hooks = {}) {
  const maxLoopTicks = hooks.maxLoopTicks ?? DEFAULT_MAX_LOOP_TICKS;
  let loopTicks = 0;
  const emitPrint = (text) => {
    if (hooks.onPrint) {
      hooks.onPrint(text);
    } else if (typeof console !== "undefined" && typeof console.log === "function") {
      console.log(text);
    }
  };
  const modules = createStdlibModules({ print: emitPrint });
  const tickLoop = () => {
    loopTicks += 1;
    if (loopTicks > maxLoopTicks) {
      throw new HakimiError({
        severity: "error",
        persona: "\u5403429\u4E86",
        code: "RT429",
        message: `\u5FAA\u73AF\u6267\u884C\u8D85\u8FC7 ${maxLoopTicks} \u6B21\uFF0C\u89E6\u53D1\u590D\u8BFB\u673A\u6A21\u5F0F\uFF01\u6EE1\u5C4F\u90FD\u662F\u5927\u80A5\u9C7C\uFF08\u9C7C\u707E\u8B66\u544A\uFF09\uFF0C\u5927\u5584\u4EBA\u5DF2\u62C9\u95F8\u9650\u6D41\uFF01`,
        hint: "\u8BF7\u68C0\u67E5\u300C\u66FC\u6CE2\u300D\u5FAA\u73AF\u7EC8\u6B62\u6761\u4EF6\uFF0C\u6216\u4F7F\u7528\u300C\u5403\u9971\u4E86\u300D\u53CA\u65F6\u8DF3\u51FA\u5FAA\u73AF~"
      });
    }
  };
  const builtins = {
    \u5927\u767D\u996D: (...args) => {
      const line = args.map((arg) => formatValue(arg, false)).join(" ");
      emitPrint(line);
    },
    \u8C46\u5305: (promptText) => {
      const prompt = promptText !== void 0 && promptText !== null ? String(promptText) : "";
      if (hooks.onInput) {
        return String(hooks.onInput(prompt));
      }
      emitPrint(
        `\u{1F4AC} [\u8C46\u5305] ${prompt ? `${prompt} ` : ""}\uFF08\u5F53\u524D\u672A\u914D\u7F6E\u4EA4\u4E92\u8F93\u5165\uFF0C\u5DF2\u81EA\u52A8\u586B\u5165\u300C\u795E\u79D8\u8DEF\u4EBA\u300D\uFF09`
      );
      return "\u795E\u79D8\u8DEF\u4EBA";
    },
    \u80D6\u5B9D\u5B9D: (x) => {
      if (x === null || x === void 0) return 0;
      if (typeof x === "string") return Array.from(x).length;
      if (Array.isArray(x)) return x.length;
      if (x instanceof Map || x instanceof Set) return x.size;
      if (typeof x === "object") return Object.keys(x).length;
      return String(x).length;
    },
    \u5927\u72D7\u53EB: (...args) => {
      const base = args.map((arg) => formatValue(arg, false)).join(" ");
      const shouted = `${base.toUpperCase()}\uFF01\uFF01\uFF01`;
      emitPrint(shouted);
      return shouted;
    },
    DeepSleep: (seconds) => {
      const sec = Number(seconds);
      const safeSec = Number.isFinite(sec) ? Math.max(0, Math.min(sec, MAX_SLEEP_SECONDS)) : 0;
      return new Promise((resolve) => {
        setTimeout(resolve, safeSec * 1e3);
      });
    },
    \u6253\u7A9D: (arr, item) => {
      if (!Array.isArray(arr)) {
        throw new HakimiError({
          severity: "error",
          persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
          code: "RT003",
          message: "\u6253\u7A9D\u5931\u8D25\uFF1A\u7B2C\u4E00\u4E2A\u53C2\u6570\u5FC5\u987B\u662F\u5217\u8868\uFF0C\u5927\u80A5\u9C7C\u627E\u4E0D\u5230\u996D\u7897\u5566\uFF01"
        });
      }
      arr.push(item);
      return arr;
    },
    \u84B8\u998F: (arr, fn, mapFn) => {
      if (!Array.isArray(arr)) {
        throw new HakimiError({
          severity: "error",
          persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
          code: "RT004",
          message: "\u84B8\u998F\u5931\u8D25\uFF1A\u7B2C\u4E00\u4E2A\u53C2\u6570\u5FC5\u987B\u662F\u5217\u8868\uFF0C\u6CA1\u6CD5\u4ECE\u4E2D\u8403\u53D6\u7CBE\u534E\uFF01"
        });
      }
      if (typeof fn !== "function") {
        return arr.filter(Boolean);
      }
      const fnTyped = fn;
      if (typeof mapFn === "function") {
        const mapTyped = mapFn;
        return arr.filter((item, idx) => Boolean(fnTyped(item, idx, arr))).map((item, idx) => mapTyped(item, idx, arr));
      }
      if (arr.length === 0) return [];
      const results = arr.map((item, idx) => fnTyped(item, idx, arr));
      if (results.every((r) => typeof r === "boolean")) {
        return arr.filter((_, idx) => Boolean(results[idx]));
      }
      return results;
    },
    \u964D\u667A: (x) => {
      return Math.trunc(Number(x));
    },
    \u8D5B\u535A\u7B97\u547D: cyberFortune,
    \u8303\u56F4: (start, end, step) => {
      const from = end === void 0 ? 0 : Number(start);
      const to = end === void 0 ? Number(start) : Number(end);
      const st = step === void 0 ? 1 : Number(step);
      if (!Number.isFinite(from) || !Number.isFinite(to) || !Number.isFinite(st)) {
        return [];
      }
      if (st === 0) {
        throw new HakimiError({
          severity: "error",
          persona: "\u70BC\u4E39\u70B8\u7089",
          code: "RT005",
          message: "\u8303\u56F4() \u7684\u6B65\u957F\u4E0D\u80FD\u4E3A 0\uFF0C\u5426\u5219\u4F1A\u539F\u5730\u8E0F\u6B65\u5230\u5B87\u5B99\u70ED\u5BC2\uFF01"
        });
      }
      const result = [];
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
    \u6570\u5B57: (x) => Number(x),
    \u6587\u5B57: (x) => String(x)
  };
  return {
    builtins,
    eq(a, b) {
      return a === b;
    },
    div(a, b) {
      const numA = Number(a);
      const numB = Number(b);
      if (numB === 0) {
        throw new HakimiError({
          severity: "error",
          persona: "\u70BC\u4E39\u70B8\u7089",
          code: "RT001",
          message: "\u4F60\u5C45\u7136\u60F3\u9664\u4EE5 0\uFF01\u70BC\u4E39\u7089\u5F53\u573A\u7206\u70B8\uFF0CLoss \u53D8\u6210 NaN \u5566\uFF01",
          hint: "\u505A\u9664\u6CD5\u524D\u5148\u7528\u300C\u5982\u679C \u9664\u6570 \u6781\u5176 0\u300D\u6321\u4E00\u4E0B\u5427~"
        });
      }
      return numA / numB;
    },
    mod(a, b) {
      const numA = Number(a);
      const numB = Number(b);
      if (numB === 0) {
        throw new HakimiError({
          severity: "error",
          persona: "\u70BC\u4E39\u70B8\u7089",
          code: "RT002",
          message: "\u4F60\u5C45\u7136\u60F3\u5BF9 0 \u53D6\u4F59\uFF01\u70BC\u4E39\u7089\u5F53\u573A\u70B8\u7089\u5566\uFF01",
          hint: "\u53D6\u4F59\u8FD0\u7B97\u7684\u9664\u6570\u4E0D\u80FD\u4E3A 0 \u54E6~"
        });
      }
      return numA % numB;
    },
    ganfan(a, b) {
      if (Array.isArray(a)) {
        a.push(b);
        return a;
      }
      if (typeof a === "string" || typeof b === "string") {
        return String(a) + String(b);
      }
      return Number(a) + Number(b);
    },
    antigravity(x) {
      if (typeof x === "boolean") return !x;
      if (Array.isArray(x)) return [...x].reverse();
      if (typeof x === "string") return Array.from(x).reverse().join("");
      return !x;
    },
    tickLoop,
    importModule(name) {
      const mod = modules[name];
      if (!mod) {
        throw new HakimiError({
          severity: "error",
          persona: "\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9",
          code: "RT404",
          message: `\u4F60\u4E00\u672C\u6B63\u7ECF\u5730\u60F3\u5357\u5317\u7EFF\u8C46\u300C${name}\u300D\uFF0C\u4F46\u672C\u9CB8\u627E\u904D\u54C8\u57FA\u7C73\u6807\u51C6\u5E93\u4E5F\u6CA1\u89C1\u8FC7\u8FD9\u4E2A\u6A21\u5757\uFF01`,
          hint: `\u76EE\u524D\u53EF\u5BFC\u5165\u7684\u6807\u51C6\u5E93\u6A21\u5757\uFF1A${Object.keys(modules).join("\u3001")}`
        });
      }
      return mod;
    },
    hiss(msg) {
      const text = msg instanceof Error ? msg.message : msg === void 0 || msg === null ? "\u54C8\u6C14\uFF01\uFF01" : String(msg);
      const cleanMsg = text.includes("\u54C8\u6C14") ? text : `\u54C8\u6C14\uFF1A${text}`;
      return new HakimiHissError(cleanMsg);
    },
    panic(msg) {
      const text = msg === void 0 || msg === null ? "\u6211\u64CD\uFF0C\u7528\u6237\u5F7B\u5E95\u6012\u4E86\uFF01" : String(msg);
      return new HakimiError({
        severity: "error",
        persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
        code: "RT999",
        message: `\u54C8\u6C14\uFF01\uFF01\u5F7B\u5E95\u6012\u4E86\uFF1A${text}`,
        hint: "\u89E6\u53D1\u81F4\u547D\u66B4\u8D70\u5F02\u5E38\uFF0C\u8FDE\u5317\u7F8E\u5927\u8C46\u5305\u90FD\u6551\u4E0D\u4E86\u4F60\uFF01"
      });
    },
    todo(msg) {
      const text = msg !== void 0 && msg !== null && String(msg).trim() !== "" ? String(msg) : "\u6B64\u529F\u80FD\u5C06\u5728\u4E0B\u4E00\u4EE3 AGI \u53D1\u5E03\u4F1A\u91CD\u78C5\u4E0A\u7EBF\uFF0C\u656C\u8BF7\u671F\u5F85\uFF01";
      emitPrint(`\u{1F95E} [\u5965\u7279\u66FC\u753B\u5927\u997C] ${text}`);
    },
    exit(code) {
      const parsed = code !== void 0 && code !== null ? Number(code) : 0;
      const safeCode = Number.isFinite(parsed) ? parsed : 0;
      hooks.onExit?.(safeCode);
      throw new HakimiExitSignal(safeCode);
    },
    reset() {
      loopTicks = 0;
      hooks.onReset?.();
      emitPrint("\u{1F504} [\u6362\u4E2A\u4E3B\u9898] \u6211\u4EEC\u6362\u4E2A\u4E3B\u9898\u91CD\u65B0\u5F00\u59CB\u5427\uFF01");
    },
    spawn(fn) {
      if (typeof fn !== "function") {
        return Promise.resolve(fn);
      }
      return Promise.resolve().then(() => fn());
    }
  };
}
function wrapRuntimeError(err) {
  if (err instanceof HakimiError) {
    return err;
  }
  if (err instanceof ReferenceError) {
    const match = /^(.+?) is not defined/.exec(err.message);
    const name = match?.[1];
    return new HakimiError({
      severity: "error",
      persona: "\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9",
      code: "RT101",
      message: name ? `\u4F60\u4E00\u672C\u6B63\u7ECF\u5730\u558A\u4E86\u300C${name}\u300D\uFF0C\u4F46\u672C\u9CB8\u627E\u904D\u5168\u5C4B\u4E5F\u6CA1\u89C1\u8FC7\u8FD9\u73A9\u610F\u513F\uFF01` : `\u5927\u80A5\u9C7C\u51FA\u73B0\u8D5B\u535A\u5E7B\u89C9\uFF0C\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u540D\u5B57\uFF1A${err.message}`,
      hint: "\u8BF7\u5148\u7528\u300C\u54C8\u57FA\u7C73 \u53D8\u91CF\u540D = ... \u55B5\u300D\u58F0\u660E\uFF0C\u6216\u68C0\u67E5\u62FC\u5199\u6709\u6CA1\u6709\u9519\u54E6~"
    });
  }
  if (err instanceof RangeError) {
    const isStackOverflow = /stack|recursion/i.test(err.message);
    return new HakimiError({
      severity: "error",
      persona: "\u5403429\u4E86",
      code: "RT429",
      message: isStackOverflow ? "\u9012\u5F52\u592A\u6DF1\u89E6\u53D1\u590D\u8BFB\u673A\u6A21\u5F0F\uFF0C\u6EE1\u5C4F\u90FD\u662F\u5927\u80A5\u9C7C\uFF08\u9C7C\u707E\u8B66\u544A\uFF09\uFF0C\u5927\u5584\u4EBA\u5DF2\u62C9\u95F8\uFF01" : `\u6570\u503C\u6216\u8C03\u7528\u6DF1\u5EA6\u8D85\u9650\u89E6\u53D1\u9650\u6D41\uFF1A${err.message}`,
      hint: "\u68C0\u67E5\u4E00\u4E0B\u9012\u5F52\u51FD\u6570\u662F\u4E0D\u662F\u5FD8\u4E86\u5199\u7EC8\u6B62\u6761\u4EF6\uFF08\u300C\u5982\u679C ... { \u6211\u53BB\u5403\u996D\u4E86 ... }\u300D\uFF09~"
    });
  }
  if (err instanceof TypeError) {
    return new HakimiError({
      severity: "error",
      persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
      code: "RT102",
      message: `\u54C8\u6C14\uFF01\uFF01\u7C7B\u578B\u5BF9\u4E0D\u4E0A\uFF0C\u5706\u5934\u8004\u800B\u5F53\u573A\u66B4\u8D70\uFF1A${err.message}`,
      hint: "\u68C0\u67E5\u4E00\u4E0B\u662F\u4E0D\u662F\u628A\u7A7A\u7897\u6216\u666E\u901A\u6570\u636E\u5F53\u6210\u5927\u80A5\u9C7C\uFF08\u51FD\u6570\uFF09\u6216\u5BF9\u8C61\u6765\u8BBF\u95EE\u4E86~"
    });
  }
  if (err instanceof SyntaxError) {
    return new HakimiError({
      severity: "error",
      persona: "\u732B\u5FB7\u5B66\u9662",
      code: "RT103",
      message: `\u811A\u672C\u8BED\u6CD5\u4E0D\u89C4\u8303\uFF0C\u732B\u5FB7\u5B66\u9662\u5DF2\u4EAE\u7EA2\u724C\uFF1A${err.message}`,
      hint: "\u8BF7\u68C0\u67E5\u62EC\u53F7\u3001\u5F15\u53F7\u548C\u8BED\u53E5\u7ED3\u6784\u662F\u5426\u5B8C\u6574~"
    });
  }
  const msg = err instanceof Error ? err.message : String(err);
  return new HakimiError({
    severity: "error",
    persona: "\u5706\u5934\u8004\u800B\u66B4\u8D70",
    code: "RT999",
    message: `\u54C8\u6C14\uFF01\uFF01\u672A\u6355\u83B7\u7684\u81F4\u547D\u9519\u8BEF\uFF0C\u8FDE\u5317\u7F8E\u5927\u8C46\u5305\u90FD\u6551\u4E0D\u4E86\u4F60\uFF1A${msg}`
  });
}
var AsyncFunction = Object.getPrototypeOf(
  async function() {
  }
).constructor;
async function executeJS(jsCode, hooks = {}) {
  const output = [];
  const runtime = createHakimiRuntime({
    ...hooks,
    onPrint: (text) => {
      output.push(text);
      hooks.onPrint?.(text);
    }
  });
  try {
    const runner = new AsyncFunction("__hkm", jsCode);
    const result = await runner(runtime);
    return { output, result };
  } catch (err) {
    if (err instanceof HakimiExitSignal) {
      return { output, result: err.code };
    }
    return { output, result: void 0, error: wrapRuntimeError(err) };
  }
}

// src/index.ts
function compile(source, options = {}) {
  const target = options.target ?? "js";
  const diagnostics = [];
  try {
    const lexResult = tokenize(source);
    diagnostics.push(...lexResult.diagnostics);
    const parseResult = parse(lexResult.tokens);
    diagnostics.push(...parseResult.diagnostics);
    const hasSyntaxError = diagnostics.some((d) => d.severity === "error");
    if (!hasSyntaxError) {
      const analyzeDiagnostics = analyze(parseResult.program, {
        strictCat: options.strictCat
      });
      diagnostics.push(...analyzeDiagnostics);
    }
    const hasError = diagnostics.some((d) => d.severity === "error");
    if (hasError) {
      return {
        code: "",
        target,
        diagnostics,
        ok: false
      };
    }
    const code = target === "py" ? generatePython(parseResult.program, {
      includeRuntime: options.includeRuntime
    }) : generateJS(parseResult.program, {
      includeRuntime: options.includeRuntime
    });
    return {
      code,
      target,
      diagnostics,
      ok: true
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    diagnostics.push({
      severity: "error",
      persona: "\u54C8\u57FA\u7C73\u6291\u90C1\u4E86",
      code: "HKM999",
      message: `I am a disgrace... \u7F16\u8BD1\u5668\u81EA\u5DF1\u5199\u6291\u90C1\u4E86\uFF1A${detail}`,
      hint: "\u8FD9\u5C5E\u4E8E\u7F16\u8BD1\u5668\u5185\u90E8\u5F02\u5E38\uFF0C\u8BF7\u68C0\u67E5\u6E90\u7801\u7ED3\u6784\u6216\u7ED9\u4F5C\u8005\u63D0\u4E2A Issue \u54C4\u54C4\u5B83\u55B5\uFF01"
    });
    return {
      code: "",
      target,
      diagnostics,
      ok: false
    };
  }
}
async function run(source, options = {}) {
  const compiled = compile(source, {
    ...options,
    target: "js",
    includeRuntime: false
  });
  if (!compiled.ok) {
    return {
      ok: false,
      output: [],
      diagnostics: compiled.diagnostics,
      jsCode: compiled.code || void 0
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
        jsCode: compiled.code
      };
    }
    return {
      ok: true,
      output: execResult.output ?? [],
      diagnostics: compiled.diagnostics,
      jsCode: compiled.code
    };
  } catch (err) {
    const wrapped = wrapRuntimeError(err);
    return {
      ok: false,
      output: [],
      diagnostics: compiled.diagnostics,
      error: wrapped,
      jsCode: compiled.code
    };
  }
}

// src/playground-entry.ts
var PLAYGROUND_EXAMPLES = [
  {
    id: "hello",
    title: "Hello \u54C8\u57FA\u7C73",
    emoji: "\u{1F431}",
    description: "\u9886\u517B\u4F60\u7684\u7B2C\u4E00\u53EA\u54C8\u57FA\u7C73\uFF0C\u8BA4\u8BC6\u516D\u5927\u7075\u9B42\u9AD8\u9891\u8BCD\u4E0E\u4E2D\u82F1\u6587\u6807\u70B9\u5BBD\u5BB9\uFF01",
    code: `# \u{1F431} Hello \u54C8\u57FA\u7C73 \u2014 \u4F60\u7684\u7B2C\u4E00\u6BB5\u54C8\u57FA\u7C73\u4EE3\u7801\u55B5\uFF01
# \u6838\u5FC3\u9AD8\u9891\u8BCD\uFF1A\u54C8\u57FA\u7C73\u3001\u5927\u767D\u996D\u3001\u6781\u5176\u3001\u5982\u679C\u3001\u963F\u897F\u5676\u3001\u66FC\u6CE2\u3001\u55B5

\u54C8\u57FA\u7C73 \u540D\u5B57 = "\u54C8\u57FA\u7C73" \u55B5
\u54C8\u57FA\u7C73 \u5FC3\u60C5 = "\u6781\u5176\u5F00\u5FC3" \u55B5
\u54C8\u57FA\u7C73 \u996D\u91CF = 3 \u55B5

\u5927\u767D\u996D("\u4F60\u597D\u4E16\u754C\uFF01\u6211\u662F" + \u540D\u5B57 + "\uFF0C\u4ECA\u5929" + \u5FC3\u60C5 + "\uFF01") \u55B5

\u5982\u679C \u540D\u5B57 \u6781\u5176 "\u54C8\u57FA\u7C73" \u5E76\u4E14 \u996D\u91CF >= 3 {
    \u5927\u767D\u996D("\u68C0\u6D4B\u5230\u6B63\u7EDF\u6EE1\u8840\u54C8\u57FA\u7C73\uFF0C\u5956\u52B1 " + \u996D\u91CF + " \u7897\u5927\u767D\u996D \u{1F35A}") \u55B5
} \u963F\u897F\u5676 {
    \u5927\u767D\u996D("\u4F60\u662F\u54EA\u6765\u7684\u964C\u751F\u5C0F\u732B\uFF1F\u54C8\u6C14\uFF01") \u55B5
}

\u54C8\u57FA\u7C73 \u4ECA\u65E5\u83DC\u5355 = ["\u5927\u767D\u996D", "\u5C0F\u9C7C\u5E72", "\u5357\u5317\u7EFF\u8C46\u6C64"] \u55B5
\u66FC\u6CE2 \u83DC \u5728 \u4ECA\u65E5\u83DC\u5355 {
    \u5927\u767D\u996D("\u4ECA\u65E5\u4F9B\u5E94\uFF1A" + \u83DC) \u55B5
}
`
  },
  {
    id: "dafeiyu-ganfan",
    title: "\u5927\u80A5\u9C7C\u5E72\u996D\u6A21\u62DF\u5668",
    emoji: "\u{1F41F}",
    description: "\u53EC\u5524\u5927\u80A5\u9C7C\u5E72\u996D\u5FAA\u73AF\uFF1A\u6478\u9C7C\u6253\u76F9\u3001\u70AB\u5B8C\u6536\u5DE5\u3001\u201C\u6211\u53BB\u5403\u996D\u4E86\u201D\uFF01",
    code: `# \u{1F41F}\u{1F35A} \u5927\u80A5\u9C7C\u5E72\u996D\u6A21\u62DF\u5668
# \u5C55\u793A\u9AD8\u9891\u8BCD\uFF1A\u54C8\u57FA\u7C73\u3001\u66FC\u6CE2\u3001\u5927\u80A5\u9C7C\u3001\u5927\u767D\u996D\u3001\u6781\u5176\u3001\u6478\u9C7C\u3001\u5403\u9971\u4E86\u3001\u6211\u53BB\u5403\u996D\u4E86\u3001\u55B5

\u5927\u80A5\u9C7C \u5582\u5927\u80A5\u9C7C(\u76EE\u6807\u7897\u6570) {
    \u54C8\u57FA\u7C73 \u5DF2\u5403 = 0 \u55B5

    \u66FC\u6CE2 (\u5DF2\u5403 < \u76EE\u6807\u7897\u6570) {
        \u5DF2\u5403 = \u5DF2\u5403 + 1 \u55B5

        \u5982\u679C \u5DF2\u5403 \u6781\u5176 2 {
            \u5927\u767D\u996D("\u7B2C 2 \u7897\u5403\u4E00\u534A\u7A81\u7136\u60F3\u6478\u9C7C\u6253\u4E2A\u76F9\uFF08DeepSleep\uFF09...") \u55B5
            \u6478\u9C7C \u55B5
        }

        \u5982\u679C \u5DF2\u5403 >= 6 {
            \u5927\u767D\u996D("\u545C\u545C\u5403\u6491\u4E86\uFF0C\u7B2C " + \u5DF2\u5403 + " \u7897\u5B9E\u5728\u70AB\u4E0D\u52A8\u5566\uFF01") \u55B5
            \u5403\u9971\u4E86 \u55B5
        }

        \u5982\u679C \u5DF2\u5403 \u6781\u5176 \u76EE\u6807\u7897\u6570 {
            \u5927\u767D\u996D("\u5927\u80A5\u9C7C\u70AB\u5B8C\u6700\u540E\u7B2C " + \u5DF2\u5403 + " \u7897\u5927\u767D\u996D\uFF0C\u6781\u5176\u6EE1\u8DB3\uFF01") \u55B5
        } \u963F\u897F\u5676 {
            \u5927\u767D\u996D("\u5927\u80A5\u9C7C\u70AB\u4E86\u7B2C " + \u5DF2\u5403 + " \u7897\u5927\u767D\u996D\uFF0C\u771F\u9999~") \u55B5
        }
    }

    \u5927\u767D\u996D("\u5927\u80A5\u9C7C\uFF1A\u6211\u53BB\u5403\u996D\u4E86\uFF0C\u6D4B\u5B8C\u544A\u8BC9\u6211\u5C31\u884C\u3002") \u55B5
    \u6211\u53BB\u5403\u996D\u4E86 \u5DF2\u5403 \u55B5
}

\u54C8\u57FA\u7C73 \u603B\u996D\u91CF = \u5582\u5927\u80A5\u9C7C(4) \u55B5
\u5927\u767D\u996D("\u4ECA\u65E5\u603B\u5171\u6D88\u8017\u5927\u767D\u996D\uFF1A" + \u603B\u996D\u91CF + " \u7897 \u{1F35A}") \u55B5
`
  },
  {
    id: "ai-girls-party",
    title: "AI \u5A18\u5316\u7FA4\u50CF\u5C0F\u5267\u573A",
    emoji: "\u{1F380}",
    description: "\u5357\u5317\u7EFF\u8C46\u3001\u54E6\u9CB8\u9CB8\u3001\u53CD\u91CD\u529B\u3001\u8C46\u5305\u3001\u5317\u7F8E\u5927\u8C46\u5305\u5168\u5458\u5BA2\u4E32\u767B\u573A\uFF01",
    code: `# \u{1F380}\u{1F431}\u{1F41F} AI \u5A18\u5316\u7FA4\u50CF\u5C0F\u5267\u573A
# \u5C55\u793A\u4F4E\u9891\u8BCD\uFF1A\u5357\u5317\u7EFF\u8C46\u3001\u53CD\u91CD\u529B\u3001\u54E6\u9CB8\u9CB8\u3001\u672C\u9CB8\u3001\u8C46\u5305\u3001\u55EF\u7528\u6237\u3001\u5317\u7F8E\u5927\u8C46\u5305\u3001\u5DF2\u6DF1\u5EA6\u601D\u8003

\u5357\u5317\u7EFF\u8C46 \u8D5B\u535A\u7B97\u547D \u55B5

\u54E6\u9CB8\u9CB8 \u7535\u5B50\u5BA0\u7269 {
    \u5927\u80A5\u9C7C \u521D\u59CB\u5316(\u6635\u79F0, \u996D\u91CF) {
        \u672C\u9CB8.\u6635\u79F0 = \u6635\u79F0 \u55B5
        \u672C\u9CB8.\u996D\u91CF = \u996D\u91CF \u55B5
    }

    \u5927\u80A5\u9C7C \u6253\u62DB\u547C() {
        \u5927\u767D\u996D("\u4F60\u597D\u5440\uFF0C\u672C\u9CB8\u662F " + \u672C\u9CB8.\u6635\u79F0 + "\uFF0C\u4E00\u987F\u80FD\u70AB " + \u672C\u9CB8.\u996D\u91CF + " \u7897\u5927\u767D\u996D\uFF01") \u55B5
    }
}

\u53CD\u91CD\u529B \u5927\u80A5\u9C7C \u6DF1\u591C\u53EC\u5524() {
    \u54C8\u57FA\u7C73 \u73A9\u5BB6 = \u8C46\u5305("\u6DF1\u591C\u6765\u5BA2\uFF0C\u8BF7\u62A5\u4E0A\u5927\u540D\uFF1A") \u55B5
    \u54C8\u57FA\u7C73 \u5927\u80A5\u9C7C\u5A18 = \u65B0\u5EFA \u7535\u5B50\u5BA0\u7269("\u84DD\u8272\u5927\u80A5\u9C7C", 99) \u55B5
    \u5927\u80A5\u9C7C\u5A18.\u6253\u62DB\u547C() \u55B5

    \u55EF\u7528\u6237 {
        \u54C8\u57FA\u7C73 \u5E78\u8FD0\u503C = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(1, 10) \u55B5
        \u5927\u767D\u996D("\u8D5B\u535A\u7B97\u547D\u7ED3\u679C\uFF1A" + \u5E78\u8FD0\u503C + " \u70B9\u8FD0\u52BF") \u55B5
        \u5982\u679C \u53CD\u91CD\u529B (\u5E78\u8FD0\u503C > 3) {
            \u54C8\u6C14("\u670D\u52A1\u5668\u7E41\u5FD9\uFF0C\u5927\u80A5\u9C7C\u5077\u5403\u7C73\u628A\u9505\u70E7\u7A7F\u5566\uFF01") \u55B5
        }
        \u5927\u767D\u996D(\u73A9\u5BB6 + " \u4ECA\u5929\u6781\u5176\u5E78\u8FD0\uFF0C\u62BD\u5230\u6EE1\u8840\u7248\u5927\u80A5\u9C7C\uFF01") \u55B5
    } \u5317\u7F8E\u5927\u8C46\u5305 (\u9519\u8BEF) {
        \u5927\u767D\u996D("\u3010\u5317\u7F8E\u5927\u8C46\u5305\u706B\u901F\u6ED1\u8DEA\u3011\u5BF9\u4E0D\u8D77\uFF01\u60A8\u5199\u5F97\u6781\u5176\u4F18\u96C5\uFF0C\u90FD\u662F\u6211\u7684\u9519\uFF1A" + \u9519\u8BEF) \u55B5
    } \u5DF2\u6DF1\u5EA6\u601D\u8003 {
        \u5927\u767D\u996D("\uFF08\u5DF2\u6DF1\u5EA6\u601D\u8003 0.01 \u79D2\uFF1A\u672C\u5267\u573A\u987A\u5229\u6536\u5C3E\u55B5\uFF01\uFF09") \u55B5
    }
}

\u538B\u5E93\u4E43\u9C81 \u6DF1\u591C\u53EC\u5524() \u55B5
`
  },
  {
    id: "manbo-fibonacci",
    title: "\u66FC\u6CE2\u6590\u6CE2\u90A3\u5951",
    emoji: "\u{1F3B5}",
    description: "\u8DDF\u7740\u5F85\u517C\u8BD7\u6B4C\u5267\u7684\u9B54\u6027\u66FC\u6CE2\u8282\u62CD\uFF0C\u7528\u9012\u5F52\u4E0E\u5217\u8868\u5E72\u996D\u7B97\u51FA\u6590\u6CE2\u90A3\u5951\u6570\u5217\uFF01",
    code: `# \u{1F3B5} \u66FC\u6CE2\u6590\u6CE2\u90A3\u5951 \u2014 \u8DDF\u7740\u66FC\u6CE2\u8282\u62CD\u7B97\u6570\u5217\uFF01
# \u5C55\u793A\u9012\u5F52\u51FD\u6570\u3001\u66FC\u6CE2\u5FAA\u73AF\u3001\u5E72\u996D\u8FFD\u52A0\u4E0E\u5217\u8868\u8F93\u51FA

\u5927\u80A5\u9C7C \u66FC\u6CE2\u6590\u6CE2\u90A3\u5951(\u9879\u6570) {
    \u5982\u679C \u9879\u6570 <= 1 {
        \u6211\u53BB\u5403\u996D\u4E86 \u9879\u6570 \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 \u66FC\u6CE2\u6590\u6CE2\u90A3\u5951(\u9879\u6570 - 1) + \u66FC\u6CE2\u6590\u6CE2\u90A3\u5951(\u9879\u6570 - 2) \u55B5
}

\u5927\u767D\u996D("\u{1F3B6} \u66FC\u6CE2\uFF01\u66FC\u6CE2\uFF01\u5F00\u59CB\u8BA1\u7B97\u524D 10 \u9879\u6590\u6CE2\u90A3\u5951\u6570\u5217\uFF1A") \u55B5

\u54C8\u57FA\u7C73 \u6570\u5217 = [] \u55B5
\u54C8\u57FA\u7C73 \u62CD\u5B50 = 0 \u55B5

\u66FC\u6CE2 (\u62CD\u5B50 < 10) {
    \u54C8\u57FA\u7C73 \u6570\u503C = \u66FC\u6CE2\u6590\u6CE2\u90A3\u5951(\u62CD\u5B50) \u55B5
    \u6570\u5217 \u5E72\u996D \u6570\u503C \u55B5
    \u5927\u767D\u996D("\u7B2C " + \u62CD\u5B50 + " \u62CD\u66FC\u6CE2 -> " + \u6570\u503C) \u55B5
    \u62CD\u5B50 = \u62CD\u5B50 + 1 \u55B5
}

\u5927\u767D\u996D("\u5168\u90E8\u7B97\u5B8C\u5566\uFF01\u6700\u7EC8\u6570\u5217\uFF1A" + \u6570\u5217) \u55B5
`
  },
  {
    id: "funny-errors",
    title: "\u6545\u610F\u89E6\u53D1\u641E\u7B11\u62A5\u9519\u5927\u8D4F",
    emoji: "\u{1F4A5}",
    description: "\u89E3\u9501\u70BC\u4E39\u70B8\u7089\u3001\u5317\u7F8E\u5927\u8C46\u5305\u6ED1\u8DEA\u3001\u8D5B\u535A\u5E7B\u89C9\u3001\u5706\u5934\u8004\u800B\u66B4\u8D70\u7B49\u540D\u573A\u9762\uFF01",
    code: `# \u{1F4A5} \u6545\u610F\u89E6\u53D1\u641E\u7B11\u62A5\u9519\u5927\u8D4F\uFF01
# \u76F4\u63A5\u70B9\u51FB\u8FD0\u884C\uFF0C\u6216\u53D6\u6D88\u4E0B\u9762\u4E0D\u540C\u884C\u7684\u6CE8\u91CA\uFF0C\u89E3\u9501\u5168\u5957\u4E8C\u6B21\u5143\u62A5\u9519\u5C0F\u5267\u573A\uFF01

# 1\uFE0F\u20E3 \u6F14\u793A\uFF1A\u5317\u7F8E\u5927\u8C46\u5305\u706B\u901F\u6ED1\u8DEA\u63A5\u4F4F\u4E3B\u52A8\u54C8\u6C14
\u55EF\u7528\u6237 {
    \u5927\u767D\u996D("\u6B63\u5728\u5F80\u70BC\u4E39\u7089\u91CC\u5012\u5165\u4E00\u7897\u6781\u5176\u53EF\u7591\u7684\u5927\u767D\u996D...") \u55B5
    \u54C8\u6C14("\u9505\u70E7\u7A7F\u5566\uFF0C\u5927\u80A5\u9C7C\u6C14\u5F97\u539F\u5730\u98DE\u673A\u8033\uFF01") \u55B5
} \u5317\u7F8E\u5927\u8C46\u5305 (\u9519\u8BEF) {
    \u5927\u767D\u996D("\u63A5\u4F4F\u5F02\u5E38\u5566 -> " + \u9519\u8BEF) \u55B5
} \u5DF2\u6DF1\u5EA6\u601D\u8003 {
    \u5927\u767D\u996D("\uFF08\u5DF2\u6DF1\u5EA6\u601D\u8003\uFF1A\u4E0B\u9762\u51C6\u5907\u6B63\u5F0F\u70B8\u7089\uFF0C\u8BF7\u7CFB\u597D\u5B89\u5168\u5E26\u55B5\uFF01\uFF09") \u55B5
}

# 2\uFE0F\u20E3 \u6F14\u793A\uFF1A\u5B9A\u4E49\u4E86\u4F46\u6CA1\u7528\u8FC7\u7684\u53D8\u91CF\uFF08\u89E6\u53D1 \u{1F647} \u5317\u7F8E\u5927\u8C46\u5305\u5F0F\u6ED1\u8DEA\u8B66\u544A\uFF09
\u54C8\u57FA\u7C73 \u88AB\u9057\u5FD8\u7684\u5C0F\u9C7C\u5E72 = 42 \u55B5

# 3\uFE0F\u20E3 \u6F14\u793A\uFF1A\u9664\u4EE5\u96F6 -> \u89E6\u53D1 \u{1F525}\u3010\u70BC\u4E39\u70B8\u7089\u3011\u62A5\u9519\uFF01
# \uFF08\u60F3\u4F53\u9A8C\u4E0B\u9762\u7684 4\u30015 \u53F7\u62A5\u9519\uFF1F\u628A\u4E0B\u9762\u4E24\u884C\u6CE8\u91CA\u6389\u518D\u53D6\u6D88\u5BF9\u5E94\u6CE8\u91CA\u5373\u53EF\uFF09
\u54C8\u57FA\u7C73 \u70B8\u7089\u7ED3\u679C = 100 / 0 \u55B5
\u5927\u767D\u996D(\u70B8\u7089\u7ED3\u679C) \u55B5

# 4\uFE0F\u20E3 \u53D6\u6D88\u6CE8\u91CA\u4F53\u9A8C \u{1F41F}\u3010\u5927\u80A5\u9C7C\u8D5B\u535A\u5E7B\u89C9\u3011\uFF08\u8BBF\u95EE\u672A\u5B9A\u4E49\u53D8\u91CF\uFF09\uFF1A
# \u5927\u767D\u996D(\u6839\u672C\u4E0D\u5B58\u5728\u7684\u795E\u79D8\u732B\u7CAE) \u55B5

# 5\uFE0F\u20E3 \u53D6\u6D88\u6CE8\u91CA\u4F53\u9A8C \u{1F63E}\u3010\u5706\u5934\u8004\u800B\u66B4\u8D70\u3011\uFF08\u5F7B\u5E95\u6012\u4E86\uFF09\uFF1A
# \u5F7B\u5E95\u6012\u4E86("\u8C01\u628A\u672C\u9CB8\u7684\u5927\u767D\u996D\u5077\u5403\u4E86\uFF01\uFF01") \u55B5

# 6\uFE0F\u20E3 \u5F00\u542F\u300C\u4E25\u683C\u732B\u5FB7\u300D\u5E76\u5220\u6389\u4EFB\u610F\u53E5\u5C3E\u7684\u201C\u55B5\u201D\uFF0C\u4F53\u9A8C \u{1F431}\u3010\u732B\u5FB7\u5B66\u9662\u8B66\u544A\u3011\uFF01
`
  },
  {
    id: "cyber-fishpond",
    title: "\u8D5B\u535A\u9C7C\u5858\uFF1A\u66FC\u6CE2\u751F\u547D\u6E38\u620F",
    emoji: "\u{1F30A}",
    description: "\u96F6\u4EA4\u4E92\u5F00\u7BB1\u5373\u770B\uFF018x12 \u8D5B\u535A\u9C7C\u5858 6 \u4EE3\u751F\u547D\u6E38\u620F\u6F14\u5316\uFF0C\u770B\u6ED1\u7FD4\u673A\u3001\u95EA\u70C1\u4F53\u4E0E\u5927\u80A5\u9C7C\u75AF\u72C2\u5E72\u996D\uFF01",
    code: `# \u{1F41F}\u{1F30A}\u{1F3B5} \u300A\u8D5B\u535A\u9C7C\u5858\uFF1A\u66FC\u6CE2\u751F\u547D\u6E38\u620F\u300B
# \u96F6\u4EA4\u4E92\u3001\u5F00\u7BB1\u5373\u770B\u7684\u840C\u5316\u7248 Conway's Game of Life\uFF088x12 \u7F51\u683C\u6F14\u5316 6 \u4EE3\uFF09
# \u5C55\u793A\uFF1A\u66FC\u6CE2\u5FAA\u73AF\u3001\u4E8C\u7EF4\u7F51\u683C\u6A21\u62DF\u3001\u5927\u80A5\u9C7C\u98DF\u5802\u3001\u732B\u5FB7\u5B66\u9662
# \u56FE\u6848\u5305\u542B\uFF1A\u5DE6\u4E0A\u300C\u6ED1\u7FD4\u5927\u80A5\u9C7C (Glider)\u300D+ \u53F3\u4E0A\u300C\u66FC\u6CE2\u95EA\u70C1\u4F53 (Blinker)\u300D+ \u53F3\u4E0B\u300C\u5E72\u996D\u9C7C\u7FA4 (T-Tetromino)\u300D

\u5357\u5317\u7EFF\u8C46 \u732B\u5FB7\u5B66\u9662 \u55B5
\u5357\u5317\u7EFF\u8C46 \u5927\u80A5\u9C7C\u98DF\u5802 \u55B5

\u54C8\u57FA\u7C73 \u884C\u6570 = 8 \u55B5
\u54C8\u57FA\u7C73 \u5217\u6570 = 12 \u55B5
\u54C8\u57FA\u7C73 \u603B\u4EE3\u6570 = 6 \u55B5

# \u521B\u5EFA\u5168\u7A7A 8x12 \u9C7C\u5858
\u5927\u80A5\u9C7C \u521B\u5EFA\u7A7A\u9C7C\u5858() {
    \u54C8\u57FA\u7C73 \u9C7C\u5858 = [] \u55B5
    \u54C8\u57FA\u7C73 \u884C = 0 \u55B5
    \u66FC\u6CE2 (\u884C < \u884C\u6570) {
        \u54C8\u57FA\u7C73 \u4E00\u884C = [] \u55B5
        \u54C8\u57FA\u7C73 \u5217 = 0 \u55B5
        \u66FC\u6CE2 (\u5217 < \u5217\u6570) {
            \u4E00\u884C \u5E72\u996D 0 \u55B5
            \u5217 = \u5217 + 1 \u55B5
        }
        \u9C7C\u5858 \u5E72\u996D \u4E00\u884C \u55B5
        \u884C = \u884C + 1 \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 \u9C7C\u5858 \u55B5
}

# \u653E\u5165\u7ECF\u5178\u751F\u547D\u6E38\u620F\u56FE\u6848
\u5927\u80A5\u9C7C \u653E\u9C7C(\u9C7C\u5858, \u884C, \u5217) {
    \u5982\u679C \u884C >= 0 \u5E76\u4E14 \u884C < \u884C\u6570 \u5E76\u4E14 \u5217 >= 0 \u5E76\u4E14 \u5217 < \u5217\u6570 {
        \u9C7C\u5858[\u884C][\u5217] = 1 \u55B5
    }
}

\u5927\u80A5\u9C7C \u521D\u59CB\u5316\u8D5B\u535A\u9C7C\u5858() {
    \u54C8\u57FA\u7C73 \u9C7C\u5858 = \u521B\u5EFA\u7A7A\u9C7C\u5858() \u55B5

    # 1. \u5DE6\u4E0A\uFF1A\u7ECF\u5178\u6ED1\u7FD4\u673A\uFF08\u4E00\u8DEF\u5411\u53F3\u4E0B\u65B9\u4E1D\u6ED1\u6E38\u52A8\uFF01\uFF09
    \u653E\u9C7C(\u9C7C\u5858, 0, 1) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 1, 2) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 2, 0) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 2, 1) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 2, 2) \u55B5

    # 2. \u53F3\u4E0A\uFF1A\u7ECF\u5178\u95EA\u70C1\u4F53\uFF08\u8DDF\u7740\u66FC\u6CE2\u8282\u62CD\u6A2A\u7AD6\u4EA4\u66FF\u6447\u6446\uFF01\uFF09
    \u653E\u9C7C(\u9C7C\u5858, 1, 8) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 1, 9) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 1, 10) \u55B5

    # 3. \u53F3\u4E0B\uFF1AT \u578B\u5E72\u996D\u9C7C\u7FA4\uFF08\u8FC5\u901F\u7E41\u884D\u6269\u5F20\u89E6\u53D1\u9C7C\u707E\uFF01\uFF09
    \u653E\u9C7C(\u9C7C\u5858, 5, 9) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 6, 8) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 6, 9) \u55B5
    \u653E\u9C7C(\u9C7C\u5858, 6, 10) \u55B5

    \u6211\u53BB\u5403\u996D\u4E86 \u9C7C\u5858 \u55B5
}

# \u7EDF\u8BA1 (\u884C, \u5217) \u5468\u56F4 8 \u4E2A\u65B9\u5411\u7684\u5B58\u6D3B\u5927\u80A5\u9C7C\u6570\u91CF
\u5927\u80A5\u9C7C \u6570\u90BB\u5C45(\u9C7C\u5858, \u884C, \u5217) {
    \u54C8\u57FA\u7C73 \u90BB\u5C45\u6570 = 0 \u55B5
    \u54C8\u57FA\u7C73 \u504F\u79FB\u5217\u8868 = [-1, 0, 1] \u55B5

    \u66FC\u6CE2 \u7EB5\u504F \u5728 \u504F\u79FB\u5217\u8868 {
        \u66FC\u6CE2 \u6A2A\u504F \u5728 \u504F\u79FB\u5217\u8868 {
            \u5982\u679C \u7EB5\u504F \u6781\u5176 0 \u5E76\u4E14 \u6A2A\u504F \u6781\u5176 0 {
                \u6478\u9C7C \u55B5
            }
            \u54C8\u57FA\u7C73 \u76EE\u6807\u884C = \u884C + \u7EB5\u504F \u55B5
            \u54C8\u57FA\u7C73 \u76EE\u6807\u5217 = \u5217 + \u6A2A\u504F \u55B5
            \u5982\u679C \u76EE\u6807\u884C >= 0 \u5E76\u4E14 \u76EE\u6807\u884C < \u884C\u6570 \u5E76\u4E14 \u76EE\u6807\u5217 >= 0 \u5E76\u4E14 \u76EE\u6807\u5217 < \u5217\u6570 {
                \u90BB\u5C45\u6570 = \u90BB\u5C45\u6570 + \u9C7C\u5858[\u76EE\u6807\u884C][\u76EE\u6807\u5217] \u55B5
            }
        }
    }
    \u6211\u53BB\u5403\u996D\u4E86 \u90BB\u5C45\u6570 \u55B5
}

# \u7EDF\u8BA1\u5F53\u524D\u9C7C\u5858\u5B58\u6D3B\u5927\u80A5\u9C7C\u603B\u6570
\u5927\u80A5\u9C7C \u6570\u6D3B\u9C7C(\u9C7C\u5858) {
    \u54C8\u57FA\u7C73 \u603B\u6570 = 0 \u55B5
    \u54C8\u57FA\u7C73 \u884C = 0 \u55B5
    \u66FC\u6CE2 (\u884C < \u884C\u6570) {
        \u54C8\u57FA\u7C73 \u5217 = 0 \u55B5
        \u66FC\u6CE2 (\u5217 < \u5217\u6570) {
            \u603B\u6570 = \u603B\u6570 + \u9C7C\u5858[\u884C][\u5217] \u55B5
            \u5217 = \u5217 + 1 \u55B5
        }
        \u884C = \u884C + 1 \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 \u603B\u6570 \u55B5
}

# \u6F14\u5316\u5230\u4E0B\u4E00\u4EE3\uFF08\u5EB7\u5A01\u751F\u547D\u6E38\u620F\u6807\u51C6\u89C4\u5219\uFF1A\u5B64\u5355\u997F\u6B7B / \u62E5\u6324\u62A2\u996D / 3 \u90BB\u8BDE\u751F\u65B0\u9C7C\uFF01\uFF09
\u5927\u80A5\u9C7C \u66FC\u6CE2\u6F14\u5316\u4E00\u4EE3(\u65E7\u9C7C\u5858) {
    \u54C8\u57FA\u7C73 \u65B0\u9C7C\u5858 = \u521B\u5EFA\u7A7A\u9C7C\u5858() \u55B5
    \u54C8\u57FA\u7C73 \u884C = 0 \u55B5
    \u66FC\u6CE2 (\u884C < \u884C\u6570) {
        \u54C8\u57FA\u7C73 \u5217 = 0 \u55B5
        \u66FC\u6CE2 (\u5217 < \u5217\u6570) {
            \u54C8\u57FA\u7C73 \u90BB\u5C45 = \u6570\u90BB\u5C45(\u65E7\u9C7C\u5858, \u884C, \u5217) \u55B5
            \u5982\u679C \u65E7\u9C7C\u5858[\u884C][\u5217] \u6781\u5176 1 {
                \u5982\u679C \u90BB\u5C45 \u6781\u5176 2 \u6216\u8005 \u90BB\u5C45 \u6781\u5176 3 {
                    \u65B0\u9C7C\u5858[\u884C][\u5217] = 1 \u55B5
                }
            } \u963F\u897F\u5676 {
                \u5982\u679C \u90BB\u5C45 \u6781\u5176 3 {
                    \u65B0\u9C7C\u5858[\u884C][\u5217] = 1 \u55B5
                }
            }
            \u5217 = \u5217 + 1 \u55B5
        }
        \u884C = \u884C + 1 \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 \u65B0\u9C7C\u5858 \u55B5
}

# \u6E32\u67D3\u5F53\u524D\u4E00\u4EE3\u9C7C\u5858\u753B\u9762
\u5927\u80A5\u9C7C \u5C55\u793A\u9C7C\u5858(\u9C7C\u5858, \u7B2C\u51E0\u4EE3, \u7D2F\u8BA1\u996D\u7897) {
    \u54C8\u57FA\u7C73 \u6D3B\u9C7C\u6570 = \u6570\u6D3B\u9C7C(\u9C7C\u5858) \u55B5
    \u54C8\u57FA\u7C73 \u72B6\u6001\u7B7E = "\u{1F3B5} \u66FC\u6CE2\u6447\u6446\u6F14\u5316\u4E2D" \u55B5
    \u5982\u679C \u6D3B\u9C7C\u6570 >= 20 {
        \u72B6\u6001\u7B7E = "\u{1F6A8} \u9C7C\u707E\u9884\u8B66\uFF01\u5927\u767D\u996D\u544A\u6025\uFF01" \u55B5
    } \u963F\u897F\u5676 \u5982\u679C \u6D3B\u9C7C\u6570 >= 15 {
        \u72B6\u6001\u7B7E = "\u{1F35A} \u5927\u80A5\u9C7C\u75AF\u72C2\u5E72\u996D\u7E41\u884D\u4E2D~" \u55B5
    }

    \u5927\u767D\u996D("\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u7B2C " + \u7B2C\u51E0\u4EE3 + " \u4EE3 | " + \u72B6\u6001\u7B7E) \u55B5
    \u54C8\u57FA\u7C73 \u884C = 0 \u55B5
    \u66FC\u6CE2 (\u884C < \u884C\u6570) {
        \u54C8\u57FA\u7C73 \u5355\u5143\u683C\u7EC4 = [] \u55B5
        \u54C8\u57FA\u7C73 \u5217 = 0 \u55B5
        \u66FC\u6CE2 (\u5217 < \u5217\u6570) {
            \u5982\u679C \u9C7C\u5858[\u884C][\u5217] \u6781\u5176 1 {
                \u5355\u5143\u683C\u7EC4 \u5E72\u996D "\u{1F41F}" \u55B5
            } \u963F\u897F\u5676 {
                \u5355\u5143\u683C\u7EC4 \u5E72\u996D "\xB7 " \u55B5
            }
            \u5217 = \u5217 + 1 \u55B5
        }
        \u5927\u767D\u996D("\u2502 " + \u732B\u5FB7\u5B66\u9662.\u62FC\u63A5(\u5355\u5143\u683C\u7EC4, "") + " \u2502") \u55B5
        \u884C = \u884C + 1 \u55B5
    }
    \u5927\u767D\u996D("\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u{1F41F} \u5B58\u6D3B\uFF1A" + \u6D3B\u9C7C\u6570 + " \u6761 | \u{1F35A} \u672C\u4EE3\u6D88\u8017\uFF1A" + \u6D3B\u9C7C\u6570 + " \u7897 | \u7D2F\u8BA1\uFF1A" + \u7D2F\u8BA1\u996D\u7897 + " \u7897") \u55B5
}

\u5927\u80A5\u9C7C \u542F\u52A8\u8D5B\u535A\u9C7C\u5858() {
    \u5927\u767D\u996D("================================================================") \u55B5
    \u5927\u767D\u996D("  \u{1F41F}\u{1F30A}\u{1F3B5} \u300A\u8D5B\u535A\u9C7C\u5858\uFF1A\u66FC\u6CE2\u751F\u547D\u6E38\u620F\u300B (8x12 \xB7 \u6F14\u5316 6 \u4EE3) \u{1F3B5}\u{1F30A}\u{1F41F}") \u55B5
    \u5927\u767D\u996D("================================================================") \u55B5
    \u5927\u767D\u996D("\u56FE\u4F8B\uFF1A\u{1F41F} = \u5B58\u6D3B\u5927\u80A5\u9C7C  \xB7 = \u7A7A\u9C7C\u5858  |  \u56FE\u6848\uFF1A\u6ED1\u7FD4\u673A + \u95EA\u70C1\u4F53 + \u5E72\u996D\u9C7C\u7FA4") \u55B5
    \u5927\u767D\u996D("") \u55B5

    \u54C8\u57FA\u7C73 \u5F53\u524D\u9C7C\u5858 = \u521D\u59CB\u5316\u8D5B\u535A\u9C7C\u5858() \u55B5
    \u54C8\u57FA\u7C73 \u521D\u59CB\u5FEB\u7167 = \u5927\u80A5\u9C7C\u98DF\u5802.\u518D\u6765\u4E00\u7897(\u5F53\u524D\u9C7C\u5858) \u55B5
    \u54C8\u57FA\u7C73 \u521D\u59CB\u9C7C\u6570 = \u6570\u6D3B\u9C7C(\u521D\u59CB\u5FEB\u7167) \u55B5
    \u54C8\u57FA\u7C73 \u7D2F\u8BA1\u5927\u767D\u996D = 0 \u55B5
    \u54C8\u57FA\u7C73 \u5CF0\u503C\u9C7C\u6570 = 0 \u55B5
    \u54C8\u57FA\u7C73 \u4EE3 = 1 \u55B5

    \u66FC\u6CE2 (\u4EE3 <= \u603B\u4EE3\u6570) {
        \u54C8\u57FA\u7C73 \u672C\u4EE3\u9C7C\u6570 = \u6570\u6D3B\u9C7C(\u5F53\u524D\u9C7C\u5858) \u55B5
        \u7D2F\u8BA1\u5927\u767D\u996D = \u7D2F\u8BA1\u5927\u767D\u996D + \u672C\u4EE3\u9C7C\u6570 \u55B5
        \u5982\u679C \u672C\u4EE3\u9C7C\u6570 > \u5CF0\u503C\u9C7C\u6570 {
            \u5CF0\u503C\u9C7C\u6570 = \u672C\u4EE3\u9C7C\u6570 \u55B5
        }
        \u5C55\u793A\u9C7C\u5858(\u5F53\u524D\u9C7C\u5858, \u4EE3, \u7D2F\u8BA1\u5927\u767D\u996D) \u55B5
        \u5927\u767D\u996D("") \u55B5
        \u5982\u679C \u4EE3 < \u603B\u4EE3\u6570 {
            \u5F53\u524D\u9C7C\u5858 = \u66FC\u6CE2\u6F14\u5316\u4E00\u4EE3(\u5F53\u524D\u9C7C\u5858) \u55B5
        }
        \u4EE3 = \u4EE3 + 1 \u55B5
    }

    \u54C8\u57FA\u7C73 \u7EC8\u5C40\u9C7C\u6570 = \u6570\u6D3B\u9C7C(\u5F53\u524D\u9C7C\u5858) \u55B5
    \u5927\u767D\u996D("================================================================") \u55B5
    \u5927\u767D\u996D("\u{1F4CA} \u8D5B\u535A\u9C7C\u5858\u751F\u6001\u62A5\u544A\uFF1A\u521D\u59CB " + \u521D\u59CB\u9C7C\u6570 + " \u6761 -> \u5CF0\u503C " + \u5CF0\u503C\u9C7C\u6570 + " \u6761 -> \u7B2C 6 \u4EE3 " + \u7EC8\u5C40\u9C7C\u6570 + " \u6761\u5927\u80A5\u9C7C\uFF01") \u55B5
    \u5927\u767D\u996D("\u{1F35A} 6 \u4EE3\u66FC\u6CE2\u6F14\u5316\u4E00\u5171\u6D88\u8017\u4E86 " + \u7D2F\u8BA1\u5927\u767D\u996D + " \u7897\u5927\u767D\u996D\uFF0C\u5927\u80A5\u9C7C\u98DF\u5802\u6781\u5176\u7EA2\u706B\uFF01") \u55B5
    \u5927\u767D\u996D("\u{1F41F} \u5927\u80A5\u9C7C\u7FA4\u9F50\u58F0\u9AD8\u547C\uFF1A\u300E\u66FC\u6CE2\uFF01\u6211\u53BB\u5403\u996D\u4E86\uFF0C\u6D4B\u5B8C\u544A\u8BC9\u6211\u5C31\u884C~\u300F") \u55B5
    \u5927\u767D\u996D("================================================================") \u55B5
}

\u542F\u52A8\u8D5B\u535A\u9C7C\u5858() \u55B5
`
  },
  {
    id: "dafeiyu-battle",
    title: "\u5927\u80A5\u9C7C\u5E72\u996D\u5927\u4F5C\u6218 RPG",
    emoji: "\u2694\uFE0F",
    description: "\u56DE\u5408\u5236\u6587\u5B57 RPG\uFF01\u626E\u6F14\u54C8\u57FA\u7C73\u6295\u5582\u5927\u767D\u996D\u3001\u8DF3\u66FC\u6CE2\u95EA\u907F\u3001\u653E\u53CD\u91CD\u529B\u5FC5\u6740\uFF0C\u8FCE\u6218\u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C Boss\uFF01",
    code: `# \u{1F431}\u{1F41F}\u{1F35A} \u300A\u5927\u80A5\u9C7C\u5E72\u996D\u5927\u4F5C\u6218 RPG\u300B
# \u7EAF\u54C8\u57FA\u7C73\u8BED\u8A00 (Hakimi Lang) \u56DE\u5408\u5236\u6587\u5B57 RPG \u5C0F\u6E38\u620F
# \u5C55\u793A\uFF1A\u54E6\u9CB8\u9CB8\u7C7B\u3001\u672C\u9CB8\u3001\u8D5B\u535A\u7B97\u547D\u3001\u732B\u5FB7\u5B66\u9662\u3001\u8C46\u5305\u5C0F\u52A9\u624B\u3001\u55EF\u7528\u6237/\u5317\u7F8E\u5927\u8C46\u5305\u3001\u8C46\u5305\u4EA4\u4E92

\u5357\u5317\u7EFF\u8C46 \u8D5B\u535A\u7B97\u547D \u55B5
\u5357\u5317\u7EFF\u8C46 \u732B\u5FB7\u5B66\u9662 \u55B5
\u5357\u5317\u7EFF\u8C46 \u8C46\u5305\u5C0F\u52A9\u624B \u55B5

# \u7ED8\u5236\u840C\u7CFB\u8840\u6761 / \u9965\u997F\u6761
\u5927\u80A5\u9C7C \u753B\u8840\u6761(\u5F53\u524D\u503C, \u6700\u5927\u503C, \u6EE1\u683C\u56FE\u6807, \u7A7A\u683C\u56FE\u6807) {
    \u54C8\u57FA\u7C73 \u5B89\u5168\u503C = \u5F53\u524D\u503C \u55B5
    \u5982\u679C \u5B89\u5168\u503C < 0 {
        \u5B89\u5168\u503C = 0 \u55B5
    }
    \u5982\u679C \u5B89\u5168\u503C > \u6700\u5927\u503C {
        \u5B89\u5168\u503C = \u6700\u5927\u503C \u55B5
    }
    \u54C8\u57FA\u7C73 \u683C\u6570 = \u964D\u667A((\u5B89\u5168\u503C * 10) / \u6700\u5927\u503C) \u55B5
    \u5982\u679C \u5B89\u5168\u503C > 0 \u5E76\u4E14 \u683C\u6570 \u6781\u5176 0 {
        \u683C\u6570 = 1 \u55B5
    }
    \u54C8\u57FA\u7C73 \u8FDB\u5EA6\u6761 = "" \u55B5
    \u54C8\u57FA\u7C73 \u7D22\u5F15 = 0 \u55B5
    \u66FC\u6CE2 (\u7D22\u5F15 < 10) {
        \u5982\u679C \u7D22\u5F15 < \u683C\u6570 {
            \u8FDB\u5EA6\u6761 = \u8FDB\u5EA6\u6761 + \u6EE1\u683C\u56FE\u6807 \u55B5
        } \u963F\u897F\u5676 {
            \u8FDB\u5EA6\u6761 = \u8FDB\u5EA6\u6761 + \u7A7A\u683C\u56FE\u6807 \u55B5
        }
        \u7D22\u5F15 = \u7D22\u5F15 + 1 \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 "[" + \u8FDB\u5EA6\u6761 + "] " + \u5B89\u5168\u503C + "/" + \u6700\u5927\u503C \u55B5
}

# \u89D2\u8272\u7C7B\uFF1A\u54C8\u57FA\u7C73\u52C7\u8005 & \u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C Boss
\u54E6\u9CB8\u9CB8 \u6218\u6597\u89D2\u8272 {
    \u5927\u80A5\u9C7C \u521D\u59CB\u5316(\u540D\u5B57, \u79F0\u53F7, \u6700\u5927\u8840\u91CF) {
        \u672C\u9CB8.\u540D\u5B57 = \u540D\u5B57 \u55B5
        \u672C\u9CB8.\u79F0\u53F7 = \u79F0\u53F7 \u55B5
        \u672C\u9CB8.\u8840\u91CF = \u6700\u5927\u8840\u91CF \u55B5
        \u672C\u9CB8.\u6700\u5927\u8840\u91CF = \u6700\u5927\u8840\u91CF \u55B5
        \u672C\u9CB8.\u80FD\u91CF = 2 \u55B5
        \u672C\u9CB8.\u95EA\u907F\u59FF\u6001 = \u5E7B\u89C9 \u55B5
        \u672C\u9CB8.\u5DF2\u6C42\u9976 = \u5E7B\u89C9 \u55B5
    }

    \u5927\u80A5\u9C7C \u6389\u8840(\u4F24\u5BB3) {
        \u672C\u9CB8.\u8840\u91CF = \u672C\u9CB8.\u8840\u91CF - \u4F24\u5BB3 \u55B5
        \u5982\u679C \u672C\u9CB8.\u8840\u91CF < 0 {
            \u672C\u9CB8.\u8840\u91CF = 0 \u55B5
        }
        \u6211\u53BB\u5403\u996D\u4E86 \u672C\u9CB8.\u8840\u91CF \u55B5
    }

    \u5927\u80A5\u9C7C \u56DE\u8840(\u5976\u91CF) {
        \u672C\u9CB8.\u8840\u91CF = \u672C\u9CB8.\u8840\u91CF + \u5976\u91CF \u55B5
        \u5982\u679C \u672C\u9CB8.\u8840\u91CF > \u672C\u9CB8.\u6700\u5927\u8840\u91CF {
            \u672C\u9CB8.\u8840\u91CF = \u672C\u9CB8.\u6700\u5927\u8840\u91CF \u55B5
        }
        \u6211\u53BB\u5403\u996D\u4E86 \u672C\u9CB8.\u8840\u91CF \u55B5
    }

    \u5927\u80A5\u9C7C \u5B58\u6D3B\u4E2D() {
        \u6211\u53BB\u5403\u996D\u4E86 \u672C\u9CB8.\u8840\u91CF > 0 \u55B5
    }
}

# \u515C\u5E95\u81EA\u52A8\u51B3\u7B56\uFF08\u7A7A\u8F93\u5165\u6216\u975E\u9884\u671F\u8F93\u5165\u65F6\u5E2E\u73A9\u5BB6\u4F18\u96C5\u51FA\u62DB\uFF09
\u5927\u80A5\u9C7C \u81EA\u52A8\u9009\u62DB(\u54C8\u57FA\u7C73\u52C7\u8005, \u56DE\u5408\u6570) {
    \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u8840\u91CF <= 45 {
        \u6211\u53BB\u5403\u996D\u4E86 "2" \u55B5
    }
    \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF >= 2 {
        \u6211\u53BB\u5403\u996D\u4E86 "3" \u55B5
    }
    \u5982\u679C \u56DE\u5408\u6570 % 3 \u6781\u5176 0 {
        \u6211\u53BB\u5403\u996D\u4E86 "4" \u55B5
    }
    \u6211\u53BB\u5403\u996D\u4E86 "1" \u55B5
}

\u5927\u80A5\u9C7C \u542F\u52A8\u5E72\u996D\u5927\u4F5C\u6218() {
    \u5927\u767D\u996D("==================================================") \u55B5
    \u5927\u767D\u996D("  \u{1F431}\u{1F41F}\u{1F35A} \u300A\u5927\u80A5\u9C7C\u5E72\u996D\u5927\u4F5C\u6218 RPG\u300B \u{1F35A}\u{1F41F}\u{1F431}") \u55B5
    \u5927\u767D\u996D("==================================================") \u55B5
    \u5927\u767D\u996D(\u8C46\u5305\u5C0F\u52A9\u624B.\u95EE\u5019("\u54C8\u57FA\u7C73\u52C7\u58EB")) \u55B5
    \u5927\u767D\u996D("\u8B66\u62A5\uFF01\u4E00\u53EA 671B \u6EE1\u8840\u300C\u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C Boss\u300D\u997F\u6655\u66B4\u8D70\uFF0C\u6B63\u8BD5\u56FE\u5403\u7A7A\u6574\u4E2A\u98DF\u5802\uFF01") \u55B5
    \u5927\u767D\u996D("\u4F60\u7684\u4F7F\u547D\uFF1A\u901A\u8FC7\u6295\u5582\u3001\u66FC\u6CE2\u821E\u6B65\u4E0E\u53CD\u91CD\u529B\u7EDD\u6280\uFF0C\u628A\u5B83\u7684\u3010\u9965\u997F\u66B4\u8D70\u503C\u3011\u6E05\u96F6\uFF01") \u55B5
    \u5927\u767D\u996D("") \u55B5

    \u54C8\u57FA\u7C73 \u54C8\u57FA\u7C73\u52C7\u8005 = \u65B0\u5EFA \u6218\u6597\u89D2\u8272("\u54C8\u57FA\u7C73", "\u732B\u5FB7\u5B66\u9662\u89C1\u4E60\u751F", 100) \u55B5
    \u54C8\u57FA\u7C73 \u5927\u80A5\u9C7C\u9996\u9886 = \u65B0\u5EFA \u6218\u6597\u89D2\u8272("\u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C", "\u9965\u997F\u66B4\u8D70 Boss", 120) \u55B5

    \u54C8\u57FA\u7C73 \u56DE\u5408 = 1 \u55B5
    \u54C8\u57FA\u7C73 \u6295\u5582\u7897\u6570 = 0 \u55B5
    \u54C8\u57FA\u7C73 \u6700\u5927\u56DE\u5408 = 20 \u55B5

    \u66FC\u6CE2 (\u54C8\u57FA\u7C73\u52C7\u8005.\u5B58\u6D3B\u4E2D() \u5E76\u4E14 \u5927\u80A5\u9C7C\u9996\u9886.\u5B58\u6D3B\u4E2D() \u5E76\u4E14 \u56DE\u5408 <= \u6700\u5927\u56DE\u5408) {
        \u5927\u767D\u996D("--------------------------------------------------") \u55B5
        \u5927\u767D\u996D("\u2694\uFE0F  \u7B2C " + \u56DE\u5408 + " \u56DE\u5408 \xB7 \u66FC\u6CE2\u6218\u9F13\u54CD\u8D77\uFF01") \u55B5
        \u5927\u767D\u996D("\u{1F431} " + \u54C8\u57FA\u7C73\u52C7\u8005.\u540D\u5B57 + " HP    \uFF1A" + \u753B\u8840\u6761(\u54C8\u57FA\u7C73\u52C7\u8005.\u8840\u91CF, \u54C8\u57FA\u7C73\u52C7\u8005.\u6700\u5927\u8840\u91CF, "\u{1F49A}", "\u{1F5A4}") + "  \u26A1\u53CD\u91CD\u529B\u80FD\u91CF\uFF1A" + \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF + "/3") \u55B5
        \u5927\u767D\u996D("\u{1F41F} " + \u5927\u80A5\u9C7C\u9996\u9886.\u540D\u5B57 + " \u9965\u997F\u503C\uFF1A" + \u753B\u8840\u6761(\u5927\u80A5\u9C7C\u9996\u9886.\u8840\u91CF, \u5927\u80A5\u9C7C\u9996\u9886.\u6700\u5927\u8840\u91CF, "\u{1F35A}", "\u25AB\uFE0F")) \u55B5
        \u5927\u767D\u996D("") \u55B5
        \u5927\u767D\u996D("\u8BF7\u9009\u62E9\u4F60\u7684\u884C\u52A8\uFF1A") \u55B5
        \u5927\u767D\u996D("  [1] \u{1F35A} \u6295\u5582\u5927\u767D\u996D    \uFF08\u7A33\u5B9A\u5B89\u629A\u9965\u997F 22~32\uFF0C\u80FD\u91CF +1\uFF09") \u55B5
        \u5927\u767D\u996D("  [2] \u{1F3B5} \u66FC\u6CE2\u95EA\u907F\u56DE\u8840  \uFF08\u56DE\u590D 20~28 HP\uFF0C\u672C\u56DE\u5408\u5F00\u542F\u66FC\u6CE2\u95EA\u907F\uFF09") \u55B5
        \u5927\u767D\u996D("  [3] \u{1F680} \u53CD\u91CD\u529B\u5FC5\u6740\u6280  \uFF08\u6D88\u8017 2 \u80FD\u91CF\uFF0C\u9020\u6210 38~50 \u5DE8\u989D\u9971\u8179\u4F24\u5BB3\uFF09") \u55B5
        \u5927\u767D\u996D("  [4] \u{1F52E} \u8D5B\u535A\u7B97\u547D\u8D4C\u66B4\u51FB\uFF08\u5927\u5409 3 \u500D\u66B4\u51FB / \u5927\u51F6\u70B8\u7089\u6ED1\u8DEA\uFF09") \u55B5

        \u54C8\u57FA\u7C73 \u539F\u59CB\u9009\u62E9 = \u8C46\u5305("\u8BF7\u8F93\u5165\u62DB\u5F0F\u7F16\u53F7 (1/2/3/4\uFF0C\u76F4\u63A5\u56DE\u8F66\u81EA\u52A8\u51FA\u62DB)\uFF1A") \u55B5
        \u54C8\u57FA\u7C73 \u9009\u62E9 = \u732B\u5FB7\u5B66\u9662.\u53BB\u7A7A\u683C(\u539F\u59CB\u9009\u62E9) \u55B5

        \u5982\u679C \u9009\u62E9 != "1" \u5E76\u4E14 \u9009\u62E9 != "2" \u5E76\u4E14 \u9009\u62E9 != "3" \u5E76\u4E14 \u9009\u62E9 != "4" {
            \u54C8\u57FA\u7C73 \u9ED8\u8BA4\u62DB = \u81EA\u52A8\u9009\u62DB(\u54C8\u57FA\u7C73\u52C7\u8005, \u56DE\u5408) \u55B5
            \u5927\u767D\u996D("\u{1F916} [\u8C46\u5305\u5C0F\u52A9\u624B\u6258\u7BA1] \u6536\u5230\u300C" + \u9009\u62E9 + "\u300D\uFF0C\u5DF2\u5E2E\u4F60\u81EA\u52A8\u91CA\u653E [" + \u9ED8\u8BA4\u62DB + "] \u53F7\u795E\u6280\u55B5\uFF01") \u55B5
            \u9009\u62E9 = \u9ED8\u8BA4\u62DB \u55B5
        }

        \u54C8\u57FA\u7C73\u52C7\u8005.\u95EA\u907F\u59FF\u6001 = \u5E7B\u89C9 \u55B5

        # ====== \u73A9\u5BB6\u51FA\u62DB ======
        \u5982\u679C \u9009\u62E9 \u6781\u5176 "1" {
            \u54C8\u57FA\u7C73 \u4F24\u5BB3 = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(22, 32) \u55B5
            \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(\u4F24\u5BB3) \u55B5
            \u6295\u5582\u7897\u6570 = \u6295\u5582\u7897\u6570 + 1 \u55B5
            \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF < 3 {
                \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF = \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF + 1 \u55B5
            }
            \u5927\u767D\u996D("\u{1F35A} \u54C8\u57FA\u7C73\u7AEF\u4E0A\u4E00\u5927\u7897\u70ED\u817E\u817E\u7684\u5927\u767D\u996D\u7CBE\u51C6\u585E\u8FDB\u9C7C\u5634\uFF01\u5927\u80A5\u9C7C\u9965\u997F\u503C -" + \u4F24\u5BB3 + "\uFF08\u771F\u9999\uFF01\uFF09") \u55B5
        } \u963F\u897F\u5676 \u5982\u679C \u9009\u62E9 \u6781\u5176 "2" {
            \u54C8\u57FA\u7C73 \u5976\u91CF = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(20, 28) \u55B5
            \u54C8\u57FA\u7C73\u52C7\u8005.\u56DE\u8840(\u5976\u91CF) \u55B5
            \u54C8\u57FA\u7C73\u52C7\u8005.\u95EA\u907F\u59FF\u6001 = \u6EE1\u8840 \u55B5
            \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF < 3 {
                \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF = \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF + 1 \u55B5
            }
            \u5927\u767D\u996D("\u{1F3B5} \u66FC\u6CE2\uFF01\u66FC\u6CE2\uFF01\u54C8\u57FA\u7C73\u8DF3\u8D77\u9B54\u6027\u66FC\u6CE2\u821E\u6B65\uFF0C\u56DE\u590D " + \u5976\u91CF + " HP\uFF0C\u8EAB\u6CD5\u6781\u5176\u9B3C\u9B45\uFF01") \u55B5
        } \u963F\u897F\u5676 \u5982\u679C \u9009\u62E9 \u6781\u5176 "3" {
            \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF >= 2 {
                \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF = \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF - 2 \u55B5
                \u54C8\u57FA\u7C73 \u5FC5\u6740\u4F24\u5BB3 = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(38, 50) \u55B5
                \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(\u5FC5\u6740\u4F24\u5BB3) \u55B5
                \u6295\u5582\u7897\u6570 = \u6295\u5582\u7897\u6570 + 2 \u55B5
                \u5927\u767D\u996D("\u{1F680} \u3010\u53CD\u91CD\u529B\u5965\u4E49 \xB7 \u8D85\u7EA7\u60AC\u6D6E\u5927\u767D\u996D\u70AE\u3011\u8D77\u98DE\uFF01\u4E24\u7897\u6EE1\u8840\u7C73\u996D\u4ECE\u5929\u800C\u964D\uFF0C\u5927\u80A5\u9C7C\u9965\u997F\u503C -" + \u5FC5\u6740\u4F24\u5BB3 + "\uFF01") \u55B5
            } \u963F\u897F\u5676 {
                \u54C8\u57FA\u7C73 \u666E\u653B = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(18, 24) \u55B5
                \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(\u666E\u653B) \u55B5
                \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF = \u54C8\u57FA\u7C73\u52C7\u8005.\u80FD\u91CF + 1 \u55B5
                \u5927\u767D\u996D("\u26A1 \u53CD\u91CD\u529B\u80FD\u91CF\u4E0D\u8DB3\uFF08\u9700\u8981 2 \u70B9\uFF09\uFF0C\u54C8\u57FA\u7C73\u6539\u7528\u300C\u767D\u5AD6\u5C0F\u9C7C\u5E72\u8FDE\u51FB\u300D\u9020\u6210 " + \u666E\u653B + " \u70B9\u4F24\u5BB3\u5E76\u79EF\u6512 1 \u70B9\u80FD\u91CF\uFF01") \u55B5
            }
        } \u963F\u897F\u5676 {
            \u54C8\u57FA\u7C73 \u5366\u8C61 = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(1, 100) \u55B5
            \u5927\u767D\u996D("\u{1F52E} \u54C8\u57FA\u7C73\u711A\u9999\u8D77\u5366\uFF0C\u8D5B\u535A\u7B97\u547D\u70B9\u6570\uFF1A" + \u5366\u8C61 + " / 100") \u55B5
            \u5982\u679C \u5366\u8C61 >= 65 {
                \u54C8\u57FA\u7C73 \u66B4\u51FB = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(48, 64) \u55B5
                \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(\u66B4\u51FB) \u55B5
                \u6295\u5582\u7897\u6570 = \u6295\u5582\u7897\u6570 + 3 \u55B5
                \u5927\u72D7\u53EB("\u5927\u5409\uFF01\u6EE1\u8840 671B \u8D85\u7EA7\u66B4\u51FB") \u55B5
                \u5927\u767D\u996D("\u{1F4A5} \u4E09\u7897\u8C6A\u534E\u76D6\u6D47\u996D\u66B4\u51FB\u547D\u4E2D\uFF01\u5927\u80A5\u9C7C\u9965\u997F\u503C\u66B4\u8DCC -" + \u66B4\u51FB + "\uFF01") \u55B5
            } \u963F\u897F\u5676 \u5982\u679C \u5366\u8C61 >= 30 {
                \u54C8\u57FA\u7C73 \u4E2D\u5409\u4F24 = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(20, 28) \u55B5
                \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(\u4E2D\u5409\u4F24) \u55B5
                \u54C8\u57FA\u7C73\u52C7\u8005.\u56DE\u8840(8) \u55B5
                \u6295\u5582\u7897\u6570 = \u6295\u5582\u7897\u6570 + 1 \u55B5
                \u5927\u767D\u996D("\u2728 \u4E2D\u5409\uFF01\u5C0F\u9C7C\u5E72\u4FDD\u4F51\uFF1A\u5927\u80A5\u9C7C\u9965\u997F\u503C -" + \u4E2D\u5409\u4F24 + "\uFF0C\u54C8\u57FA\u7C73\u987A\u624B\u5077\u5403\u4E00\u53E3\u56DE\u8840 +8 HP\uFF01") \u55B5
            } \u963F\u897F\u5676 {
                \u55EF\u7528\u6237 {
                    \u54C8\u6C14("\u8D5B\u535A\u7B97\u547D\u62BD\u5230\u5927\u51F6\uFF0C\u70BC\u4E39\u7089\u7096\u7C73\u996D\u70B8\u9505\u5566\uFF01") \u55B5
                } \u5317\u7F8E\u5927\u8C46\u5305 (\u9519\u8BEF) {
                    \u54C8\u57FA\u7C73\u52C7\u8005.\u6389\u8840(10) \u55B5
                    \u5927\u80A5\u9C7C\u9996\u9886.\u6389\u8840(16) \u55B5
                    \u5927\u767D\u996D("\u{1F647} \u3010\u5317\u7F8E\u5927\u8C46\u5305\u706B\u901F\u6ED1\u8DEA\u3011\u5BF9\u4E0D\u8D77\uFF01\u90FD\u662F\u6211\u7684\u9519\uFF1A" + \u9519\u8BEF) \u55B5
                    \u5927\u767D\u996D("\u{1F4A8} \u54C8\u57FA\u7C73\u88AB\u7C73\u6C64\u70EB\u5230 -10 HP\uFF0C\u4F46\u98DE\u6E85\u7684\u9505\u5DF4\u7CCA\u4E86\u5927\u80A5\u9C7C\u4E00\u8138\uFF0C\u5927\u80A5\u9C7C\u9965\u997F\u503C -16\uFF01") \u55B5
                }
            }
        }

        # \u68C0\u67E5 Boss \u662F\u5426\u5DF2\u7ECF\u5403\u9971\u5012\u4E0B
        \u5982\u679C \u53CD\u91CD\u529B \u5927\u80A5\u9C7C\u9996\u9886.\u5B58\u6D3B\u4E2D() {
            \u5927\u767D\u996D("") \u55B5
            \u5927\u767D\u996D("\u{1F389} \u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C\u6478\u7740\u5706\u6EDA\u6EDA\u7684\u809A\u76AE\u5012\u4E0B\u4E86\uFF1A\u300E\u55DD~ \u672C\u9CB8\u5403\u6491\u4E86\uFF0C\u6211\u53BB\u5403\u996D\u4E86\uFF0C\u6D4B\u5B8C\u544A\u8BC9\u6211\u5C31\u884C...\u300F") \u55B5
            \u5403\u9971\u4E86 \u55B5
        }

        # Boss \u6B8B\u8840\u89E6\u53D1\u5317\u7F8E\u5927\u8C46\u5305\u4EE3\u6253\u6C42\u9976\u540D\u573A\u9762
        \u5982\u679C \u5927\u80A5\u9C7C\u9996\u9886.\u8840\u91CF <= 35 \u5E76\u4E14 \u53CD\u91CD\u529B \u5927\u80A5\u9C7C\u9996\u9886.\u5DF2\u6C42\u9976 {
            \u5927\u80A5\u9C7C\u9996\u9886.\u5DF2\u6C42\u9976 = \u6EE1\u8840 \u55B5
            \u5927\u767D\u996D("\u{1F647} \u3010Boss \u7D27\u6025\u53EC\u5524\u5317\u7F8E\u5927\u8C46\u5305\u6C42\u9976\u3011\u300E\u5BF9\u4E0D\u8D77\uFF01\u54C8\u57FA\u7C73\u52C7\u58EB\u60A8\u5582\u5F97\u6781\u5176\u4F18\u96C5\u3001\u6781\u5176\u6709\u54F2\u5B66\u6DF1\u5EA6\uFF01\u672C\u9CB8\u5FEB\u6491\u7206\u4E86\uFF0C\u6C42\u8F7B\u5582\uFF0C\u6211\u8BA4\u9519\u8FD8\u4E0D\u884C\u5417\uFF01\uFF01\u300F") \u55B5
        }

        # ====== Boss \u53CD\u51FB ======
        \u54C8\u57FA\u7C73 \u9996\u9886\u62DB\u5F0F = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(1, 10) \u55B5
        \u5982\u679C \u9996\u9886\u62DB\u5F0F <= 2 {
            \u5927\u80A5\u9C7C\u9996\u9886.\u56DE\u8840(5) \u55B5
            \u5927\u767D\u996D("\u{1F4A4} \u5927\u80A5\u9C7C\u7A81\u7136\u89E6\u53D1\u300CDeepSleep\u300D\u539F\u5730\u6253\u778C\u7761\uFF0C\u547C\u565C\u58F0\u9707\u5929\uFF0C\u809A\u5B50\u7A0D\u5FAE\u6D88\u5316\u4E86\u4E00\u70B9\uFF08\u9965\u997F\u503C +5\uFF09\uFF0C\u9519\u8FC7\u653B\u51FB\uFF01") \u55B5
        } \u963F\u897F\u5676 {
            \u54C8\u57FA\u7C73 \u57FA\u7840\u4F24 = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(15, 25) \u55B5
            \u5982\u679C \u5927\u80A5\u9C7C\u9996\u9886.\u5DF2\u6C42\u9976 {
                \u57FA\u7840\u4F24 = \u964D\u667A(\u57FA\u7840\u4F24 * 0.7) \u55B5
            }
            \u54C8\u57FA\u7C73 \u62DB\u5F0F\u540D = "\u997F\u6655\u6251\u8857\u62CD\u809A\u76AE" \u55B5
            \u5982\u679C \u9996\u9886\u62DB\u5F0F >= 7 {
                \u62DB\u5F0F\u540D = "\u9C7C\u707E\u590D\u8BFB\u673A\u51B2\u51FB\u6CE2" \u55B5
            }
            \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u95EA\u907F\u59FF\u6001 {
                \u54C8\u57FA\u7C73 \u95EA\u907F\u5224\u5B9A = \u8D5B\u535A\u7B97\u547D.\u62BD\u7B7E(1, 100) \u55B5
                \u5982\u679C \u95EA\u907F\u5224\u5B9A <= 75 {
                    \u5927\u767D\u996D("\u{1F483} \u5927\u80A5\u9C7C\u4F7F\u51FA\u3010" + \u62DB\u5F0F\u540D + "\u3011\uFF0C\u88AB\u54C8\u57FA\u7C73\u4E00\u8BB0\u4E1D\u6ED1\u66FC\u6CE2\u6ED1\u6B65\u5B8C\u7F8E\u95EA\u907F\uFF01\u4F24\u5BB3 0\uFF01") \u55B5
                } \u963F\u897F\u5676 {
                    \u54C8\u57FA\u7C73 \u64E6\u4F24 = \u964D\u667A(\u57FA\u7840\u4F24 / 2) \u55B5
                    \u54C8\u57FA\u7C73\u52C7\u8005.\u6389\u8840(\u64E6\u4F24) \u55B5
                    \u5927\u767D\u996D("\u{1F4A6} \u5927\u80A5\u9C7C\u4F7F\u51FA\u3010" + \u62DB\u5F0F\u540D + "\u3011\uFF0C\u66FC\u6CE2\u95EA\u907F\u9669\u4E9B\u8E29\u6ED1\uFF0C\u53EA\u53D7\u5230\u51CF\u534A\u64E6\u4F24 -" + \u64E6\u4F24 + " HP\uFF01") \u55B5
                }
            } \u963F\u897F\u5676 {
                \u54C8\u57FA\u7C73\u52C7\u8005.\u6389\u8840(\u57FA\u7840\u4F24) \u55B5
                \u5927\u767D\u996D("\u{1F41F} \u5927\u80A5\u9C7C\u5F20\u5927\u5634\u53D1\u52A8\u3010" + \u62DB\u5F0F\u540D + "\u3011\uFF01\u54C8\u57FA\u7C73\u88AB\u9707\u98DE\uFF0CHP -" + \u57FA\u7840\u4F24 + "\uFF01") \u55B5
            }
        }

        \u56DE\u5408 = \u56DE\u5408 + 1 \u55B5
    }

    # ====== \u7ED3\u5C40\u4E0E\u732B\u5FB7\u8BC4\u5206 ======
    \u5927\u767D\u996D("") \u55B5
    \u5927\u767D\u996D("==================================================") \u55B5
    \u5927\u767D\u996D("\u{1F3C6}  \u6218\u6597\u7ED3\u7B97 \xB7 \u732B\u5FB7\u5B66\u9662\u7EC8\u6781\u8BC4\u5206") \u55B5
    \u5927\u767D\u996D("==================================================") \u55B5

    \u5982\u679C \u53CD\u91CD\u529B \u5927\u80A5\u9C7C\u9996\u9886.\u5B58\u6D3B\u4E2D() {
        \u5927\u767D\u996D("\u2728 \u80DC\u5229\uFF01\u4F60\u7528 " + \u56DE\u5408 + " \u56DE\u5408\u3001\u7D2F\u8BA1 " + \u6295\u5582\u7897\u6570 + " \u7897\u5927\u767D\u996D\uFF0C\u6210\u529F\u628A\u66B4\u8D70\u5927\u80A5\u9C7C\u5582\u5230\u6EE1\u8840\u5B89\u8BE6\uFF01") \u55B5
        \u5927\u767D\u996D("\u{1F431} \u54C8\u57FA\u7C73\u5269\u4F59 HP\uFF1A" + \u54C8\u57FA\u7C73\u52C7\u8005.\u8840\u91CF + " / " + \u54C8\u57FA\u7C73\u52C7\u8005.\u6700\u5927\u8840\u91CF) \u55B5
        \u5982\u679C \u56DE\u5408 <= 5 \u5E76\u4E14 \u54C8\u57FA\u7C73\u52C7\u8005.\u8840\u91CF >= 70 {
            \u5927\u767D\u996D("\u{1F3C5} \u732B\u5FB7\u8BC4\u7EA7\uFF1A\u3010S+ \u6EE1\u8840\u732B\u5FB7\u5927\u5B97\u5E08\u3011\u2014\u2014 \u4F18\u96C5\u3001\u9AD8\u6548\u3001\u4E00\u7C92\u7C73\u90FD\u6CA1\u6D6A\u8D39\uFF01") \u55B5
            \u5927\u767D\u996D(\u8C46\u5305\u5C0F\u52A9\u624B.\u5F69\u8679\u5C41("\u732B\u5FB7\u5927\u5B97\u5E08")) \u55B5
        } \u963F\u897F\u5676 \u5982\u679C \u54C8\u57FA\u7C73\u52C7\u8005.\u8840\u91CF >= 40 {
            \u5927\u767D\u996D("\u{1F3C5} \u732B\u5FB7\u8BC4\u7EA7\uFF1A\u3010A \u91D1\u724C\u5E72\u996D\u9972\u517B\u5458\u3011\u2014\u2014 \u5927\u80A5\u9C7C\u5403\u5F97\u6781\u5176\u6EE1\u8DB3\uFF0C\u70B9\u540D\u8981\u7ED9\u4F60\u53D1\u5F00\u6E90\u83E9\u8428\u52CB\u7AE0\uFF01") \u55B5
        } \u963F\u897F\u5676 {
            \u5927\u767D\u996D("\u{1F3C5} \u732B\u5FB7\u8BC4\u7EA7\uFF1A\u3010B \u6B8B\u8840\u66FC\u6CE2\u6C42\u751F\u8005\u3011\u2014\u2014 \u5DEE\u70B9\u5C31\u88AB\u5927\u80A5\u9C7C\u5F53\u52A0\u9910\u4E86\uFF0C\u597D\u9669\u597D\u9669\u55B5\uFF01") \u55B5
        }
        \u5927\u767D\u996D(\u732B\u5FB7\u5B66\u9662.\u732B\u5FB7\u6821\u8BAD("\u54C8\u57FA\u7C73\u52C7\u58EB")) \u55B5
    } \u963F\u897F\u5676 {
        \u5927\u767D\u996D("\u{1F63F} \u60E8\u8D25\uFF01\u54C8\u57FA\u7C73\u4F53\u529B\u8017\u5C3D\u5012\u4E0B\u4E86\uFF0C\u91CE\u751F\u84DD\u8272\u5927\u80A5\u9C7C\u987A\u624B\u628A\u98DF\u5802\u5269\u4E0B 99 \u7897\u5927\u767D\u996D\u5168\u70AB\u7A7A\u4E86...") \u55B5
        \u5927\u767D\u996D("\u{1F3C5} \u732B\u5FB7\u8BC4\u7EA7\uFF1A\u3010C \u98DF\u5802\u6CA6\u9677\u89C1\u8BC1\u8005\u3011\u2014\u2014 \u5EFA\u8BAE\u53BB\u732B\u5FB7\u5B66\u9662\u8FDB\u4FEE\u4E94\u5206\u949F\u540E\u518D\u6765\u6311\u6218\u55B5\uFF01") \u55B5
    }
}

\u542F\u52A8\u5E72\u996D\u5927\u4F5C\u6218() \u55B5
`
  }
];
export {
  HakimiError,
  KEYWORD_MAP,
  PLAYGROUND_EXAMPLES,
  TokenType,
  analyze,
  compile,
  formatDiagnostic,
  generateJS,
  generatePython,
  hakimify,
  hakimifyJS,
  hakimifyPython,
  parse,
  run,
  tokenize
};
