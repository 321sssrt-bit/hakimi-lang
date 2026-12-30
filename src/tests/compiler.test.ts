import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

import {
  compile,
  run,
  tokenize,
  parse,
  analyze,
  generateJS,
  generatePython,
  hakimify,
  hakimifyJS,
  hakimifyPython,
  TokenType,
  KEYWORD_MAP,
  type VarDecl,
  type FunctionDecl,
  type ClassDecl,
  type WhileStmt,
  type ForInStmt,
  type IfStmt,
  type TryStmt,
  type ImportStmt,
  type ThrowStmt,
  type ContinueStmt,
  type BreakStmt,
  type TodoStmt,
  type ExitStmt,
  type ExprStmt,
  type AwaitExpr,
  type UnaryExpr,
} from '../index.js';

function readExample(filename: string): string {
  const filePath = fileURLToPath(new URL(`../../examples/${filename}`, import.meta.url));
  return readFileSync(filePath, 'utf8');
}

function runPythonCode(pyCode: string): string[] {
  const stdout = execFileSync('python3', ['-c', pyCode], {
    encoding: 'utf8',
    timeout: 10_000,
  });
  const normalized = stdout.replace(/\r\n/g, '\n').replace(/\n$/, '');
  return normalized === '' ? [] : normalized.split('\n');
}

function parseSource(source: string) {
  const lexed = tokenize(source);
  const parsed = parse(lexed.tokens);
  return {
    tokens: lexed.tokens,
    program: parsed.program,
    diagnostics: [...lexed.diagnostics, ...parsed.diagnostics],
  };
}

// ============================================================================
// 1. 词法分析器 (Lexer)
// ============================================================================
describe('1. 词法分析器 (Lexer)', () => {
  it('能正确切分中文标识符、数字与字符串字面量', () => {
    const { tokens, diagnostics } = tokenize('哈基米 大肥鱼_1号 = 3.14 喵');
    assert.equal(diagnostics.length, 0);

    const nonEof = tokens.filter((t) => t.type !== TokenType.EOF && t.type !== TokenType.NEWLINE);
    assert.deepEqual(
      nonEof.map((t) => [t.type, t.value]),
      [
        [TokenType.KW_HAKIMI, '哈基米'],
        [TokenType.IDENTIFIER, '大肥鱼_1号'],
        [TokenType.ASSIGN, '='],
        [TokenType.NUMBER, '3.14'],
        [TokenType.KW_MIAO, '喵'],
      ],
    );
  });

  it('能准确识别全部高频与低频关键词', () => {
    for (const [keyword, expectedType] of Object.entries(KEYWORD_MAP)) {
      const { tokens, diagnostics } = tokenize(keyword);
      assert.equal(diagnostics.length, 0, `关键词「${keyword}」不应触发词法诊断`);
      assert.equal(tokens[0]?.type, expectedType, `关键词「${keyword}」应映射为 ${expectedType}`);
      assert.equal(tokens[0]?.value, keyword);
      assert.equal(tokens[1]?.type, TokenType.EOF);
    }
  });

  it('能正确忽略 #、// 与 /* ... */ 注释（含经典子代理台词）', () => {
    const source = [
      '# 这是井号注释',
      '// 这是双斜杠注释',
      '哈基米 子代理 = 10 喵 /* 越多越好喵，我的额度用不完 */',
      '/* 多行注释第一行',
      '   多行注释第二行 */',
      '大白饭(子代理) 喵',
    ].join('\n');

    const { tokens, diagnostics } = tokenize(source);
    assert.equal(diagnostics.length, 0);

    const meaningful = tokens.filter((t) => t.type !== TokenType.NEWLINE && t.type !== TokenType.EOF);
    assert.deepEqual(
      meaningful.map((t) => [t.type, t.value]),
      [
        [TokenType.KW_HAKIMI, '哈基米'],
        [TokenType.IDENTIFIER, '子代理'],
        [TokenType.ASSIGN, '='],
        [TokenType.NUMBER, '10'],
        [TokenType.KW_MIAO, '喵'],
        [TokenType.IDENTIFIER, '大白饭'],
        [TokenType.LPAREN, '('],
        [TokenType.IDENTIFIER, '子代理'],
        [TokenType.RPAREN, ')'],
        [TokenType.KW_MIAO, '喵'],
      ],
    );
    // 验证注释后的行号追踪仍然准确
    const printTok = meaningful.find((t) => t.value === '大白饭');
    assert.equal(printTok?.span.start.line, 6);
  });

  it('支持中文全角括号、逗号、引号、冒号与分号宽容解析', () => {
    const source = '大白饭（“你好”，‘世界’，「哈基米」）【0】：；';
    const { tokens, diagnostics } = tokenize(source);
    assert.equal(diagnostics.length, 0);

    const types = tokens.filter((t) => t.type !== TokenType.EOF).map((t) => t.type);
    assert.deepEqual(types, [
      TokenType.IDENTIFIER,
      TokenType.LPAREN,
      TokenType.STRING,
      TokenType.COMMA,
      TokenType.STRING,
      TokenType.COMMA,
      TokenType.STRING,
      TokenType.RPAREN,
      TokenType.LBRACKET,
      TokenType.NUMBER,
      TokenType.RBRACKET,
      TokenType.COLON,
      TokenType.SEMICOLON,
    ]);

    const stringValues = tokens.filter((t) => t.type === TokenType.STRING).map((t) => t.value);
    assert.deepEqual(stringValues, ['你好', '世界', '哈基米']);
  });

  it('未闭合字符串与未闭合块注释会触发猫德学院词法错误', () => {
    const strRes = tokenize('哈基米 话 = "忘了闭嘴的哈基米');
    assert.ok(strRes.diagnostics.length >= 1);
    assert.equal(strRes.diagnostics[0].severity, 'error');
    assert.equal(strRes.diagnostics[0].persona, '猫德学院');
    assert.equal(strRes.diagnostics[0].code, 'LEX_UNTERMINATED_STRING');

    const commentRes = tokenize('哈基米 a = 1 喵 /* 没闭合的块注释');
    assert.ok(commentRes.diagnostics.length >= 1);
    assert.equal(commentRes.diagnostics[0].severity, 'error');
    assert.equal(commentRes.diagnostics[0].persona, '猫德学院');
    assert.equal(commentRes.diagnostics[0].code, 'LEX_UNTERMINATED_COMMENT');
  });
});

// ============================================================================
// 2. 语法分析器 (Parser)
// ============================================================================
describe('2. 语法分析器 (Parser)', () => {
  it('能解析变量声明与函数定义', () => {
    const source = `
      哈基米 基础分 = 10 喵
      大肥鱼 加分(a, b) {
        我去吃饭了 a + b 喵
      }
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);
    assert.equal(program.body.length, 2);

    const varDecl = program.body[0] as VarDecl;
    assert.equal(varDecl.kind, 'VarDecl');
    assert.equal(varDecl.name, '基础分');
    assert.equal(varDecl.terminatedWithMiao, true);

    const fnDecl = program.body[1] as FunctionDecl;
    assert.equal(fnDecl.kind, 'FunctionDecl');
    assert.equal(fnDecl.name, '加分');
    assert.deepEqual(fnDecl.params, ['a', 'b']);
    assert.equal(fnDecl.body.statements[0].kind, 'ReturnStmt');
  });

  it('能解析类定义（哦鲸鲸 + 初始化 + 本鲸 + 继承 + 新建）', () => {
    const source = `
      哦鲸鲸 动物 {
        大肥鱼 初始化(名字) {
          本鲸.名字 = 名字 喵
        }
      }
      哦鲸鲸 大肥鱼娘 继承 动物 {
        大肥鱼 报数() {
          我去吃饭了 本鲸.名字 喵
        }
      }
      哈基米 实例 = 新建 大肥鱼娘("蓝鲸") 喵
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const baseCls = program.body[0] as ClassDecl;
    assert.equal(baseCls.kind, 'ClassDecl');
    assert.equal(baseCls.name, '动物');
    assert.equal(baseCls.methods[0].name, '初始化');

    const subCls = program.body[1] as ClassDecl;
    assert.equal(subCls.kind, 'ClassDecl');
    assert.equal(subCls.name, '大肥鱼娘');
    assert.equal(subCls.superClass, '动物');

    const instDecl = program.body[2] as VarDecl;
    assert.equal(instDecl.initializer?.kind, 'NewExpr');
  });

  it('能解析曼波 while 循环与 曼波 x 在 arr 遍历循环', () => {
    const source = `
      哈基米 i = 0 喵
      曼波 (i < 3) {
        i = i + 1 喵
      }
      哈基米 菜单 = ["大白饭", "小鱼干"] 喵
      曼波 菜 在 菜单 {
        大白饭(菜) 喵
      }
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const whileStmt = program.body[1] as WhileStmt;
    assert.equal(whileStmt.kind, 'WhileStmt');
    assert.equal(whileStmt.condition.kind, 'BinaryExpr');

    const forInStmt = program.body[3] as ForInStmt;
    assert.equal(forInStmt.kind, 'ForInStmt');
    assert.equal(forInStmt.variable, '菜');
    assert.equal(forInStmt.iterable.kind, 'Identifier');
  });

  it('能解析 如果 / 阿西噶 如果 / 阿西噶 条件分支', () => {
    const source = `
      哈基米 分数 = 90 喵
      如果 分数 >= 90 {
        大白饭("满血") 喵
      } 阿西噶 如果 分数 >= 60 {
        大白饭("及格") 喵
      } 阿西噶 {
        大白饭("回炉") 喵
      }
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const ifStmt = program.body[1] as IfStmt;
    assert.equal(ifStmt.kind, 'IfStmt');
    assert.equal(ifStmt.alternate?.kind, 'IfStmt');
    const elseIf = ifStmt.alternate as IfStmt;
    assert.equal(elseIf.alternate?.kind, 'BlockStmt');
  });

  it('能解析 嗯用户 / 北美大豆包 / 已深度思考 与 哈气 / 彻底怒了', () => {
    const source = `
      嗯用户 {
        哈气("普通哈气") 喵
      } 北美大豆包 (错误) {
        彻底怒了(错误) 喵
      } 已深度思考 {
        大白饭("收尾") 喵
      }
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const tryStmt = program.body[0] as TryStmt;
    assert.equal(tryStmt.kind, 'TryStmt');
    assert.equal(tryStmt.catchParam, '错误');
    assert.ok(tryStmt.catchBlock !== null);
    assert.ok(tryStmt.finallyBlock !== null);

    const hissStmt = tryStmt.tryBlock.statements[0] as ThrowStmt;
    assert.equal(hissStmt.kind, 'ThrowStmt');
    assert.equal(hissStmt.isPanic, false);

    const panicStmt = tryStmt.catchBlock.statements[0] as ThrowStmt;
    assert.equal(panicStmt.kind, 'ThrowStmt');
    assert.equal(panicStmt.isPanic, true);
  });

  it('能解析 南北绿豆 与 白嫖 模块导入语句', () => {
    const source = `
      南北绿豆 赛博算命 喵
      南北绿豆 猫德学院 叫 猫院 喵
      白嫖 大肥鱼食堂 的 转JSON, 读JSON 喵
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const imp1 = program.body[0] as ImportStmt;
    assert.equal(imp1.kind, 'ImportStmt');
    assert.equal(imp1.moduleName, '赛博算命');
    assert.equal(imp1.alias, null);
    assert.equal(imp1.namedImports, null);

    const imp2 = program.body[1] as ImportStmt;
    assert.equal(imp2.moduleName, '猫德学院');
    assert.equal(imp2.alias, '猫院');

    const imp3 = program.body[2] as ImportStmt;
    assert.equal(imp3.moduleName, '大肥鱼食堂');
    assert.deepEqual(imp3.namedImports, ['转JSON', '读JSON']);
  });

  it('能解析 反重力 / 压库乃鲁、摸鱼 / 吃饱了 与 画大饼 / 拔网线', () => {
    const source = `
      反重力 大肥鱼 异步任务() {
        哈基米 反转 = 反重力 满血 喵
        画大饼("下一代 AGI 即将发布") 喵
        我去吃饭了 反转 喵
      }
      曼波 (满血) {
        摸鱼 喵
        吃饱了 喵
      }
      压库乃鲁 异步任务() 喵
      拔网线(0) 喵
    `;
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);

    const asyncFn = program.body[0] as FunctionDecl;
    assert.equal(asyncFn.kind, 'FunctionDecl');
    assert.equal(asyncFn.isAsync, true);

    const flipDecl = asyncFn.body.statements[0] as VarDecl;
    assert.equal((flipDecl.initializer as UnaryExpr).kind, 'UnaryExpr');
    assert.equal((flipDecl.initializer as UnaryExpr).operator, '反重力');

    const todoStmt = asyncFn.body.statements[1] as TodoStmt;
    assert.equal(todoStmt.kind, 'TodoStmt');
    assert.ok(todoStmt.message !== null);

    const loop = program.body[1] as WhileStmt;
    assert.equal((loop.body.statements[0] as ContinueStmt).kind, 'ContinueStmt');
    assert.equal((loop.body.statements[1] as BreakStmt).kind, 'BreakStmt');

    const awaitStmt = program.body[2] as ExprStmt;
    assert.equal((awaitStmt.expression as AwaitExpr).kind, 'AwaitExpr');

    const exitStmt = program.body[3] as ExitStmt;
    assert.equal(exitStmt.kind, 'ExitStmt');
  });
});

// ============================================================================
// 3. 猫德静态检查器 (Analyzer)
// ============================================================================
describe('3. 猫德静态检查器 (Analyzer)', () => {
  it('严格猫德模式下缺少「喵」会报猫德学院错误，补全后通过', () => {
    const missingMiao = `
      哈基米 猫咪 = "哈基米"
      大白饭(猫咪)
    `;
    const { program } = parseSource(missingMiao);

    const strictDiags = analyze(program, { strictCat: true });
    const catErrors = strictDiags.filter(
      (d) => d.severity === 'error' && d.persona === '猫德学院' && d.code === 'CAT001',
    );
    assert.ok(catErrors.length >= 2, '两句未写喵的语句都应触发 CAT001');

    // 宽容模式下不报 CAT001 错误
    const relaxedDiags = analyze(program, { strictCat: false });
    assert.equal(
      relaxedDiags.filter((d) => d.severity === 'error').length,
      0,
    );

    // 补全喵后在严格猫德模式下通过
    const polite = compile('哈基米 猫咪 = "哈基米" 喵\n大白饭(猫咪) 喵', { strictCat: true });
    assert.equal(polite.ok, true);
    assert.equal(polite.diagnostics.filter((d) => d.severity === 'error').length, 0);
  });

  it('未使用的变量会触发「北美大豆包」warning', () => {
    const { program } = parseSource('哈基米 被遗忘的小鱼干 = 42 喵');
    const diags = analyze(program);
    const unusedWarn = diags.find(
      (d) => d.severity === 'warning' && d.persona === '北美大豆包' && d.code === 'DB001',
    );
    assert.ok(unusedWarn, '应触发北美大豆包未使用变量警告');
    assert.ok(unusedWarn.message.includes('被遗忘的小鱼干'));
  });

  it('字面量除以 0 会触发「炼丹炸炉」warning', () => {
    const { program } = parseSource('哈基米 炸炉值 = 100 / 0 喵\n大白饭(炸炉值) 喵');
    const diags = analyze(program);
    const divZeroWarn = diags.find(
      (d) => d.severity === 'warning' && d.persona === '炼丹炸炉' && d.code === 'LD001',
    );
    assert.ok(divZeroWarn, '字面量除以 0 应触发炼丹炸炉 warning');
  });

  it('循环外使用「吃饱了」会触发猫德学院 error', () => {
    const { program } = parseSource('吃饱了 喵');
    const diags = analyze(program);
    const breakErr = diags.find(
      (d) => d.severity === 'error' && d.persona === '猫德学院' && d.code === 'CAT002',
    );
    assert.ok(breakErr, '循环外使用吃饱了应报 CAT002 错误');

    const compiled = compile('吃饱了 喵');
    assert.equal(compiled.ok, false);
  });

  it('函数外使用「我去吃饭了」报错且未定义变量触发「大肥鱼赛博幻觉」warning', () => {
    const retParsed = parseSource('我去吃饭了 1 喵');
    const retDiags = analyze(retParsed.program);
    assert.ok(
      retDiags.some((d) => d.severity === 'error' && d.persona === '猫德学院' && d.code === 'CAT003'),
    );

    const undefParsed = parseSource('大白饭(神秘不存在变量) 喵');
    const undefDiags = analyze(undefParsed.program);
    assert.ok(
      undefDiags.some(
        (d) => d.severity === 'warning' && d.persona === '大肥鱼赛博幻觉' && d.code === 'DFY001',
      ),
    );
  });
});

// ============================================================================
// 4. JS 后端编译并执行 (JS Codegen & Runtime)
// ============================================================================
describe('4. JS 后端编译与运行时执行', () => {
  it('能编译并运行 examples/hello.hkm', async () => {
    const src = readExample('hello.hkm');
    const res = await run(src);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, [
      '你好世界！我是哈基米，今天极其开心！',
      '检测到正统哈基米，奖励一碗大白饭 🍚',
    ]);
  });

  it('能编译并运行 examples/dafeiyu_ganfan.hkm', async () => {
    const src = readExample('dafeiyu_ganfan.hkm');
    const res = await run(src);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, [
      '大肥鱼炫了第 1 碗大白饭，真香~',
      '第 2 碗吃一半突然想摸鱼打个盹（DeepSleep）...',
      '大肥鱼炫了第 3 碗大白饭，真香~',
      '大肥鱼炫完最后第 4 碗大白饭，极其满足！',
      '大肥鱼：我去吃饭了，测完告诉我就行。',
      '今日总共消耗大白饭：4 碗',
    ]);
  });

  it('能编译并运行 examples/fibonacci_manbo.hkm', async () => {
    const src = readExample('fibonacci_manbo.hkm');
    const res = await run(src);
    assert.equal(res.ok, true, res.error?.message);
    assert.equal(res.output[0], '=== 哈基米曼波斐波那契数列 ===');
    assert.ok(res.output.some((line) => line.includes('第 0 项') && line.endsWith(': 0')));
    assert.ok(res.output.some((line) => line.includes('第 7 项') && line.endsWith(': 13')));
    assert.ok(res.output.some((line) => line.includes('第 9 项') && line.endsWith(': 34')));
    assert.equal(res.output.at(-1), '斐波那契计算完毕，大肥鱼：我去吃饭了！');
  });

  it('能安全跑完 examples/errors_showcase.hkm 报错小剧场不崩', async () => {
    const src = readExample('errors_showcase.hkm');
    const res = await run(src);
    assert.equal(res.ok, true, res.error?.message);
    assert.ok(res.output.some((l) => l.includes('北美大豆包滑跪接住')));
    assert.ok(res.output.some((l) => l.includes('北美大豆包紧急灭火') && l.includes('炼丹炸炉')));
    assert.ok(res.output.some((l) => l.includes('北美大豆包端来十碗白饭赔罪')));
    assert.ok(res.output.at(-1)?.includes('全剧终'));
  });

  it('支持递归与闭包', async () => {
    const source = `
      大肥鱼 阶乘(n) {
        如果 n <= 1 {
          我去吃饭了 1 喵
        }
        我去吃饭了 n * 阶乘(n - 1) 喵
      }

      大肥鱼 创建计数器(初始值) {
        哈基米 当前 = 初始值 喵
        大肥鱼 递增() {
          当前 = 当前 + 1 喵
          我去吃饭了 当前 喵
        }
        我去吃饭了 递增 喵
      }

      大白饭(阶乘(5)) 喵
      哈基米 计数 = 创建计数器(10) 喵
      大白饭(计数()) 喵
      大白饭(计数()) 喵
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, ['120', '11', '12']);
  });

  it('支持数组「干饭」追加与数值「干饭」累加', async () => {
    const source = `
      哈基米 饭碗 = ["大白饭"] 喵
      饭碗 干饭 "小鱼干" 喵
      饭碗 干饭 "绿豆汤" 喵
      哈基米 总数 = 10 喵
      总数 干饭 5 喵
      大白饭(胖宝宝(饭碗)) 喵
      曼波 食物 在 饭碗 {
        大白饭(食物) 喵
      }
      大白饭(总数) 喵
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, ['3', '大白饭', '小鱼干', '绿豆汤', '15']);
  });

  it('支持类实例化、属性修改与方法调用（哦鲸鲸 + 初始化 + 本鲸）', async () => {
    const source = `
      哦鲸鲸 猫咪 {
        大肥鱼 初始化(名字, 体力) {
          本鲸.名字 = 名字 喵
          本鲸.体力 = 体力 喵
        }

        大肥鱼 干饭补充(增量) {
          本鲸.体力 = 本鲸.体力 + 增量 喵
          我去吃饭了 本鲸.名字 + ":" + 本鲸.体力 喵
        }
      }

      哈基米 胖橘 = 新建 猫咪("哈基米", 50) 喵
      大白饭(胖橘.干饭补充(30)) 喵
      大白饭(胖橘.干饭补充(20)) 喵
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, ['哈基米:80', '哈基米:100']);
  });

  it('支持「反重力」布尔取反、数组反转与字符串反转', async () => {
    const source = `
      哈基米 原数组 = [1, 2, 3, 4] 喵
      哈基米 反转数组 = 反重力 原数组 喵
      大白饭(反重力 满血) 喵
      大白饭(反重力 幻觉) 喵
      大白饭(反转数组) 喵
      大白饭(原数组) 喵
      大白饭(反重力 "abc") 喵
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, ['幻觉', '满血', '[4, 3, 2, 1]', '[1, 2, 3, 4]', 'cba']);
  });

  it('支持标准库 赛博算命 / 猫德学院 / 大肥鱼食堂 / 哈基米工具箱 / 反重力实验室 / 豆包小助手 及内置 胖宝宝 / 大狗叫', async () => {
    const source = `
      南北绿豆 赛博算命 喵
      南北绿豆 猫德学院 喵
      南北绿豆 大肥鱼食堂 喵
      南北绿豆 哈基米工具箱 喵
      南北绿豆 反重力实验室 喵
      南北绿豆 豆包小助手 喵

      哈基米 运势 = 赛博算命.抽签(1, 10) 喵
      大白饭(运势 >= 1 并且 运势 <= 10) 喵

      哈基米 替换后 = 猫德学院.替换("hello world", "world", "hakimi") 喵
      大白饭(替换后) 喵
      大白饭(猫德学院.包含(替换后, "hakimi")) 喵

      哈基米 序列化 = 大肥鱼食堂.转JSON({ 名字: "哈基米", 满血: 满血 }) 喵
      哈基米 解析回 = 大肥鱼食堂.读JSON(序列化) 喵
      大白饭(解析回.名字) 喵

      大白饭(哈基米工具箱.类型(解析回)) 喵
      大白饭(反重力实验室.颠倒乾坤("鱼肥大")) 喵
      大白饭(豆包小助手.问候("哈基米")) 喵

      大白饭(胖宝宝([10, 20, 30, 40])) 喵
      大白饭(胖宝宝("哈基米")) 喵
      大狗叫("manbo") 喵
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.deepEqual(res.output, [
      '满血',
      'hello hakimi',
      '满血',
      '哈基米',
      '对象',
      '大肥鱼',
      '你好呀 哈基米，我是豆包！遇事不决问豆包喵~',
      '4',
      '3',
      'MANBO！！！',
    ]);
  });

  it('支持 嗯用户 / 北美大豆包 / 已深度思考 异常捕获与收尾', async () => {
    const source = `
      哈基米 记录 = [] 喵
      嗯用户 {
        记录 干饭 "进入嗯用户" 喵
        哈气("猫粮没了") 喵
        记录 干饭 "不应执行" 喵
      } 北美大豆包 (错) {
        记录 干饭 ("捕获:" + 错) 喵
      } 已深度思考 {
        记录 干饭 "已深度思考收尾" 喵
      }
      曼波 条目 在 记录 {
        大白饭(条目) 喵
      }
    `;
    const res = await run(source);
    assert.equal(res.ok, true, res.error?.message);
    assert.equal(res.output[0], '进入嗯用户');
    assert.ok(res.output[1].startsWith('捕获:') && res.output[1].includes('猫粮没了'));
    assert.equal(res.output[2], '已深度思考收尾');
  });

  it('运行时除以 0 触发「炼丹炸炉」，死循环触发「吃429了」，且 generateJS 直接输出合法代码', async () => {
    // 1. 动态除以 0 -> 炼丹炸炉
    const divRes = await run(`
      哈基米 分母 = 0 喵
      哈基米 结果 = 42 / 分母 喵
      大白饭(结果) 喵
    `);
    assert.equal(divRes.ok, false);
    assert.equal(divRes.error?.diagnostic.persona, '炼丹炸炉');

    // 2. 死循环 -> 吃429了
    const loopRes = await run(
      `
        哈基米 计数 = 0 喵
        曼波 (满血) {
          计数 = 计数 + 1 喵
        }
      `,
      { hooks: { maxLoopTicks: 200 } },
    );
    assert.equal(loopRes.ok, false);
    assert.equal(loopRes.error?.diagnostic.persona, '吃429了');

    // 3. 直接调用 generateJS
    const { program } = parseSource('哈基米 x = 1 + 2 喵\n大白饭(x) 喵');
    const js = generateJS(program);
    assert.ok(js.includes('let x = 1 + 2;'));
    assert.ok(js.includes('大白饭(x);'));
  });
});

// ============================================================================
// 5. Python 后端编译并真机调用 python3 执行，验证与 JS 后端输出一致
// ============================================================================
describe('5. Python 后端编译与真机 python3 执行一致性验证', () => {
  it('examples/hello.hkm 在 JS 与 Python 后端输出完全一致', async () => {
    const src = readExample('hello.hkm');
    const jsRes = await run(src);
    assert.equal(jsRes.ok, true, jsRes.error?.message);

    const pyCompiled = compile(src, { target: 'py', includeRuntime: true });
    assert.equal(pyCompiled.ok, true);

    const pyOutput = runPythonCode(pyCompiled.code);
    assert.deepEqual(pyOutput, jsRes.output);
  });

  it('examples/dafeiyu_ganfan.hkm 在 JS 与 Python 后端输出完全一致', async () => {
    const src = readExample('dafeiyu_ganfan.hkm');
    const jsRes = await run(src);
    assert.equal(jsRes.ok, true, jsRes.error?.message);

    const pyCompiled = compile(src, { target: 'py', includeRuntime: true });
    assert.equal(pyCompiled.ok, true);

    const pyOutput = runPythonCode(pyCompiled.code);
    assert.deepEqual(pyOutput, jsRes.output);
  });

  it('examples/fibonacci_manbo.hkm 在 JS 与 Python 后端输出完全一致', async () => {
    const src = readExample('fibonacci_manbo.hkm');
    const jsRes = await run(src);
    assert.equal(jsRes.ok, true, jsRes.error?.message);

    const pyCompiled = compile(src, { target: 'py', includeRuntime: true });
    assert.equal(pyCompiled.ok, true);

    const pyOutput = runPythonCode(pyCompiled.code);
    assert.deepEqual(pyOutput, jsRes.output);
  });

  it('综合特性（递归、类、干饭、反重力、胖宝宝、异常捕获）在 JS 与 Python 后端输出完全一致', async () => {
    const source = `
      哦鲸鲸 小猫 {
        大肥鱼 初始化(名字) {
          本鲸.名字 = 名字 喵
        }
        大肥鱼 叫一声() {
          我去吃饭了 本鲸.名字 + "喵~" 喵
        }
      }

      大肥鱼 求和(n) {
        如果 n <= 0 {
          我去吃饭了 0 喵
        }
        我去吃饭了 n + 求和(n - 1) 喵
      }

      哈基米 猫 = 新建 小猫("哈基米") 喵
      大白饭(猫.叫一声()) 喵
      大白饭(求和(5)) 喵

      哈基米 列表 = [1, 2] 喵
      列表 干饭 3 喵
      大白饭(胖宝宝(列表)) 喵
      哈基米 倒序 = 反重力 列表 喵
      曼波 项 在 倒序 {
        大白饭(项) 喵
      }

      嗯用户 {
        哈气("测试异常") 喵
      } 北美大豆包 (错) {
        大白饭("已接住异常") 喵
      } 已深度思考 {
        大白饭("深度思考完毕") 喵
      }
    `;

    const jsRes = await run(source);
    assert.equal(jsRes.ok, true, jsRes.error?.message);

    // 同时验证直接调用 generatePython
    const { program, diagnostics } = parseSource(source);
    assert.equal(diagnostics.length, 0);
    const pyCode = generatePython(program, { includeRuntime: true });
    assert.ok(pyCode.length > 0);

    const pyOutput = runPythonCode(pyCode);
    assert.deepEqual(pyOutput, jsRes.output);
  });
});

// ============================================================================
// 6. 反向翻译器 (hakimify / hakimifyJS / hakimifyPython) 端到端闭环验证
// ============================================================================
describe('6. 反向翻译器 (JS/Python -> 哈基米 -> run() 端到端闭环)', () => {
  it('hakimifyJS 翻译 JavaScript 后能直接丢进 run() 跑通', async () => {
    const jsCode = `
function add(a, b) {
  return a + b;
}

let total = 0;
let i = 1;
while (i <= 4) {
  total = add(total, i);
  i = i + 1;
}

if (total === 10) {
  console.log("JS转换成功:" + total);
} else {
  console.log("失败");
}
`;
    const hkmCode = hakimifyJS(jsCode);
    assert.ok(hkmCode.includes('大肥鱼'), '应将 function 翻译为 大肥鱼');
    assert.ok(hkmCode.includes('哈基米'), '应将 let 翻译为 哈基米');
    assert.ok(hkmCode.includes('曼波'), '应将 while 翻译为 曼波');
    assert.ok(hkmCode.includes('大白饭'), '应将 console.log 翻译为 大白饭');
    assert.ok(hkmCode.includes('我去吃饭了'), '应将 return 翻译为 我去吃饭了');

    const res = await run(hkmCode);
    assert.equal(res.ok, true, `转换后的哈基米代码应能顺利运行：\n${hkmCode}\n错误：${res.error?.message ?? JSON.stringify(res.diagnostics)}`);
    assert.deepEqual(res.output, ['JS转换成功:10']);
  });

  it('hakimifyPython 翻译 Python 后能直接丢进 run() 跑通', async () => {
    const pyCode = `
def double(x):
    return x * 2

n = 1
ans = 0
while n <= 3:
    ans = ans + double(n)
    n = n + 1

if ans == 12:
    print(f"PY转换成功:{ans}")
else:
    print("失败")
`;
    const hkmCode = hakimifyPython(pyCode);
    assert.ok(hkmCode.includes('大肥鱼'), '应将 def 翻译为 大肥鱼');
    assert.ok(hkmCode.includes('曼波'), '应将 while 翻译为 曼波');
    assert.ok(hkmCode.includes('大白饭'), '应将 print 翻译为 大白饭');
    assert.ok(hkmCode.includes('我去吃饭了'), '应将 return 翻译为 我去吃饭了');

    const res = await run(hkmCode);
    assert.equal(res.ok, true, `转换后的哈基米代码应能顺利运行：\n${hkmCode}\n错误：${res.error?.message ?? JSON.stringify(res.diagnostics)}`);
    assert.deepEqual(res.output, ['PY转换成功:12']);
  });

  it('hakimify 自动检测语言并完成端到端转换与执行', async () => {
    const jsSnippet = `
let msg = "hello";
if (msg == "hello") {
  console.log("自动识别JS");
}
`;
    const pySnippet = `
def greet(name):
    return "你好," + name

print(greet("哈基米"))
`;

    const hkmFromJs = hakimify(jsSnippet);
    assert.equal(hkmFromJs.detectedLang, 'js');
    const resJs = await run(hkmFromJs.hakimiCode);
    assert.equal(resJs.ok, true, `hakimify(JS) 运行失败：\n${hkmFromJs.hakimiCode}`);
    assert.deepEqual(resJs.output, ['自动识别JS']);

    const hkmFromPy = hakimify(pySnippet);
    assert.equal(hkmFromPy.detectedLang, 'py');
    const resPy = await run(hkmFromPy.hakimiCode);
    assert.equal(resPy.ok, true, `hakimify(PY) 运行失败：\n${hkmFromPy.hakimiCode}`);
    assert.deepEqual(resPy.output, ['你好,哈基米']);
  });
});
