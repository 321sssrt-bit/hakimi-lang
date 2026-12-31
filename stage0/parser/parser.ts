import { TokenType, type Token, type SourceSpan } from '../types/tokens.js';
import type {
  Program,
  Statement,
  Expression,
  VarDecl,
  FunctionDecl,
  ClassDecl,
  ImportStmt,
  ReturnStmt,
  IfStmt,
  WhileStmt,
  ForInStmt,
  TryStmt,
  ThrowStmt,
  BreakStmt,
  ContinueStmt,
  ExitStmt,
  TodoStmt,
  ResetStmt,
  BlockStmt,
  ExprStmt,
  ObjectProperty,
  BinaryOperator,
  UnaryOperator,
  AssignOperator,
  ArrowFuncExpr,
} from '../types/ast.js';
import type { HakimiDiagnostic } from '../types/diagnostics.js';

class ParseError extends Error {
  constructor(message?: string) {
    super(message);
    this.name = 'ParseError';
  }
}

const DEFAULT_SPAN: SourceSpan = {
  start: { line: 1, column: 1, offset: 0 },
  end: { line: 1, column: 1, offset: 0 },
};

const STATEMENT_SYNC_TOKENS = new Set<TokenType>([
  TokenType.KW_EXPORT,
  TokenType.KW_HAKIMI,
  TokenType.KW_DAFEIYU,
  TokenType.KW_CLASS,
  TokenType.KW_IMPORT,
  TokenType.KW_FROM_IMPORT,
  TokenType.KW_IF,
  TokenType.KW_MANBO,
  TokenType.KW_TRY,
  TokenType.KW_RETURN,
  TokenType.KW_THROW,
  TokenType.KW_PANIC,
  TokenType.KW_CONTINUE,
  TokenType.KW_BREAK,
  TokenType.KW_EXIT,
  TokenType.KW_TODO,
  TokenType.KW_RESET,
]);

function makeSpan(start: SourceSpan, end: SourceSpan): SourceSpan {
  return {
    start: start.start,
    end: end.end,
  };
}

function isKeywordToken(type: TokenType): boolean {
  return type.startsWith('KW_');
}

function isIdentifierOrKeyword(type: TokenType): boolean {
  return type === TokenType.IDENTIFIER || isKeywordToken(type);
}

class Parser {
  private readonly tokens: Token[];
  private readonly eofToken: Token;
  private pos = 0;
  private readonly diagnostics: HakimiDiagnostic[] = [];

  constructor(tokens: Token[]) {
    this.tokens = tokens;
    const last = tokens.length > 0 ? tokens[tokens.length - 1] : undefined;
    if (last && last.type === TokenType.EOF) {
      this.eofToken = last;
    } else {
      const endPos = last ? last.span.end : DEFAULT_SPAN.end;
      this.eofToken = {
        type: TokenType.EOF,
        value: '',
        span: { start: endPos, end: endPos },
      };
    }
  }

  public parseProgram(): { program: Program; diagnostics: HakimiDiagnostic[] } {
    const startSpan = this.tokens.length > 0 ? this.tokens[0].span : this.eofToken.span;
    const body: Statement[] = [];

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

      // 防止任何异常路径导致死循环
      if (this.pos === beforePos && !this.isAtEnd()) {
        this.advance();
      }
    }

    const endSpan = body.length > 0 ? body[body.length - 1].span : this.eofToken.span;
    const program: Program = {
      kind: 'Program',
      body,
      span: makeSpan(startSpan, endSpan),
    };

    return { program, diagnostics: this.diagnostics };
  }

  // =========================================================================
  // Token navigation helpers
  // =========================================================================

  private peek(offset = 0): Token {
    const idx = this.pos + offset;
    if (idx < 0 || idx >= this.tokens.length) {
      return this.eofToken;
    }
    return this.tokens[idx];
  }

  private current(): Token {
    return this.peek(0);
  }

  private previous(): Token {
    if (this.pos <= 0) {
      return this.tokens[0] ?? this.eofToken;
    }
    return this.tokens[Math.min(this.pos - 1, this.tokens.length - 1)] ?? this.eofToken;
  }

  private isAtEnd(): boolean {
    return this.current().type === TokenType.EOF;
  }

  private check(type: TokenType): boolean {
    return this.current().type === type;
  }

  private advance(): Token {
    const tok = this.current();
    if (!this.isAtEnd()) {
      this.pos++;
    }
    return tok;
  }

  private match(...types: TokenType[]): Token | null {
    for (const type of types) {
      if (this.check(type)) {
        return this.advance();
      }
    }
    return null;
  }

  private skipNewlines(): void {
    while (this.check(TokenType.NEWLINE)) {
      this.advance();
    }
  }

  private skipTrivia(): void {
    while (
      this.check(TokenType.NEWLINE) ||
      this.check(TokenType.SEMICOLON) ||
      this.check(TokenType.KW_MIAO)
    ) {
      this.advance();
    }
  }

  private peekAfterNewlines(): Token {
    let offset = 0;
    while (this.peek(offset).type === TokenType.NEWLINE) {
      offset++;
    }
    return this.peek(offset);
  }

  private isAtStatementBoundary(): boolean {
    const t = this.current().type;
    return (
      t === TokenType.KW_MIAO ||
      t === TokenType.NEWLINE ||
      t === TokenType.SEMICOLON ||
      t === TokenType.RBRACE ||
      t === TokenType.EOF
    );
  }

  private expect(type: TokenType, code: string, message: string, hint?: string): Token {
    if (this.check(type)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }

  private expectIdentifier(code: string, message: string, hint?: string): Token {
    if (this.check(TokenType.IDENTIFIER)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }

  private expectPropertyName(code: string, message: string, hint?: string): Token {
    if (isIdentifierOrKeyword(this.current().type)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }

  private error(code: string, message: string, span?: SourceSpan, hint?: string): void {
    this.diagnostics.push({
      severity: 'error',
      persona: '猫德学院',
      code,
      message,
      span: span ?? this.current().span,
      hint,
    });
  }

  private synchronize(stmtStartPos: number, stopAtRBrace: boolean): void {
    // 若抛出错误前一个 token 都没消费，先跨过当前出错 token（除非在块内遇到 `}`）
    if (this.pos === stmtStartPos && !this.isAtEnd()) {
      if (stopAtRBrace && this.check(TokenType.RBRACE)) {
        return;
      }
      this.advance();
    }

    while (!this.isAtEnd()) {
      const t = this.current().type;
      if (t === TokenType.KW_MIAO || t === TokenType.SEMICOLON || t === TokenType.NEWLINE) {
        this.advance();
        return;
      }
      if (t === TokenType.RBRACE) {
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

  private consumeTerminator(fallbackEndSpan: SourceSpan): {
    terminatedWithMiao: boolean;
    endSpan: SourceSpan;
  } {
    if (this.check(TokenType.KW_MIAO)) {
      const miao = this.advance();
      return { terminatedWithMiao: true, endSpan: miao.span };
    }
    if (this.check(TokenType.SEMICOLON)) {
      const semi = this.advance();
      return { terminatedWithMiao: false, endSpan: semi.span };
    }
    if (this.check(TokenType.NEWLINE)) {
      this.advance();
      return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
    }
    if (this.check(TokenType.RBRACE) || this.isAtEnd()) {
      return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
    }

    this.error(
      'HKM1001',
      `语句末尾缺少「喵」、分号或换行，却遇到了「${this.current().value || this.current().type}」`,
      this.current().span,
      '在猫德学院，每句话说完记得加个「喵」或者换行哦！',
    );
    return { terminatedWithMiao: false, endSpan: fallbackEndSpan };
  }

  // =========================================================================
  // Statements
  // =========================================================================

  private parseStatement(): Statement | null {
    const tok = this.current();

    switch (tok.type) {
      case TokenType.KW_EXPORT:
        return this.parseExportDecl();

      case TokenType.KW_HAKIMI:
        return this.parseVarDecl(false, tok.span);

      case TokenType.KW_DAFEIYU:
        return this.parseFunctionDecl(false, false, tok.span);

      case TokenType.KW_ANTIGRAVITY:
        if (this.peek(1).type === TokenType.KW_DAFEIYU) {
          this.advance(); // consume 反重力
          return this.parseFunctionDecl(true, false, tok.span);
        }
        return this.parseExprStmt();

      case TokenType.KW_CLASS:
        return this.parseClassDecl(false, tok.span);

      case TokenType.KW_IMPORT:
        return this.parseImportStmt();

      case TokenType.KW_FROM_IMPORT:
        return this.parseFromImportStmt();

      case TokenType.KW_IF:
        return this.parseIfStmt();

      case TokenType.KW_MANBO:
        return this.parseLoopStmt();

      case TokenType.KW_TRY:
        return this.parseTryStmt();

      case TokenType.KW_RETURN:
        return this.parseReturnStmt();

      case TokenType.KW_THROW:
        return this.parseThrowStmt(false);

      case TokenType.KW_PANIC:
        return this.parseThrowStmt(true);

      case TokenType.KW_CONTINUE:
        return this.parseContinueStmt();

      case TokenType.KW_BREAK:
        return this.parseBreakStmt();

      case TokenType.KW_EXIT:
        return this.parseExitStmt();

      case TokenType.KW_TODO:
        return this.parseTodoStmt();

      case TokenType.KW_RESET:
        return this.parseResetStmt();

      case TokenType.LBRACE:
        return this.parseBlock();

      case TokenType.RBRACE:
        this.error(
          'HKM1002',
          '出现了多余的右花括号「}」，猫猫找不到它对应的左花括号「{」',
          tok.span,
          '检查一下代码块的大括号是不是多打了一个喵！',
        );
        this.advance();
        return null;

      default:
        return this.parseExprStmt();
    }
  }

  private parseExportDecl(): Statement {
    const exportTok = this.advance(); // 开源菩萨

    if (this.check(TokenType.KW_HAKIMI)) {
      return this.parseVarDecl(true, exportTok.span);
    }
    if (this.check(TokenType.KW_DAFEIYU)) {
      return this.parseFunctionDecl(false, true, exportTok.span);
    }
    if (
      this.check(TokenType.KW_ANTIGRAVITY) &&
      this.peek(1).type === TokenType.KW_DAFEIYU
    ) {
      this.advance(); // 反重力
      return this.parseFunctionDecl(true, true, exportTok.span);
    }
    if (this.check(TokenType.KW_CLASS)) {
      return this.parseClassDecl(true, exportTok.span);
    }

    this.error(
      'HKM1003',
      `「开源菩萨」后面只能修饰 哈基米、大肥鱼、反重力 大肥鱼 或 哦鲸鲸，不能修饰「${this.current().value || this.current().type}」`,
      this.current().span,
      '示例：开源菩萨 哈基米 版本 = 1 喵 或 开源菩萨 大肥鱼 打招呼() { ... }',
    );
    throw new ParseError('Invalid export target');
  }

  private parseVarDecl(exported: boolean, startSpan: SourceSpan): VarDecl {
    this.expect(TokenType.KW_HAKIMI, 'HKM1004', '期望关键字「哈基米」');
    const nameTok = this.expectIdentifier(
      'HKM1005',
      `「哈基米」后面需要一个变量名，却遇到了「${this.current().value || this.current().type}」`,
      '给这只哈基米起个名字吧，例如：哈基米 饭量 = 3 喵',
    );

    let initializer: Expression | null = null;
    let lastSpan = nameTok.span;

    if (this.match(TokenType.ASSIGN)) {
      this.skipNewlines();
      initializer = this.parseExpression();
      lastSpan = initializer.span;
    }

    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);

    return {
      kind: 'VarDecl',
      name: nameTok.value,
      initializer,
      exported,
      terminatedWithMiao,
      span: makeSpan(startSpan, endSpan),
    };
  }

  private parseFunctionDecl(
    isAsync: boolean,
    exported: boolean,
    startSpan: SourceSpan,
    isPrivate?: boolean,
  ): FunctionDecl {
    this.expect(TokenType.KW_DAFEIYU, 'HKM1006', '期望关键字「大肥鱼」');

    const nameTok =
      isPrivate !== undefined
        ? this.expectPropertyName(
            'HKM1007',
            `方法定义「大肥鱼」后面需要一个方法名，却遇到了「${this.current().value || this.current().type}」`,
            '例如：大肥鱼 打招呼() { ... }',
          )
        : this.expectIdentifier(
            'HKM1007',
            `函数定义「大肥鱼」后面需要一个函数名，却遇到了「${this.current().value || this.current().type}」`,
            '例如：大肥鱼 喂饭(碗数) { ... }',
          );

    const params = this.parseParamList();
    this.skipNewlines();
    const body = this.parseBlock();

    const decl: FunctionDecl = {
      kind: 'FunctionDecl',
      name: nameTok.value,
      params,
      body,
      isAsync,
      exported,
      span: makeSpan(startSpan, body.span),
    };
    if (isPrivate !== undefined) {
      decl.isPrivate = isPrivate;
    }
    return decl;
  }

  private parseParamList(): string[] {
    this.expect(
      TokenType.LPAREN,
      'HKM1008',
      `函数名后面缺少左括号「(」，却遇到了「${this.current().value || this.current().type}」`,
      '别忘了给大肥鱼加上参数括号 () 喵！',
    );

    const params: string[] = [];
    this.skipNewlines();

    if (!this.check(TokenType.RPAREN)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check(TokenType.RPAREN)) break;

        const param = this.expectIdentifier(
          'HKM1009',
          `参数列表中期望参数名，却遇到了「${this.current().value || this.current().type}」`,
          '参数名必须是合法的标识符喵！',
        );
        params.push(param.value);

        this.skipNewlines();
        if (this.match(TokenType.COMMA)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }

    this.expect(
      TokenType.RPAREN,
      'HKM1010',
      `参数列表缺少右括号「)」，却遇到了「${this.current().value || this.current().type}」`,
      '参数括号要成双成对才符合猫德喵！',
    );

    return params;
  }

  private parseClassDecl(exported: boolean, startSpan: SourceSpan): ClassDecl {
    this.expect(TokenType.KW_CLASS, 'HKM1011', '期望关键字「哦鲸鲸」');

    const nameTok = this.expectIdentifier(
      'HKM1012',
      `「哦鲸鲸」后面需要一个类名，却遇到了「${this.current().value || this.current().type}」`,
      '例如：哦鲸鲸 电子宠物 { ... }',
    );

    let superClass: string | null = null;
    if (this.match(TokenType.KW_EXTENDS)) {
      const superTok = this.expectIdentifier(
        'HKM1013',
        `「继承」后面需要一个父类名，却遇到了「${this.current().value || this.current().type}」`,
        '例如：哦鲸鲸 橘猫 继承 电子宠物 { ... }',
      );
      superClass = superTok.value;
    }

    this.skipNewlines();
    this.expect(
      TokenType.LBRACE,
      'HKM1014',
      `类「${nameTok.value}」定义缺少左花括号「{」`,
      '类体需要用 { ... } 括起来喵！',
    );

    const methods: FunctionDecl[] = [];

    while (!this.isAtEnd()) {
      this.skipTrivia();
      if (this.check(TokenType.RBRACE) || this.isAtEnd()) break;

      const beforePos = this.pos;
      try {
        const memberStart = this.current().span;
        const isPrivate = this.match(TokenType.KW_PRIVATE) !== null;
        const isAsync = this.match(TokenType.KW_ANTIGRAVITY) !== null;

        if (!this.check(TokenType.KW_DAFEIYU)) {
          this.error(
            'HKM1015',
            `类「${nameTok.value}」体内只支持用「大肥鱼」定义方法，却遇到了「${this.current().value || this.current().type}」`,
            this.current().span,
            '类方法写法：[闭源] [反重力] 大肥鱼 方法名(参数) { ... }',
          );
          throw new ParseError('Expected method declaration in class');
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
      TokenType.RBRACE,
      'HKM1016',
      `类「${nameTok.value}」缺少闭合的右花括号「}」`,
      '别忘了把哦鲸鲸的房子「}」关好喵！',
    );

    return {
      kind: 'ClassDecl',
      name: nameTok.value,
      superClass,
      methods,
      exported,
      span: makeSpan(startSpan, closeBrace.span),
    };
  }

  private parseImportStmt(): ImportStmt {
    const startTok = this.advance(); // 南北绿豆
    const moduleTok = this.expectModuleName(
      'HKM1017',
      `「南北绿豆」后面需要模块名，却遇到了「${this.current().value || this.current().type}」`,
      '例如：南北绿豆 赛博算命 喵',
    );

    let alias: string | null = null;
    let lastSpan = moduleTok.span;

    if (this.match(TokenType.KW_AS)) {
      const aliasTok = this.expectIdentifier(
        'HKM1018',
        `「叫」后面需要一个别名，却遇到了「${this.current().value || this.current().type}」`,
        '例如：南北绿豆 赛博算命 叫 算命 喵',
      );
      alias = aliasTok.value;
      lastSpan = aliasTok.span;
    }

    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);

    return {
      kind: 'ImportStmt',
      moduleName: moduleTok.value,
      alias,
      namedImports: null,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseFromImportStmt(): ImportStmt {
    const startTok = this.advance(); // 白嫖
    const moduleTok = this.expectModuleName(
      'HKM1019',
      `「白嫖」后面需要模块名，却遇到了「${this.current().value || this.current().type}」`,
      '例如：白嫖 赛博算命 的 抽签 喵',
    );

    this.expect(
      TokenType.KW_DE,
      'HKM1020',
      `「白嫖 ${moduleTok.value}」后面缺少连接词「的」`,
      `试试写成：白嫖 ${moduleTok.value} 的 成员名 喵`,
    );

    const namedImports: string[] = [];
    const firstMember = this.expectPropertyName(
      'HKM1021',
      `「的」后面需要至少一个要白嫖的成员名，却遇到了「${this.current().value || this.current().type}」`,
      `例如：白嫖 ${moduleTok.value} 的 成员1, 成员2 喵`,
    );
    namedImports.push(firstMember.value);
    let lastSpan = firstMember.span;

    while (this.match(TokenType.COMMA)) {
      const member = this.expectPropertyName(
        'HKM1022',
        `逗号后面需要成员名，却遇到了「${this.current().value || this.current().type}」`,
      );
      namedImports.push(member.value);
      lastSpan = member.span;
    }

    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);

    return {
      kind: 'ImportStmt',
      moduleName: moduleTok.value,
      alias: null,
      namedImports,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private expectModuleName(code: string, message: string, hint?: string): Token {
    if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.STRING)) {
      return this.advance();
    }
    this.error(code, message, this.current().span, hint);
    throw new ParseError(message);
  }

  private parseIfStmt(): IfStmt {
    const startTok = this.advance(); // 如果

    if (this.check(TokenType.LBRACE)) {
      this.error(
        'HKM1023',
        '「如果」后面缺少条件表达式喵！',
        this.current().span,
        '例如：如果 碗数 极其 0 { ... }',
      );
      throw new ParseError('Missing condition after 如果');
    }

    const condition = this.parseExpression();
    this.skipNewlines();
    const consequent = this.parseBlock();

    let alternate: BlockStmt | IfStmt | null = null;
    let endSpan = consequent.span;

    if (this.peekAfterNewlines().type === TokenType.KW_ELSE) {
      this.skipNewlines();
      this.advance(); // 阿西噶 / 否则
      if (this.check(TokenType.KW_IF)) {
        alternate = this.parseIfStmt();
      } else {
        this.skipNewlines();
        alternate = this.parseBlock();
      }
      endSpan = alternate.span;
    }

    return {
      kind: 'IfStmt',
      condition,
      consequent,
      alternate,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseLoopStmt(): WhileStmt | ForInStmt {
    const startTok = this.advance(); // 曼波

    // 形式 1: 曼波 标识符 在 表达式 { ... }
    if (
      this.check(TokenType.IDENTIFIER) &&
      this.peek(1).type === TokenType.KW_IN
    ) {
      const varTok = this.advance();
      this.advance(); // 在
      const iterable = this.parseExpression();
      this.skipNewlines();
      const body = this.parseBlock();
      return {
        kind: 'ForInStmt',
        variable: varTok.value,
        iterable,
        body,
        span: makeSpan(startTok.span, body.span),
      };
    }

    // 形式 2: 曼波 (标识符 在 表达式) { ... }
    if (
      this.check(TokenType.LPAREN) &&
      this.peek(1).type === TokenType.IDENTIFIER &&
      this.peek(2).type === TokenType.KW_IN
    ) {
      this.advance(); // (
      const varTok = this.advance();
      this.advance(); // 在
      const iterable = this.parseExpression();
      this.expect(
        TokenType.RPAREN,
        'HKM1024',
        '曼波遍历条件缺少闭合的右括号「)」',
        '示例：曼波 (鱼 在 鱼塘) { ... }',
      );
      this.skipNewlines();
      const body = this.parseBlock();
      return {
        kind: 'ForInStmt',
        variable: varTok.value,
        iterable,
        body,
        span: makeSpan(startTok.span, body.span),
      };
    }

    // 形式 3: 曼波 (条件) { ... } 或 曼波 条件 { ... }
    if (this.check(TokenType.LBRACE)) {
      this.error(
        'HKM1025',
        '「曼波」后面缺少循环条件喵！',
        this.current().span,
        '例如：曼波 (已吃 < 目标碗数) { ... } 或 曼波 鱼 在 鱼塘 { ... }',
      );
      throw new ParseError('Missing condition after 曼波');
    }

    const condition = this.parseExpression();
    this.skipNewlines();
    const body = this.parseBlock();

    return {
      kind: 'WhileStmt',
      condition,
      body,
      span: makeSpan(startTok.span, body.span),
    };
  }

  private parseTryStmt(): TryStmt {
    const startTok = this.advance(); // 嗯用户
    this.skipNewlines();
    const tryBlock = this.parseBlock();

    let catchParam: string | null = null;
    let catchBlock: BlockStmt | null = null;
    let finallyBlock: BlockStmt | null = null;
    let endSpan = tryBlock.span;

    if (this.peekAfterNewlines().type === TokenType.KW_CATCH) {
      this.skipNewlines();
      this.advance(); // 北美大豆包

      if (this.match(TokenType.LPAREN)) {
        if (!this.check(TokenType.RPAREN)) {
          const paramTok = this.expectIdentifier(
            'HKM1026',
            `「北美大豆包」括号内期望错误变量名，却遇到了「${this.current().value || this.current().type}」`,
            '例如：北美大豆包 (错误) { ... }',
          );
          catchParam = paramTok.value;
        }
        this.expect(
          TokenType.RPAREN,
          'HKM1027',
          '「北美大豆包」的参数缺少右括号「)」',
        );
      } else if (this.check(TokenType.IDENTIFIER)) {
        catchParam = this.advance().value;
      }

      this.skipNewlines();
      catchBlock = this.parseBlock();
      endSpan = catchBlock.span;
    }

    if (this.peekAfterNewlines().type === TokenType.KW_FINALLY) {
      this.skipNewlines();
      this.advance(); // 已深度思考
      this.skipNewlines();
      finallyBlock = this.parseBlock();
      endSpan = finallyBlock.span;
    }

    if (!catchBlock && !finallyBlock) {
      this.error(
        'HKM1028',
        '「嗯用户」代码块后面必须至少跟着「北美大豆包」或「已深度思考」之一',
        endSpan,
        '示例：嗯用户 { ... } 北美大豆包 (错误) { ... }',
      );
    }

    return {
      kind: 'TryStmt',
      tryBlock,
      catchParam,
      catchBlock,
      finallyBlock,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseReturnStmt(): ReturnStmt {
    const startTok = this.advance(); // 我去吃饭了

    let value: Expression | null = null;
    let lastSpan = startTok.span;

    if (!this.isAtStatementBoundary()) {
      value = this.parseExpression();
      lastSpan = value.span;
    }

    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);

    return {
      kind: 'ReturnStmt',
      value,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseThrowStmt(isPanic: boolean): ThrowStmt {
    const startTok = this.advance(); // 哈气 / 彻底怒了
    const kwLabel = isPanic ? '彻底怒了' : '哈气';

    let argument: Expression;
    if (this.isAtStatementBoundary()) {
      this.error(
        'HKM1029',
        `「${kwLabel}」后面需要给出要抛出的错误内容喵！`,
        this.current().span,
        `例如：${kwLabel}("大肥鱼把锅烧穿啦！") 喵`,
      );
      argument = {
        kind: 'StringLiteral',
        value: '',
        span: startTok.span,
      };
    } else if (
      this.check(TokenType.LPAREN) &&
      this.peek(1).type === TokenType.RPAREN
    ) {
      const lp = this.advance();
      const rp = this.advance();
      this.error(
        'HKM1029',
        `「${kwLabel}()」括号里不能为空，请说明一下生气的原因喵！`,
        makeSpan(lp.span, rp.span),
        `例如：${kwLabel}("服务器繁忙！") 喵`,
      );
      argument = {
        kind: 'StringLiteral',
        value: '',
        span: makeSpan(lp.span, rp.span),
      };
    } else {
      argument = this.parseExpression();
    }

    const { terminatedWithMiao, endSpan } = this.consumeTerminator(argument.span);

    return {
      kind: 'ThrowStmt',
      argument,
      isPanic,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseContinueStmt(): ContinueStmt {
    const startTok = this.advance(); // 摸鱼
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(startTok.span);
    return {
      kind: 'ContinueStmt',
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseBreakStmt(): BreakStmt {
    const startTok = this.advance(); // 吃饱了
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(startTok.span);
    return {
      kind: 'BreakStmt',
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseExitStmt(): ExitStmt {
    const startTok = this.advance(); // 拔网线
    const { arg: code, lastSpan } = this.parseOptionalParenArg(startTok.span, '拔网线');
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: 'ExitStmt',
      code,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseTodoStmt(): TodoStmt {
    const startTok = this.advance(); // 画大饼
    const { arg: message, lastSpan } = this.parseOptionalParenArg(startTok.span, '画大饼');
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: 'TodoStmt',
      message,
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseOptionalParenArg(
    fallbackSpan: SourceSpan,
    kwName: string,
  ): { arg: Expression | null; lastSpan: SourceSpan } {
    if (this.match(TokenType.LPAREN)) {
      this.skipNewlines();
      let arg: Expression | null = null;
      if (!this.check(TokenType.RPAREN)) {
        arg = this.parseExpression();
        this.skipNewlines();
      }
      const rp = this.expect(
        TokenType.RPAREN,
        'HKM1030',
        `「${kwName}」缺少闭合的右括号「)」`,
      );
      return { arg, lastSpan: rp.span };
    }

    if (!this.isAtStatementBoundary()) {
      const arg = this.parseExpression();
      return { arg, lastSpan: arg.span };
    }

    return { arg: null, lastSpan: fallbackSpan };
  }

  private parseResetStmt(): ResetStmt {
    const startTok = this.advance(); // 换个主题
    let lastSpan = startTok.span;
    if (this.check(TokenType.LPAREN) && this.peek(1).type === TokenType.RPAREN) {
      this.advance();
      lastSpan = this.advance().span;
    }
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(lastSpan);
    return {
      kind: 'ResetStmt',
      terminatedWithMiao,
      span: makeSpan(startTok.span, endSpan),
    };
  }

  private parseBlock(): BlockStmt {
    const openBrace = this.expect(
      TokenType.LBRACE,
      'HKM1031',
      `期望左花括号「{」，却遇到了「${this.current().value || this.current().type}」`,
      '代码块需要用 { ... } 括起来喵！',
    );

    const statements: Statement[] = [];

    while (!this.isAtEnd()) {
      this.skipTrivia();
      if (this.check(TokenType.RBRACE) || this.isAtEnd()) break;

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
      TokenType.RBRACE,
      'HKM1032',
      '代码块缺少闭合的右花括号「}」',
      '检查一下前面是不是少写了一个「}」喵！',
    );

    return {
      kind: 'BlockStmt',
      statements,
      span: makeSpan(openBrace.span, closeBrace.span),
    };
  }

  private parseExprStmt(): ExprStmt {
    const expr = this.parseExpression();
    const { terminatedWithMiao, endSpan } = this.consumeTerminator(expr.span);
    return {
      kind: 'ExprStmt',
      expression: expr,
      terminatedWithMiao,
      span: makeSpan(expr.span, endSpan),
    };
  }

  // =========================================================================
  // Expressions (Lowest -> Highest precedence)
  // =========================================================================

  private parseExpression(): Expression {
    return this.parseAssignment();
  }

  // 1. Assignment: =, +=, -= (right-associative)
  private parseAssignment(): Expression {
    const left = this.parseGanfan();

    const opTok = this.match(
      TokenType.ASSIGN,
      TokenType.PLUS_ASSIGN,
      TokenType.MINUS_ASSIGN,
    );
    if (!opTok) {
      return left;
    }

    const operator: AssignOperator =
      opTok.type === TokenType.ASSIGN
        ? '='
        : opTok.type === TokenType.PLUS_ASSIGN
          ? '+='
          : '-=';

    this.skipNewlines();
    const value = this.parseAssignment();

    if (
      left.kind !== 'Identifier' &&
      left.kind !== 'MemberExpr' &&
      left.kind !== 'IndexExpr'
    ) {
      this.error(
        'HKM1033',
        `无效的赋值目标：不能给「${left.kind}」进行「${operator}」赋值`,
        left.span,
        '赋值号左边必须是变量名、对象属性（如 本鲸.昵称）或数组下标（如 列表[0]）喵！',
      );
      return value;
    }

    return {
      kind: 'AssignExpr',
      operator,
      target: left,
      value,
      span: makeSpan(left.span, value.span),
    };
  }

  // 2. 干饭
  private parseGanfan(): Expression {
    let left = this.parseLogicalOr();

    while (this.match(TokenType.KW_GANFAN)) {
      this.skipNewlines();
      const right = this.parseLogicalOr();
      left = {
        kind: 'BinaryExpr',
        operator: '干饭',
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 3. Logical OR: 或者 (||)
  private parseLogicalOr(): Expression {
    let left = this.parseLogicalAnd();

    while (this.match(TokenType.KW_OR)) {
      this.skipNewlines();
      const right = this.parseLogicalAnd();
      left = {
        kind: 'BinaryExpr',
        operator: '||',
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 4. Logical AND: 并且 / 又极其 (&&)
  private parseLogicalAnd(): Expression {
    let left = this.parseEquality();

    while (this.match(TokenType.KW_AND)) {
      this.skipNewlines();
      const right = this.parseEquality();
      left = {
        kind: 'BinaryExpr',
        operator: '&&',
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 5. Equality: 极其 / == (==), !=
  private parseEquality(): Expression {
    let left = this.parseComparison();

    while (true) {
      const opTok = this.match(TokenType.KW_JIQI, TokenType.EQ, TokenType.NEQ);
      if (!opTok) break;
      const operator: BinaryOperator = opTok.type === TokenType.NEQ ? '!=' : '==';
      this.skipNewlines();
      const right = this.parseComparison();
      left = {
        kind: 'BinaryExpr',
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 6. Comparison: <, <=, >, >=, 套壳 (instanceof)
  private parseComparison(): Expression {
    let left = this.parseAdditive();

    while (true) {
      const opTok = this.match(
        TokenType.LT,
        TokenType.LTE,
        TokenType.GT,
        TokenType.GTE,
        TokenType.KW_INSTANCEOF,
      );
      if (!opTok) break;
      const operator: BinaryOperator =
        opTok.type === TokenType.LT
          ? '<'
          : opTok.type === TokenType.LTE
            ? '<='
            : opTok.type === TokenType.GT
              ? '>'
              : opTok.type === TokenType.GTE
                ? '>='
                : 'instanceof';
      this.skipNewlines();
      const right = this.parseAdditive();
      left = {
        kind: 'BinaryExpr',
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 7. Additive: +, -
  private parseAdditive(): Expression {
    let left = this.parseMultiplicative();

    while (true) {
      const opTok = this.match(TokenType.PLUS, TokenType.MINUS);
      if (!opTok) break;
      const operator: BinaryOperator = opTok.type === TokenType.PLUS ? '+' : '-';
      this.skipNewlines();
      const right = this.parseMultiplicative();
      left = {
        kind: 'BinaryExpr',
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 8. Multiplicative: *, /, %
  private parseMultiplicative(): Expression {
    let left = this.parseUnary();

    while (true) {
      const opTok = this.match(TokenType.STAR, TokenType.SLASH, TokenType.PERCENT);
      if (!opTok) break;
      const operator: BinaryOperator =
        opTok.type === TokenType.STAR
          ? '*'
          : opTok.type === TokenType.SLASH
            ? '/'
            : '%';
      this.skipNewlines();
      const right = this.parseUnary();
      left = {
        kind: 'BinaryExpr',
        operator,
        left,
        right,
        span: makeSpan(left.span, right.span),
      };
    }

    return left;
  }

  // 9. Unary / Prefix: -, !, 反重力, 压库乃鲁, 外包
  //    Also detects async arrow functions: 反重力 (a, b) => ... / 反重力 a => ...
  private parseUnary(): Expression {
    const tok = this.current();

    if (tok.type === TokenType.KW_ANTIGRAVITY) {
      if (this.isArrowFunctionStart(1)) {
        const asyncTok = this.advance(); // 反重力
        return this.parseArrowFunction(true, asyncTok.span);
      }
      this.advance();
      const operand = this.parseUnary();
      return {
        kind: 'UnaryExpr',
        operator: '反重力',
        operand,
        span: makeSpan(tok.span, operand.span),
      };
    }

    if (tok.type === TokenType.MINUS || tok.type === TokenType.BANG || tok.type === TokenType.KW_TYPEOF) {
      this.advance();
      const operator: UnaryOperator =
        tok.type === TokenType.MINUS
          ? '-'
          : tok.type === TokenType.BANG
            ? '!'
            : 'typeof';
      const operand = this.parseUnary();
      return {
        kind: 'UnaryExpr',
        operator,
        operand,
        span: makeSpan(tok.span, operand.span),
      };
    }

    if (tok.type === TokenType.KW_AWAIT) {
      this.advance();
      const argument = this.parseUnary();
      return {
        kind: 'AwaitExpr',
        argument,
        span: makeSpan(tok.span, argument.span),
      };
    }

    if (tok.type === TokenType.KW_SPAWN) {
      this.advance();
      const argument = this.parseUnary();
      return {
        kind: 'SpawnExpr',
        argument,
        span: makeSpan(tok.span, argument.span),
      };
    }

    return this.parsePostfix();
  }

  // 10. Postfix: call f(a, b), member a.b, index a[i]
  private parsePostfix(): Expression {
    let expr = this.parsePrimary();

    while (true) {
      if (this.check(TokenType.LPAREN)) {
        const { args, endSpan } = this.parseArgumentList();
        expr = {
          kind: 'CallExpr',
          callee: expr,
          args,
          span: makeSpan(expr.span, endSpan),
        };
      } else if (this.match(TokenType.DOT)) {
        const propTok = this.expectPropertyName(
          'HKM1034',
          `点号「.」后面需要属性名，却遇到了「${this.current().value || this.current().type}」`,
          '例如：本鲸.昵称 或 赛博算命.抽签',
        );
        expr = {
          kind: 'MemberExpr',
          object: expr,
          property: propTok.value,
          span: makeSpan(expr.span, propTok.span),
        };
      } else if (this.match(TokenType.LBRACKET)) {
        this.skipNewlines();
        const index = this.parseExpression();
        this.skipNewlines();
        const closeBracket = this.expect(
          TokenType.RBRACKET,
          'HKM1035',
          '下标访问缺少右方括号「]」',
          '例如：列表[0]',
        );
        expr = {
          kind: 'IndexExpr',
          object: expr,
          index,
          span: makeSpan(expr.span, closeBracket.span),
        };
      } else {
        break;
      }
    }

    return expr;
  }

  private parseArgumentList(): { args: Expression[]; endSpan: SourceSpan } {
    this.expect(TokenType.LPAREN, 'HKM1036', '期望左括号「(」');
    const args: Expression[] = [];
    this.skipNewlines();

    if (!this.check(TokenType.RPAREN)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check(TokenType.RPAREN)) break;

        args.push(this.parseExpression());
        this.skipNewlines();

        if (this.match(TokenType.COMMA)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }

    const closeParen = this.expect(
      TokenType.RPAREN,
      'HKM1037',
      `函数调用缺少闭合的右括号「)」，却遇到了「${this.current().value || this.current().type}」`,
      '检查一下参数之间是不是漏了逗号「,」或者漏了右括号「)」喵！',
    );

    return { args, endSpan: closeParen.span };
  }

  // 11. Primary expressions
  private parsePrimary(): Expression {
    const tok = this.current();

    switch (tok.type) {
      case TokenType.KW_NEW:
        return this.parseNewExpr();

      case TokenType.KW_TRUE:
        this.advance();
        return { kind: 'BooleanLiteral', value: true, span: tok.span };

      case TokenType.KW_FALSE:
        this.advance();
        return { kind: 'BooleanLiteral', value: false, span: tok.span };

      case TokenType.KW_NULL:
        this.advance();
        return { kind: 'NullLiteral', span: tok.span };

      case TokenType.KW_THIS:
        this.advance();
        return { kind: 'ThisExpr', span: tok.span };

      case TokenType.KW_SUPER:
        this.advance();
        return { kind: 'SuperExpr', span: tok.span };

      case TokenType.NUMBER: {
        this.advance();
        return {
          kind: 'NumberLiteral',
          value: Number(tok.value),
          span: tok.span,
        };
      }

      case TokenType.STRING:
        this.advance();
        return {
          kind: 'StringLiteral',
          value: tok.value,
          span: tok.span,
        };

      case TokenType.IDENTIFIER:
        if (this.peek(1).type === TokenType.ARROW) {
          return this.parseArrowFunction(false, tok.span);
        }
        this.advance();
        return {
          kind: 'Identifier',
          name: tok.value,
          span: tok.span,
        };

      case TokenType.LPAREN: {
        if (this.isParenArrowFunction(0)) {
          return this.parseArrowFunction(false, tok.span);
        }
        this.advance(); // (
        this.skipNewlines();
        const inner = this.parseExpression();
        this.skipNewlines();
        this.expect(
          TokenType.RPAREN,
          'HKM1038',
          `括号表达式缺少右括号「)」，却遇到了「${this.current().value || this.current().type}」`,
          '括号要成双成对才好看喵！',
        );
        return inner;
      }

      case TokenType.LBRACKET:
        return this.parseArrayLiteral();

      case TokenType.LBRACE:
        return this.parseObjectLiteral();

      default:
        this.error(
          'HKM1039',
          `期望一个表达式，却遇到了意料之外的「${tok.value || tok.type}」`,
          tok.span,
          '这里应该写一个数值、字符串、变量名、括号表达式或函数调用喵！',
        );
        throw new ParseError(`Unexpected token ${tok.type}`);
    }
  }

  private parseNewExpr(): Expression {
    const newTok = this.advance(); // 新建

    // 解析被构造的目标（支持标识符、括号表达式、成员访问和下标访问，在 `(` 之前停下）
    let callee = this.parsePrimary();
    while (true) {
      if (this.match(TokenType.DOT)) {
        const propTok = this.expectPropertyName(
          'HKM1034',
          `点号「.」后面需要属性名，却遇到了「${this.current().value || this.current().type}」`,
        );
        callee = {
          kind: 'MemberExpr',
          object: callee,
          property: propTok.value,
          span: makeSpan(callee.span, propTok.span),
        };
      } else if (this.match(TokenType.LBRACKET)) {
        this.skipNewlines();
        const index = this.parseExpression();
        this.skipNewlines();
        const closeBracket = this.expect(
          TokenType.RBRACKET,
          'HKM1035',
          '下标访问缺少右方括号「]」',
        );
        callee = {
          kind: 'IndexExpr',
          object: callee,
          index,
          span: makeSpan(callee.span, closeBracket.span),
        };
      } else {
        break;
      }
    }

    let args: Expression[] = [];
    let endSpan = callee.span;

    if (this.check(TokenType.LPAREN)) {
      const argList = this.parseArgumentList();
      args = argList.args;
      endSpan = argList.endSpan;
    }

    return {
      kind: 'NewExpr',
      callee,
      args,
      span: makeSpan(newTok.span, endSpan),
    };
  }

  private isArrowFunctionStart(offset: number): boolean {
    if (this.isParenArrowFunction(offset)) {
      return true;
    }
    return (
      this.peek(offset).type === TokenType.IDENTIFIER &&
      this.peek(offset + 1).type === TokenType.ARROW
    );
  }

  private isParenArrowFunction(offset: number): boolean {
    let i = offset;
    if (this.peek(i).type !== TokenType.LPAREN) return false;
    i++;

    while (this.peek(i).type === TokenType.NEWLINE) i++;
    if (this.peek(i).type === TokenType.RPAREN) {
      i++;
      return this.peek(i).type === TokenType.ARROW;
    }

    while (true) {
      while (this.peek(i).type === TokenType.NEWLINE) i++;
      if (this.peek(i).type !== TokenType.IDENTIFIER) return false;
      i++;
      while (this.peek(i).type === TokenType.NEWLINE) i++;

      const nextType = this.peek(i).type;
      if (nextType === TokenType.COMMA) {
        i++;
        while (this.peek(i).type === TokenType.NEWLINE) i++;
        if (this.peek(i).type === TokenType.RPAREN) {
          i++;
          return this.peek(i).type === TokenType.ARROW;
        }
        continue;
      }
      if (nextType === TokenType.RPAREN) {
        i++;
        return this.peek(i).type === TokenType.ARROW;
      }
      return false;
    }
  }

  private parseArrowFunction(isAsync: boolean, startSpan: SourceSpan): ArrowFuncExpr {
    let params: string[];

    if (this.check(TokenType.LPAREN)) {
      params = this.parseParamList();
    } else {
      const paramTok = this.expectIdentifier(
        'HKM1040',
        '箭头函数期望参数名',
      );
      params = [paramTok.value];
    }

    this.expect(
      TokenType.ARROW,
      'HKM1041',
      '箭头函数参数后面缺少「=>」',
    );
    this.skipNewlines();

    const body = this.check(TokenType.LBRACE)
      ? this.parseBlock()
      : this.parseExpression();

    return {
      kind: 'ArrowFuncExpr',
      params,
      body,
      isAsync,
      span: makeSpan(startSpan, body.span),
    };
  }

  private parseArrayLiteral(): Expression {
    const openBracket = this.advance(); // [
    const elements: Expression[] = [];

    this.skipNewlines();
    if (!this.check(TokenType.RBRACKET)) {
      while (!this.isAtEnd()) {
        this.skipNewlines();
        if (this.check(TokenType.RBRACKET)) break;

        elements.push(this.parseExpression());
        this.skipNewlines();

        if (this.match(TokenType.COMMA)) {
          this.skipNewlines();
          continue;
        }
        break;
      }
    }

    const closeBracket = this.expect(
      TokenType.RBRACKET,
      'HKM1042',
      `数组字面量缺少右方括号「]」，却遇到了「${this.current().value || this.current().type}」`,
      '例如：[1, 2, 3]',
    );

    return {
      kind: 'ArrayLiteral',
      elements,
      span: makeSpan(openBracket.span, closeBracket.span),
    };
  }

  private parseObjectLiteral(): Expression {
    const openBrace = this.advance(); // {
    const properties: ObjectProperty[] = [];

    while (!this.isAtEnd()) {
      this.skipNewlines();
      if (this.check(TokenType.RBRACE) || this.isAtEnd()) break;

      const keyTok = this.current();
      if (
        keyTok.type === TokenType.IDENTIFIER ||
        keyTok.type === TokenType.STRING ||
        keyTok.type === TokenType.NUMBER ||
        isKeywordToken(keyTok.type)
      ) {
        this.advance();
      } else {
        this.error(
          'HKM1043',
          `对象字面量中期望属性名（标识符或字符串），却遇到了「${keyTok.value || keyTok.type}」`,
          keyTok.span,
          '例如：{ 名字: "哈基米", "饭量": 3 }',
        );
        throw new ParseError('Invalid object property key');
      }

      this.expect(
        TokenType.COLON,
        'HKM1044',
        `对象属性「${keyTok.value}」后面缺少冒号「:」`,
        `试试写成：${keyTok.value}: 值`,
      );

      this.skipNewlines();
      const value = this.parseExpression();
      properties.push({ key: keyTok.value, value });

      if (this.match(TokenType.COMMA)) {
        this.skipNewlines();
        continue;
      }
      if (this.check(TokenType.NEWLINE)) {
        this.skipNewlines();
        continue;
      }
      if (this.check(TokenType.RBRACE)) {
        break;
      }

      this.error(
        'HKM1045',
        `对象属性之间需要用逗号「,」或换行分隔，却遇到了「${this.current().value || this.current().type}」`,
        this.current().span,
        '在对象 { ... } 中，多个属性之间请用逗号或换行隔开喵！',
      );
      throw new ParseError('Expected comma or newline in object literal');
    }

    const closeBrace = this.expect(
      TokenType.RBRACE,
      'HKM1046',
      '对象字面量缺少闭合的右花括号「}」',
      '别忘了把对象的大括号「}」关好喵！',
    );

    return {
      kind: 'ObjectLiteral',
      properties,
      span: makeSpan(openBrace.span, closeBrace.span),
    };
  }
}

export function parse(tokens: Token[]): {
  program: Program;
  diagnostics: HakimiDiagnostic[];
} {
  const parser = new Parser(tokens);
  return parser.parseProgram();
}
