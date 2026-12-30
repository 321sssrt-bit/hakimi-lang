# 哈基米语言 (Hakimi Lang) 🐱🐟🍚

> **一门可爱、搞笑、纯中文、充满 AI 娘化与猫猫热梗的脚本编程语言。**
> 不卷性能，不伺候编译器，不考虑外国人看不看得懂——只要人类写得开心、看得想笑，就是好语言喵！

---

## ✨ 特性一览

- **纯中文 AI 梗语法**：
  - 高频核心词满屏飞舞：`哈基米`（变量）、`大肥鱼`（函数）、`大白饭`（打印）、`曼波`（循环）、`极其`（相等）、`喵`（句尾）
  - 低频彩蛋词节目效果拉满：`南北绿豆`（导入）、`反重力`（异步/取反/反转）、`哦鲸鲸`（类）、`豆包`（用户输入）、`北美大豆包`（异常捕获）
  - 宽容支持中文全角标点 `（）【】，：；“”‘’「」` 及 `#` / `//` / `/* ... */` 注释
- **双后端编译**：支持把 `.hkm` 同时编译成可执行的 **JavaScript** 和 **Python 3**
- **一键「哈基米化」反向翻译器**：把普通的 JS 或 Python 脚本一键翻译成可运行的 `.hkm` 代码！
- **猫德静态检查器 + 搞笑报错小剧场**：猫德学院严格模式、北美大豆包滑跪警告、炼丹炸炉、吃 429 鱼灾、大肥鱼赛博幻觉、圆头耄耋暴走、克娘拒绝文学
- **6 大哈基米 & 大肥鱼宇宙标准库**：`赛博算命`、`猫德学院`、`大肥鱼食堂`、`哈基米工具箱`、`反重力实验室`、`豆包小助手`
- **全套工具链**：命令行 CLI + 交互式 REPL + 浏览器在线工坊（Playground）+ VS Code 语法高亮插件

---

## 🚀 快速开始（零基础 30 秒跑起来）

```bash
# 1. 安装依赖并构建编译器与网页 Playground
npm install
npm run build

# 2. 运行你的第一段哈基米代码喵！
node dist/cli/cli.js run examples/hello.hkm
node dist/cli/cli.js run examples/dafeiyu_ganfan.hkm
node dist/cli/cli.js run examples/fibonacci_manbo.hkm
node dist/cli/cli.js run examples/errors_showcase.hkm

# 3. 编译成 Python 3 并直接运行
node dist/cli/cli.js build examples/dafeiyu_ganfan.hkm --target py | python3

# 4. 开启「严格猫德模式」静态检查（少写一个喵就去猫德学院进修！）
node dist/cli/cli.js check examples/dafeiyu_ganfan.hkm --严格猫德

# 5. 启动交互式哈基米 REPL
node dist/cli/cli.js repl

# 6. 把普通 JS 或 Python 代码一键「哈基米化」
node dist/cli/cli.js 哈基米化 your_script.py

# 7. 运行全部 35 项自动化测试
npm test
```

### 🌐 打开可爱网页版在线工坊 (Playground)
```bash
python3 -m http.server 8765 --directory playground
# 然后在浏览器打开 http://localhost:8765
```
支持在线写 `.hkm`、一键插入高频/低频词芯片、切换严格猫德模式、实时查看生成的 JS/Python、一键把普通 JS/Python 代码哈基米化，还有搞笑报错角色卡片！

---

## 🐾 代码长什么样？

```hakimi
# 这是一段正经的哈基米代码，看一眼就能懂喵！
南北绿豆 赛博算命 喵

大肥鱼 喂大肥鱼(饭量) {
    哈基米 已吃 = 0 喵

    曼波 (已吃 < 饭量) {
        已吃 = 已吃 + 1 喵
        如果 已吃 极其 饭量 {
            大白饭("吃饱啦！第 " + 已吃 + " 碗大白饭极其美味！") 喵
        } 阿西噶 {
            大白饭("大肥鱼炫了第 " + 已吃 + " 碗大白饭~") 喵
        }
    }

    我去吃饭了 已吃 喵
}

哈基米 名字 = 豆包("请问怎么称呼你呀？") 喵
大白饭("欢迎来到哈基米世界，" + 名字 + "！") 喵
喂大肥鱼(3) 喵
```

---

## 📁 仓库结构

| 路径 | 说明 |
| :--- | :--- |
| `src/types/` | 词法 Token、AST 语法树、诊断错误与编译选项类型定义 |
| `src/lexer/lexer.ts` | 词法分析器（UTF-8 中文词表 + 全角标点宽容 + 三种注释） |
| `src/parser/parser.ts` | 递归下降语法分析器 |
| `src/analyzer/analyzer.ts` | 猫德静态检查器（严格猫德、北美大豆包警告、炼丹炸炉预警等） |
| `src/codegen/js-codegen.ts` | JavaScript 代码生成器 |
| `src/codegen/py-codegen.ts` | Python 3 代码生成器 |
| `src/translator/hakimify.ts` | 反向翻译器：普通 JS / Python 一键「哈基米化」 |
| `src/runtime/` | 浏览器兼容运行时 + 6 大哈基米 & 大肥鱼宇宙标准库 |
| `src/cli/` | 命令行工具 `hakimi` 与交互式 REPL |
| `playground/` | 零依赖可爱网页版在线工坊（`index.html` + `hakimi-bundle.js`） |
| `editors/vscode-hakimi/` | VS Code `.hkm` 语法高亮插件 |
| `src/tests/compiler.test.ts` | 35 项全链路自动化测试（含真机 `python3` 一致性校验） |
| `docs/VOCABULARY.md` | 哈基米扩展单词库大全 |
| `docs/DESIGN_DRAFT.md` | 零基础语言设计草案 |
| `docs/RESEARCH_NOTES.md` | AI 娘化人物形象与热梗调研笔记 |
| `examples/` | 5 个完整可运行的 `.hkm` 示例程序 |

---

## 🗺️ 开发进度

- [x] **Phase 0**：建立仓库、调研 AI 娘化与哈基米/大肥鱼热梗、整理扩展词库与语法草案
- [x] **Phase 1**：确定词表、AST 契约与全角标点宽容规范
- [x] **Phase 2**：实现完整编译器（词法 + 语法 + 静态检查 + JS/Python 双后端 + 反向哈基米化）
- [x] **Phase 3**：实现 6 大哈基米 & 大肥鱼宇宙标准库、CLI、交互式 REPL 与搞笑报错小剧场
- [x] **Phase 4**：上线可爱网页版 Playground 与 VS Code 语法高亮插件
