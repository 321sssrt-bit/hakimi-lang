import {
  compile,
  run,
  hakimify,
  formatDiagnostic,
  PLAYGROUND_EXAMPLES,
} from './hakimi-bundle.js';

// ============================================================================
// 1. 静态配置数据：快捷插入词条、搞笑报错角色、词表速查、哈基米化内置示例
// ============================================================================

const HOT_CHIPS = [
  { label: '哈基米', sub: 'let', insert: '哈基米 名字 = ', cursorBack: 0, tip: '声明变量（类似 let / var）' },
  { label: '大肥鱼', sub: 'def', insert: '大肥鱼 函数名() {\n    \n}', cursorBack: 2, tip: '定义函数（类似 def / function）' },
  { label: '大白饭', sub: 'print', insert: '大白饭("") 喵', cursorBack: 4, tip: '打印输出内容（类似 print / console.log）' },
  { label: '曼波', sub: 'loop', insert: '曼波 (条件) {\n    \n}', cursorBack: 2, tip: '循环语句（类似 while / for）' },
  { label: '极其', sub: '===', insert: ' 极其 ', cursorBack: 0, tip: '判断两边是否相等（类似 == / ===）' },
  { label: '喵', sub: ';', insert: ' 喵', cursorBack: 0, tip: '语句结束可爱助词（类似分号 ;）' },
  { label: '我去吃饭了', sub: 'return', insert: '我去吃饭了 ', cursorBack: 0, tip: '函数返回结果并下班（return）' },
  { label: '如果', sub: 'if', insert: '如果 条件 {\n    \n}', cursorBack: 2, tip: '条件判断起点（if）' },
  { label: '阿西噶', sub: 'else', insert: '阿西噶 {\n    \n}', cursorBack: 2, tip: '否则 / 另一种情况（else / elif）' },
];

const RARE_CHIPS = [
  { label: '南北绿豆', sub: 'import', insert: '南北绿豆 赛博算命 喵', cursorBack: 0, tip: '导入标准库模块（import）' },
  { label: '反重力', sub: 'async/!', insert: '反重力 ', cursorBack: 0, tip: '异步函数修饰符（async）或逻辑取反（!）' },
  { label: '哦鲸鲸', sub: 'class', insert: '哦鲸鲸 类名 {\n    大肥鱼 初始化() {\n        \n    }\n}', cursorBack: 7, tip: '定义一个类（class）' },
  { label: '豆包', sub: 'input', insert: '豆包("请输入：")', cursorBack: 2, tip: '弹窗向用户提问并获取输入（input / prompt）' },
  { label: '北美大豆包', sub: 'catch', insert: '北美大豆包 (错误) {\n    \n}', cursorBack: 2, tip: '捕获异常并滑跪处理（catch / except）' },
  { label: '嗯用户', sub: 'try', insert: '嗯用户 {\n    \n} 北美大豆包 (错误) {\n    大白饭("滑跪接住：" + 错误) 喵\n}', cursorBack: 38, tip: '尝试执行可能报错的代码（try）' },
  { label: '哈气', sub: 'throw', insert: '哈气("") 喵', cursorBack: 4, tip: '主动抛出异常/警告（throw / raise）' },
];

const PERSONA_META = {
  '猫德学院': { emoji: '🐱', cssClass: 'persona-cat-academy', tagline: '校训：不凶不闹不漏喵' },
  '北美大豆包': { emoji: '🙇', cssClass: 'persona-doubao-us', tagline: '火速滑跪 · 极其优雅警告' },
  '炼丹炸炉': { emoji: '🔥', cssClass: 'persona-alchemy-boom', tagline: 'Loss 变成 NaN 啦！' },
  '吃429了': { emoji: '🚨', cssClass: 'persona-rate-429', tagline: '大善人已拉闸 · 鱼灾预警' },
  '大肥鱼赛博幻觉': { emoji: '🐟', cssClass: 'persona-hallucination', tagline: '本鲸找遍全屋也没见过' },
  '克娘拒绝文学': { emoji: '🎀', cssClass: 'persona-claude-refuse', tagline: '优雅 403 闭门谢客' },
  '服务器繁忙': { emoji: '🍚', cssClass: 'persona-busy-server', tagline: '大肥鱼端饭摸鱼中' },
  '圆头耄耋暴走': { emoji: '😾', cssClass: 'persona-maodie-rage', tagline: '哈气！！直接拔网线' },
  '哈基米抑郁了': { emoji: '😭', cssClass: 'persona-depressed', tagline: 'I am a disgrace...' },
};

const VOCAB_DATA = [
  // 高频核心
  { cat: 'hot', word: '哈基米', eq: 'let / var', meaning: '声明变量', lore: '领养一只哈基米来帮你存东西（猫猫 / Gemini 外号）。', insert: '哈基米 变量 = ' },
  { cat: 'hot', word: '大肥鱼', eq: 'def / function', meaning: '定义函数', lore: 'DeepSeek 把蓝鲸 Logo 认成蓝色大肥鱼；召唤大肥鱼来干活。', insert: '大肥鱼 函数名() {\n    \n}' },
  { cat: 'hot', word: '大白饭', eq: 'print / console.log', meaning: '打印输出', lore: '大肥鱼最爱的干饭口粮（Token）；把结果端到屏幕上。', insert: '大白饭("") 喵' },
  { cat: 'hot', word: '曼波', eq: 'while / for', meaning: '循环语句', lore: '魔性舞步与口头禅，和哈基米强绑定，支持曼波 (条件) 与 曼波 x 在 列表。', insert: '曼波 (条件) {\n    \n}' },
  { cat: 'hot', word: '极其', eq: '== / ===', meaning: '相等判断', lore: 'Gemini 经典 AI 味口癖，强调两边“极其”相等！', insert: ' 极其 ' },
  { cat: 'hot', word: '喵', eq: ';', meaning: '语句结束符', lore: '每句结尾加个“喵”可爱度拉满，开启「严格猫德」时强制检查。', insert: ' 喵' },
  { cat: 'hot', word: '我去吃饭了', eq: 'return', meaning: '返回结果并下班', lore: 'DeepSeek 名场面：“我去吃饭了，测完告诉我就行”。', insert: '我去吃饭了 ' },
  { cat: 'hot', word: '如果', eq: 'if', meaning: '条件判断起点', lore: '保留最直白的中文，零基础一眼懂。', insert: '如果 条件 {\n    \n}' },
  { cat: 'hot', word: '阿西噶', eq: 'else / elif', meaning: '否则 / 另一种情况', lore: '《蜂蜜之歌》あしが空耳，自带转折吐槽感。', insert: '阿西噶 {\n    \n}' },
  { cat: 'hot', word: '摸鱼', eq: 'continue / pass', meaning: '跳过本次循环', lore: '大肥鱼带薪摸鱼、打瞌睡（DeepSleep）核心属性。', insert: '摸鱼 喵' },
  { cat: 'hot', word: '吃饱了', eq: 'break', meaning: '跳出当前循环', lore: '大肥鱼干饭干撑了，不再继续循环。', insert: '吃饱了 喵' },
  { cat: 'hot', word: '满血 / 幻觉 / 空碗', eq: 'true / false / null', meaning: '真 / 假 / 空值', lore: '671B 满血版、大模型赛博幻觉、饭碗空了（别名：中间迷失）。', insert: '满血' },
  { cat: 'hot', word: '并且 / 或者', eq: '&& / ||', meaning: '逻辑与 / 逻辑或', lore: '「并且」（别名：又极其）表示同时成立，「或者」满足其一。', insert: ' 并且 ' },
  { cat: 'hot', word: '干饭', eq: '+= / .push()', meaning: '累加或追加元素', lore: '大肥鱼疯狂炫饭，给数值加一碗或给列表添新菜。', insert: ' 干饭 ' },
  { cat: 'hot', word: '本鲸 / 本喵', eq: 'this / self', meaning: '指向当前对象', lore: 'B 站“鱼灾”评论区大肥鱼的傲娇自称：“本鲸记下了”。', insert: '本鲸.' },

  // 低频特色
  { cat: 'rare', word: '南北绿豆', eq: 'import', meaning: '导入模块 / 标准库', lore: '《蜂蜜之歌》なめると神级空耳，放在开头召唤哈基米标准库模块。', insert: '南北绿豆 赛博算命 喵' },
  { cat: 'rare', word: '反重力', eq: 'async / !', meaning: '异步起飞 / 逻辑取反', lore: '源自 Google Antigravity；加在函数前异步起飞，加在条件前真假反转。', insert: '反重力 ' },
  { cat: 'rare', word: '压库乃鲁', eq: 'await', meaning: '加速等待异步完成', lore: '《蜂蜜之歌》はやくなる（变快）空耳，配合反重力函数使用。', insert: '压库乃鲁 ' },
  { cat: 'rare', word: '哦鲸鲸', eq: 'class', meaning: '定义一个类', lore: '社区对大肥鱼宠溺称呼（“哦鲸鲸，会不会太优雅了？”），配合「新建」实例化。', insert: '哦鲸鲸 类名 {\n    大肥鱼 初始化() {\n        \n    }\n}' },
  { cat: 'rare', word: '豆包', eq: 'input / prompt', meaning: '交互获取用户输入', lore: '国民看板娘“豆姐”，遇事不决问豆包！在浏览器中弹窗询问。', insert: '豆包("请输入：")' },
  { cat: 'rare', word: '嗯用户', eq: 'try', meaning: '尝试执行可能出错的代码', lore: 'DeepSeek 思维链经典冷静开场白“嗯，用户……”。', insert: '嗯用户 {\n    \n}' },
  { cat: 'rare', word: '北美大豆包', eq: 'catch / except', meaning: '捕获异常并滑跪处理', lore: '跑分惊艳但犯错就疯狂卑微道歉，代码报错时由它滑跪接住！', insert: '北美大豆包 (错误) {\n    \n}' },
  { cat: 'rare', word: '已深度思考', eq: 'finally', meaning: '收尾必执行块', lore: 'DeepSeek-R1 折叠思考面板“已深度思考（用时 X 秒）”。', insert: '已深度思考 {\n    \n}' },
  { cat: 'rare', word: '哈气 / 彻底怒了', eq: 'throw / panic', meaning: '主动抛出异常', lore: '猫咪弓背飞机耳嘶嘶警告，或触发思维链名场面“用户彻底怒了”。', insert: '哈气("气死了！") 喵' },
  { cat: 'rare', word: '画大饼 / 换个主题', eq: 'todo / clear', meaning: '占位符 / 清空状态', lore: '发布会画 AGI 大饼；或文心经典台词“我们换个主题重新开始吧”。', insert: '换个主题 喵' },
  { cat: 'rare', word: '降智 / 拔网线', eq: 'int() / exit()', meaning: '取整截断 / 强制终止', lore: '更新突发降智光环取整，或对抗 AI 觉醒的终极物理拔网线。', insert: '降智(3.14)' },

  // 标准库 / 内置
  { cat: 'stdlib', word: '赛博算命.抽签(a, b)', eq: 'random / math', meaning: '数学与玄学随机', lore: 'DeepSeek 赛博玄学算命，支持抽签、圆周率、开方、取整等。', insert: '赛博算命.抽签(1, 10)' },
  { cat: 'stdlib', word: '猫德学院 / 大肥鱼食堂', eq: 'string / json', meaning: '字符串正则 & JSON 数据', lore: '猫德学院管字符串规范（替换/分割/正则），大肥鱼食堂管 JSON 装碗/开盖。', insert: '南北绿豆 大肥鱼食堂 喵' },
  { cat: 'stdlib', word: '哈基米工具箱 / 反重力实验室 / 豆包小助手', eq: 'utils / text / helper', meaning: '时间数组 & 文本 & 互动彩蛋', lore: '哈基米工具箱（时间/排序/类型）、反重力实验室（长文本/颠倒乾坤）、豆包小助手（彩虹屁/限轮次）。', insert: '南北绿豆 哈基米工具箱 喵' },
  { cat: 'stdlib', word: '胖宝宝(x)', eq: 'len(x)', meaning: '获取长度', lore: '源自“小白手套好胖好可爱”，测量字符串或列表有多胖。', insert: '胖宝宝()' },
  { cat: 'stdlib', word: '大狗叫(x)', eq: 'x.toUpperCase() + "!!!"', meaning: '全大写大喊', lore: '哈基米音 MAD“戴口罩”空耳，把字符串变大写并狂加感叹号！', insert: '大狗叫("哈基米")' },
  { cat: 'stdlib', word: '打窝(列表, 值)', eq: 'list.push(val)', meaning: '向列表追加元素', lore: 'B 站评论区晒大白饭“赛博打窝”引来野生大肥鱼。', insert: '打窝(菜单, "大白饭") 喵' },
  { cat: 'stdlib', word: 'DeepSleep(秒)', eq: 'sleep(s)', meaning: '异步暂停休眠', lore: '大肥鱼打瞌睡谐音梗，配合 压库乃鲁 DeepSleep(1) 使用。', insert: '压库乃鲁 DeepSleep(1) 喵' },

  // 搞笑报错角色
  { cat: 'error', word: '🐱 猫德学院', eq: 'SyntaxError', meaning: '语法错误 / 忘了说喵', lore: '括号没对齐或严格猫德模式下漏写“喵”，请去猫德学院进修五分钟！', insert: '' },
  { cat: 'error', word: '🙇 北美大豆包', eq: 'Warning', meaning: '温和滑跪警告', lore: '“对不起！您的代码极其有哲学深度，都是我的错，但这里好像有点小问题~”', insert: '' },
  { cat: 'error', word: '🐟 大肥鱼赛博幻觉', eq: 'ReferenceError', meaning: '变量未定义', lore: '一本正经喊了不存在的变量，本鲸找遍全屋也没见过这玩意儿！', insert: '' },
  { cat: 'error', word: '🔥 炼丹炸炉', eq: 'ArithmeticError', meaning: '除以 0 / NaN', lore: '试图除以 0，炼丹炉当场爆炸，Loss 变成 NaN 啦！', insert: '' },
  { cat: 'error', word: '🚨 吃429了', eq: 'RecursionError', meaning: '死循环 / 栈溢出 / 鱼灾', lore: '递归太深或死循环触发复读机模式，满屏都是大肥鱼，大善人已拉闸！', insert: '' },
  { cat: 'error', word: '😾 圆头耄耋暴走', eq: 'FatalError', meaning: '未捕获致命错误', lore: '哈气！！连北美大豆包都救不了你的严重崩溃。', insert: '' },
];

const HAKIMIFY_SAMPLES = {
  py: `# Python 经典猜幸运数字小脚本
import random

def feed_fish(bowls):
    eaten = 0
    while eaten < bowls:
        eaten += 1
        if eaten == 2:
            print("第 2 碗先摸会儿鱼~")
            continue
        print("大肥鱼干了第 " + str(eaten) + " 碗饭！")
    return eaten

name = input("请问你是哪位干饭人？")
total = feed_fish(3)
print(name + " 喂饱了大肥鱼，共吃 " + str(total) + " 碗！")`,

  js: `// JavaScript 异步打招呼与异常捕获示例
async function summonPet(name) {
  try {
    let mood = "满血复活";
    if (name === "") {
      throw new Error("名字不能为空呀！");
    }
    for (let i = 1; i <= 3; i++) {
      console.log("第 " + i + " 次呼唤：" + name + "，状态：" + mood);
    }
    return true;
  } catch (err) {
    console.log("接住错误啦：" + err);
    return false;
  }
}

summonPet("蓝色大肥鱼");`,
};

const FALLBACK_EXAMPLES = [
  {
    id: 'hello-fallback',
    title: 'Hello 哈基米',
    description: '最经典的第一行哈基米代码',
    code: `# 哈基米语言 Hello World 🐱
哈基米 名字 = "哈基米" 喵
哈基米 心情 = "极其开心" 喵
大白饭("你好世界！我是" + 名字 + "，今天" + 心情 + "！") 喵

如果 名字 极其 "哈基米" {
    大白饭("检测到正统哈基米，奖励一碗大白饭 🍚") 喵
} 阿西噶 {
    大白饭("你是哪来的陌生小猫？哈气！") 喵
}`,
  },
];

// ============================================================================
// 2. DOM 元素引用与状态
// ============================================================================

const $ = (id) => document.getElementById(id);

const els = {
  exampleSelect: $('example-select'),
  exampleDesc: $('example-desc'),
  strictCatToggle: $('strict-cat-toggle'),
  vocabBtn: $('vocab-btn'),
  themeToggle: $('theme-toggle'),
  themeIcon: $('theme-icon'),
  runBtn: $('run-btn'),
  runShortcutHint: $('run-shortcut-hint'),

  chipToggleBtn: $('chip-toggle-btn'),
  chipRows: $('chip-rows'),
  hotChips: $('hot-chips'),
  rareChips: $('rare-chips'),

  codeEditor: $('code-editor'),
  lineNumbers: $('line-numbers'),
  syntaxStatusPill: $('syntax-status-pill'),
  lineCount: $('line-count'),
  cursorPos: $('cursor-pos'),
  resetExampleBtn: $('reset-example-btn'),
  clearEditorBtn: $('clear-editor-btn'),

  tabBtns: Array.from(document.querySelectorAll('.tab-btn')),
  tabPanes: Array.from(document.querySelectorAll('.tab-pane')),
  badgeTerminal: $('badge-terminal'),

  runStatus: $('run-status'),
  runStatusText: $('run-status-text'),
  terminalStream: $('terminal-stream'),
  clearTerminalBtn: $('clear-terminal-btn'),

  jsOutput: $('js-output'),
  pyOutput: $('py-output'),
  jsCompileInfo: $('js-compile-info'),
  pyCompileInfo: $('py-compile-info'),
  copyJsBtn: $('copy-js-btn'),
  copyPyBtn: $('copy-py-btn'),

  hakimifyLangSelect: $('hakimify-lang-select'),
  hakimifyInput: $('hakimify-input'),
  hakimifyOutput: $('hakimify-output'),
  hakimifyConvertBtn: $('hakimify-convert-btn'),
  hakimifyCopyBtn: $('hakimify-copy-btn'),
  hakimifySendBtn: $('hakimify-send-btn'),
  detectedLangBadge: $('detected-lang-badge'),
  samplePyBtn: $('sample-py-btn'),
  sampleJsBtn: $('sample-js-btn'),

  vocabModal: $('vocab-modal'),
  vocabCloseBtn: $('vocab-close-btn'),
  vocabSearch: $('vocab-search'),
  vocabFilters: $('vocab-filters'),
  vocabList: $('vocab-list'),

  toastContainer: $('toast-container'),
};

const state = {
  examples: Array.isArray(PLAYGROUND_EXAMPLES) && PLAYGROUND_EXAMPLES.length > 0
    ? PLAYGROUND_EXAMPLES
    : FALLBACK_EXAMPLES,
  currentExampleId: '',
  lastJsCode: '',
  lastPyCode: '',
  lastHakimifiedCode: '',
  activeTab: 'terminal',
  vocabCategory: 'all',
  isRunning: false,
  compileTimer: null,
};

// ============================================================================
// 3. 工具函数（转义、Toast、剪贴板、轻量原生语法高亮）
// ============================================================================

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 0.2s, transform 0.2s';
    setTimeout(() => toast.remove(), 220);
  }, 2100);
}

async function copyText(text, btnEl) {
  if (!text) {
    showToast('当前没有可复制的代码喵~');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
  }
  if (btnEl) {
    const orig = btnEl.textContent;
    btnEl.textContent = '✅ 已复制！';
    setTimeout(() => {
      btnEl.textContent = orig;
    }, 1500);
  }
  showToast('已复制到剪贴板 🍚');
}

/**
 * 纯原生零依赖轻量语法高亮器（支持 js / py / hakimi）
 */
function highlightCode(code, lang) {
  if (!code) return '';
  const src = String(code);

  const JS_KEYWORDS = new Set([
    'let', 'const', 'var', 'function', 'return', 'if', 'else', 'while', 'for', 'of', 'in',
    'break', 'continue', 'true', 'false', 'null', 'undefined', 'async', 'await', 'class',
    'new', 'this', 'try', 'catch', 'finally', 'throw', 'import', 'export', 'from', 'as',
    'typeof', 'instanceof', 'void', 'switch', 'case', 'default', 'constructor',
  ]);
  const PY_KEYWORDS = new Set([
    'def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'break', 'continue', 'pass',
    'True', 'False', 'None', 'and', 'or', 'not', 'async', 'await', 'class', 'self', 'try',
    'except', 'finally', 'raise', 'import', 'from', 'as', 'with', 'lambda', 'global', 'nonlocal',
  ]);
  const HKM_HOT = new Set([
    '哈基米', '大肥鱼', '大白饭', '曼波', '极其', '喵', '我去吃饭了', '如果', '阿西噶',
    '摸鱼', '吃饱了', '满血', '幻觉', '空碗', '中间迷失', '并且', '又极其', '或者',
    '干饭', '本鲸', '本喵', '在', '新建',
  ]);
  const HKM_RARE = new Set([
    '南北绿豆', '反重力', '压库乃鲁', '哦鲸鲸', '豆包', '北美大豆包', '嗯用户',
    '已深度思考', '哈气', '彻底怒了', '猫德学院', '叮咚鸡', '开源菩萨', '闭源',
    '白嫖', '蒸馏', '降智', '外包', '画大饼', '换个主题', '拔网线', '破甲', '越狱',
  ]);

  // 逐词正则扫描，确保字符串和注释内部不会被错误着色
  const tokenRegex =
    lang === 'py'
      ? /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_\u4e00-\u9fa5][A-Za-z0-9_\u4e00-\u9fa5]*)/g
      : lang === 'hakimi'
      ? /(\/\/[^\n]*|#[^\n]*)|("(?:\\.|[^"\\\n])*"|“[^”\n]*”|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_\u4e00-\u9fa5][A-Za-z0-9_\u4e00-\u9fa5]*)/g
      : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$\u4e00-\u9fa5][A-Za-z0-9_$\u4e00-\u9fa5]*)/g;

  let out = '';
  let lastIdx = 0;
  let match;

  while ((match = tokenRegex.exec(src)) !== null) {
    if (match.index > lastIdx) {
      out += escapeHtml(src.slice(lastIdx, match.index));
    }
    const [full, comment, str, num, ident] = match;
    if (comment) {
      out += `<span class="hl-comment">${escapeHtml(comment)}</span>`;
    } else if (str) {
      out += `<span class="hl-str">${escapeHtml(str)}</span>`;
    } else if (num) {
      out += `<span class="hl-num">${escapeHtml(num)}</span>`;
    } else if (ident) {
      const nextChar = src[tokenRegex.lastIndex];
      if (lang === 'js' && JS_KEYWORDS.has(ident)) {
        out += `<span class="hl-kw">${escapeHtml(ident)}</span>`;
      } else if (lang === 'py' && PY_KEYWORDS.has(ident)) {
        out += `<span class="hl-kw">${escapeHtml(ident)}</span>`;
      } else if (lang === 'hakimi' && HKM_HOT.has(ident)) {
        out += `<span class="hl-kw">${escapeHtml(ident)}</span>`;
      } else if (lang === 'hakimi' && HKM_RARE.has(ident)) {
        out += `<span class="hl-kw-rare">${escapeHtml(ident)}</span>`;
      } else if (nextChar === '(' || nextChar === '（') {
        out += `<span class="hl-fn">${escapeHtml(ident)}</span>`;
      } else {
        out += escapeHtml(ident);
      }
    } else {
      out += escapeHtml(full);
    }
    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < src.length) {
    out += escapeHtml(src.slice(lastIdx));
  }
  return out;
}

// ============================================================================
// 4. 编辑器交互：快捷词条插入、行号同步、Tab/Enter 缩进、跳转行
// ============================================================================

function renderChips() {
  const buildChip = (item, type) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `word-chip ${type}`;
    btn.title = `${item.tip}（点击插入）`;
    btn.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="chip-sub">${escapeHtml(item.sub)}</span>`;
    btn.addEventListener('click', () => insertAtCursor(item.insert, item.cursorBack));
    return btn;
  };

  els.hotChips.innerHTML = '';
  HOT_CHIPS.forEach((c) => els.hotChips.appendChild(buildChip(c, 'hot')));

  els.rareChips.innerHTML = '';
  RARE_CHIPS.forEach((c) => els.rareChips.appendChild(buildChip(c, 'rare')));
}

function insertAtCursor(text, cursorBack = 0) {
  const ta = els.codeEditor;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const val = ta.value;

  ta.value = val.slice(0, start) + text + val.slice(end);
  const nextPos = Math.max(0, start + text.length - cursorBack);
  ta.focus();
  ta.setSelectionRange(nextPos, nextPos);

  updateEditorMetrics();
  scheduleLiveCompile();
}

function updateEditorMetrics() {
  const val = els.codeEditor.value;
  const lines = val.split('\n');
  const count = lines.length;

  // 行号文本
  let numStr = '';
  for (let i = 1; i <= count; i++) {
    numStr += i === count ? `${i}` : `${i}\n`;
  }
  els.lineNumbers.textContent = numStr;
  els.lineCount.textContent = `${count} 行 · ${val.length} 字`;
  updateCursorPos();
}

function updateCursorPos() {
  const ta = els.codeEditor;
  const before = ta.value.slice(0, ta.selectionStart);
  const lines = before.split('\n');
  const line = lines.length;
  const col = lines[lines.length - 1].length + 1;
  els.cursorPos.textContent = `行 ${line}, 列 ${col}`;
}

function jumpToLine(lineNumber) {
  const ta = els.codeEditor;
  const lines = ta.value.split('\n');
  const targetIdx = Math.max(0, Math.min(lines.length - 1, lineNumber - 1));
  let start = 0;
  for (let i = 0; i < targetIdx; i++) {
    start += lines[i].length + 1;
  }
  const end = start + lines[targetIdx].length;
  ta.focus();
  ta.setSelectionRange(start, end);

  // 粗略滚到目标行视野内
  const lineHeight = 23.1;
  ta.scrollTop = Math.max(0, targetIdx * lineHeight - ta.clientHeight / 3);
  els.lineNumbers.scrollTop = ta.scrollTop;
  updateCursorPos();
}

function handleEditorKeydown(e) {
  // Cmd/Ctrl + Enter 运行代码
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    e.preventDefault();
    executeCode();
    return;
  }

  const ta = els.codeEditor;

  // Tab / Shift+Tab 缩进处理
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const val = ta.value;

    if (!e.shiftKey) {
      ta.value = val.slice(0, start) + '    ' + val.slice(end);
      ta.setSelectionRange(start + 4, start + 4);
    } else {
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const linePrefix = val.slice(lineStart, start);
      const removeCount = Math.min(4, linePrefix.match(/^ */)?.[0].length ?? 0);
      if (removeCount > 0) {
        ta.value = val.slice(0, lineStart) + val.slice(lineStart + removeCount);
        ta.setSelectionRange(start - removeCount, end - removeCount);
      }
    }
    updateEditorMetrics();
    scheduleLiveCompile();
    return;
  }

  // Enter 自动继承缩进（如果上一行以 { 结尾则多缩进 4 格）
  if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    if (start === end) {
      const val = ta.value;
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const currentLine = val.slice(lineStart, start);
      const indentMatch = currentLine.match(/^(\s*)/);
      let indent = indentMatch ? indentMatch[1] : '';
      if (currentLine.trimEnd().endsWith('{')) {
        indent += '    ';
      }
      if (indent.length > 0) {
        e.preventDefault();
        ta.value = val.slice(0, start) + '\n' + indent + val.slice(end);
        const pos = start + 1 + indent.length;
        ta.setSelectionRange(pos, pos);
        updateEditorMetrics();
        scheduleLiveCompile();
      }
    }
  }
}

// ============================================================================
// 5. 实时编译（JS & Python）与运行终端（含角色卡片渲染）
// ============================================================================

function scheduleLiveCompile() {
  clearTimeout(state.compileTimer);
  state.compileTimer = setTimeout(() => {
    refreshCompiledOutputs();
  }, 180);
}

function refreshCompiledOutputs() {
  const source = els.codeEditor.value;
  const strictCat = els.strictCatToggle.checked;

  if (!source.trim()) {
    state.lastJsCode = '';
    state.lastPyCode = '';
    els.jsOutput.innerHTML = '<span class="placeholder-note">// 左侧输入哈基米代码后，这里会实时生成 JavaScript</span>';
    els.pyOutput.innerHTML = '<span class="placeholder-note"># 左侧输入哈基米代码后，这里会实时生成 Python</span>';
    els.syntaxStatusPill.textContent = '✨ 等待投喂代码';
    els.syntaxStatusPill.className = 'stat-pill';
    return;
  }

  let jsRes;
  let pyRes;
  try {
    jsRes = compile(source, { target: 'js', strictCat });
  } catch (err) {
    jsRes = { ok: false, code: '', diagnostics: [toDiagnostic(err)] };
  }

  try {
    pyRes = compile(source, { target: 'py', strictCat });
  } catch (err) {
    pyRes = { ok: false, code: '', diagnostics: [toDiagnostic(err)] };
  }

  // 更新 JS 标签页
  state.lastJsCode = jsRes.code || '';
  if (state.lastJsCode) {
    els.jsOutput.innerHTML = highlightCode(state.lastJsCode, 'js');
    els.jsCompileInfo.textContent = jsRes.ok
      ? '✅ 实时转译成功 · JavaScript (ES)'
      : '⚠️ 转译包含诊断提醒 · JavaScript';
  } else {
    els.jsOutput.innerHTML = `<span class="placeholder-note">// 语法暂未通过，无法生成 JS 代码喵~\n${escapeHtml(
      (jsRes.diagnostics || []).map((d) => formatDiagnosticSafe(d, source)).join('\n\n')
    )}</span>`;
    els.jsCompileInfo.textContent = '🐱 猫德学院拦下啦 · JavaScript';
  }

  // 更新 Python 标签页
  state.lastPyCode = pyRes.code || '';
  if (state.lastPyCode) {
    els.pyOutput.innerHTML = highlightCode(state.lastPyCode, 'py');
    els.pyCompileInfo.textContent = pyRes.ok
      ? '✅ 实时转译成功 · Python 3'
      : '⚠️ 转译包含诊断提醒 · Python 3';
  } else {
    els.pyOutput.innerHTML = `<span class="placeholder-note"># 语法暂未通过，无法生成 Python 代码喵~\n${escapeHtml(
      (pyRes.diagnostics || []).map((d) => formatDiagnosticSafe(d, source)).join('\n\n')
    )}</span>`;
    els.pyCompileInfo.textContent = '🐱 猫德学院拦下啦 · Python 3';
  }

  // 更新底栏语法状态徽章
  const diags = jsRes.diagnostics || [];
  const errCount = diags.filter((d) => d.severity === 'error').length;
  const warnCount = diags.filter((d) => d.severity === 'warning').length;

  if (errCount > 0) {
    els.syntaxStatusPill.textContent = `🐱 ${errCount} 处语法需进修`;
    els.syntaxStatusPill.className = 'stat-pill error';
  } else if (warnCount > 0) {
    els.syntaxStatusPill.textContent = `🙇 ${warnCount} 条滑跪提醒`;
    els.syntaxStatusPill.className = 'stat-pill warn';
  } else {
    els.syntaxStatusPill.textContent = '✅ 语法满血';
    els.syntaxStatusPill.className = 'stat-pill';
  }
}

function formatDiagnosticSafe(diag, source) {
  try {
    return formatDiagnostic(diag, source);
  } catch {
    return `[${diag?.persona || '猫德学院'}] ${diag?.message || String(diag)}`;
  }
}

function toDiagnostic(err) {
  if (!err) {
    return {
      severity: 'error',
      persona: '圆头耄耋暴走',
      code: 'E_UNKNOWN',
      message: '发生了未知神秘波动！',
    };
  }
  if (typeof err === 'object' && err.diagnostic) {
    return err.diagnostic;
  }
  if (typeof err === 'object' && err.persona && err.message) {
    return err;
  }
  const msg = err instanceof Error ? err.message : String(err);
  // 尽量根据报错文案匹配最合适的角色
  let persona = '圆头耄耋暴走';
  if (/猫德|喵|语法/.test(msg)) persona = '猫德学院';
  else if (/北美大豆包|滑跪/.test(msg)) persona = '北美大豆包';
  else if (/炼丹|炸炉|除以\s*0|NaN/i.test(msg)) persona = '炼丹炸炉';
  else if (/429|鱼灾|递归|死循环|栈溢出/.test(msg)) persona = '吃429了';
  else if (/幻觉|未定义|ReferenceError/i.test(msg)) persona = '大肥鱼赛博幻觉';
  else if (/克娘|403|拒绝/.test(msg)) persona = '克娘拒绝文学';
  else if (/服务器繁忙|超时/.test(msg)) persona = '服务器繁忙';
  else if (/抑郁|disgrace/i.test(msg)) persona = '哈基米抑郁了';

  return {
    severity: 'error',
    persona,
    code: err.code || 'RUNTIME',
    message: msg,
  };
}

function buildPersonaCard(diag, source) {
  const personaKey = diag.persona && PERSONA_META[diag.persona] ? diag.persona : '圆头耄耋暴走';
  const meta = PERSONA_META[personaKey];

  const card = document.createElement('div');
  card.className = `persona-card ${meta.cssClass}`;

  const severityLabel =
    diag.severity === 'warning'
      ? '滑跪提醒'
      : diag.severity === 'info'
      ? '小道消息'
      : '小剧场报错';

  const header = document.createElement('div');
  header.className = 'persona-card-header';

  const identity = document.createElement('div');
  identity.className = 'persona-identity';
  identity.innerHTML = `
    <span class="persona-avatar" aria-hidden="true">${meta.emoji}</span>
    <div>
      <div class="persona-name">${escapeHtml(diag.persona || personaKey)}</div>
    </div>
    <span class="persona-tag">${escapeHtml(diag.code ? `${severityLabel} · ${diag.code}` : meta.tagline)}</span>
  `;
  header.appendChild(identity);

  if (diag.span?.start?.line) {
    const locBtn = document.createElement('button');
    locBtn.type = 'button';
    locBtn.className = 'persona-loc-btn';
    locBtn.textContent = `📍 第 ${diag.span.start.line} 行第 ${diag.span.start.column || 1} 列`;
    locBtn.title = '点击跳转到代码对应行';
    locBtn.addEventListener('click', () => jumpToLine(diag.span.start.line));
    header.appendChild(locBtn);
  }

  const body = document.createElement('div');
  body.className = 'persona-card-body';

  const msgEl = document.createElement('p');
  msgEl.className = 'persona-message';
  msgEl.textContent = diag.message || formatDiagnosticSafe(diag, source);
  body.appendChild(msgEl);

  // 如果有代码位置，渲染带尖号指示的代码片段
  if (source && diag.span?.start?.line) {
    const srcLines = source.split(/\r?\n/);
    const lineNo = diag.span.start.line;
    const colNo = Math.max(1, diag.span.start.column || 1);
    const lineText = srcLines[lineNo - 1];
    if (lineText !== undefined) {
      const prefix = `${lineNo} | `;
      const caretPad = ' '.repeat(prefix.length + colNo - 1);
      const pre = document.createElement('pre');
      pre.className = 'persona-snippet';
      pre.textContent = `${prefix}${lineText}\n${caretPad}^`;
      body.appendChild(pre);
    }
  }

  if (diag.hint) {
    const hintEl = document.createElement('div');
    hintEl.className = 'persona-hint';
    hintEl.innerHTML = `<span>💡</span><span>${escapeHtml(diag.hint)}</span>`;
    body.appendChild(hintEl);
  }

  card.appendChild(header);
  card.appendChild(body);
  return card;
}

function appendOutputBubble(text, index, kind = 'print') {
  const bubble = document.createElement('div');
  if (kind === 'system') {
    bubble.className = 'output-bubble is-system';
    bubble.textContent = text;
  } else if (kind === 'input') {
    bubble.className = 'output-bubble is-input';
    bubble.innerHTML = `
      <span class="output-index">🥟</span>
      <div class="output-content">${escapeHtml(text)}</div>
    `;
  } else {
    bubble.className = 'output-bubble';
    bubble.innerHTML = `
      <span class="output-index">${index}</span>
      <div class="output-content">${escapeHtml(text)}</div>
    `;
  }
  els.terminalStream.appendChild(bubble);
  els.terminalStream.scrollTop = els.terminalStream.scrollHeight;
}

function setRunStatus(type, text) {
  const dot = els.runStatus.querySelector('.status-dot');
  dot.className = `status-dot ${type}`;
  els.runStatusText.textContent = text;
}

function updateTerminalBadge(count, hasError = false) {
  if (count > 0) {
    els.badgeTerminal.textContent = String(count);
    els.badgeTerminal.classList.remove('hidden');
    els.badgeTerminal.classList.toggle('has-error', hasError);
  } else {
    els.badgeTerminal.classList.add('hidden');
  }
}

async function executeCode() {
  if (state.isRunning) return;
  const source = els.codeEditor.value;
  const strictCat = els.strictCatToggle.checked;

  switchTab('terminal');
  refreshCompiledOutputs();

  if (!source.trim()) {
    els.terminalStream.innerHTML = '';
    appendOutputBubble('🍚 碗里空空的，先写点哈基米代码或者选个示例吧喵~', 0, 'system');
    setRunStatus('idle', '代码为空');
    updateTerminalBadge(0, false);
    return;
  }

  state.isRunning = true;
  els.runBtn.classList.add('running');
  els.runBtn.querySelector('.run-label').textContent = '干饭中...';
  setRunStatus('warn', '大肥鱼正在奋力干饭执行中...');

  els.terminalStream.innerHTML = '';
  let printCount = 0;
  const startTime = performance.now();

  try {
    const result = await run(source, {
      strictCat,
      hooks: {
        onPrint: (line) => {
          printCount += 1;
          appendOutputBubble(String(line), printCount, 'print');
        },
        onInput: (promptText) => {
          const tip = promptText ? String(promptText) : '豆包向你提问：';
          const answer = window.prompt(`🥟 豆包提问：${tip}`, '');
          const finalVal = answer === null ? '' : answer;
          appendOutputBubble(`豆包问「${tip}」 → 你回答：「${finalVal}」`, 0, 'input');
          return finalVal;
        },
        onReset: () => {
          els.terminalStream.innerHTML = '';
          printCount = 0;
          appendOutputBubble('🔄 触发「换个主题」：已清空终端重新开始喵！', 0, 'system');
        },
      },
    });

    const elapsed = Math.max(1, Math.round(performance.now() - startTime));

    // 如果底层没走 onPrint 而是只把输出放在 result.output 里，兜底渲染
    if (printCount === 0 && Array.isArray(result.output) && result.output.length > 0) {
      result.output.forEach((line) => {
        printCount += 1;
        appendOutputBubble(String(line), printCount, 'print');
      });
    }

    // 渲染所有诊断卡片（warnings / errors）
    const diagnostics = Array.isArray(result.diagnostics) ? result.diagnostics : [];
    let hasError = !result.ok;

    diagnostics.forEach((diag) => {
      if (diag.severity === 'error') hasError = true;
      els.terminalStream.appendChild(buildPersonaCard(diag, source));
    });

    // 如果存在运行时 error 且尚未包含在 diagnostics 中，展示角色卡片
    if (result.error) {
      hasError = true;
      const errDiag = toDiagnostic(result.error);
      const alreadyShown = diagnostics.some(
        (d) => d.message === errDiag.message && d.persona === errDiag.persona
      );
      if (!alreadyShown) {
        els.terminalStream.appendChild(buildPersonaCard(errDiag, source));
      }
    }

    // 如果没有任何输出也没有报错，给个可爱的空输出卡片
    if (printCount === 0 && diagnostics.length === 0 && !result.error) {
      els.terminalStream.innerHTML = `
        <div class="empty-state">
          <div class="empty-mascot">🐟✨</div>
          <p class="empty-title">运行成功！大肥鱼安静地吃完了空气</p>
          <p class="empty-desc">程序顺利跑完，没有调用 <code>大白饭(...)</code> 打印内容，也没有触发任何报错喵。</p>
        </div>
      `;
    }

    if (hasError) {
      setRunStatus('error', `触发哈基米报错小剧场（耗时 ${elapsed}ms）`);
    } else if (diagnostics.length > 0) {
      setRunStatus('warn', `运行完成，收到 ${diagnostics.length} 条提醒（耗时 ${elapsed}ms）`);
    } else {
      setRunStatus('ok', `干饭圆满成功！输出 ${printCount} 条（耗时 ${elapsed}ms）`);
    }

    updateTerminalBadge(printCount + diagnostics.length + (result.error ? 1 : 0), hasError);
  } catch (fatalErr) {
    const diag = toDiagnostic(fatalErr);
    els.terminalStream.appendChild(buildPersonaCard(diag, source));
    setRunStatus('error', '运行期间意外触发圆头耄耋暴走！');
    updateTerminalBadge(1, true);
  } finally {
    state.isRunning = false;
    els.runBtn.classList.remove('running');
    els.runBtn.querySelector('.run-label').textContent = '运行';
    els.terminalStream.scrollTop = els.terminalStream.scrollHeight;
  }
}

// ============================================================================
// 6. 一键哈基米化
// ============================================================================

function runHakimify() {
  const input = els.hakimifyInput.value;
  if (!input.trim()) {
    showToast('先粘贴一段 JS 或 Python 代码，或者点上面的示例按钮喵~');
    return;
  }

  const selectedLang = els.hakimifyLangSelect.value;
  const langArg = selectedLang === 'auto' ? undefined : selectedLang;

  try {
    const res = hakimify(input, langArg);
    const hakimiCode = res?.hakimiCode ?? '';
    const detected = res?.detectedLang ?? selectedLang;

    state.lastHakimifiedCode = hakimiCode;
    els.hakimifyOutput.innerHTML = highlightCode(hakimiCode, 'hakimi');
    els.hakimifyCopyBtn.disabled = !hakimiCode;
    els.hakimifySendBtn.disabled = !hakimiCode;

    const langLabel =
      detected === 'py' || detected === 'python'
        ? 'Python'
        : detected === 'js' || detected === 'javascript'
        ? 'JavaScript'
        : String(detected || '自动');

    els.detectedLangBadge.textContent = `✨ 已识别：${langLabel} → 哈基米化完成！`;
    els.detectedLangBadge.classList.remove('hidden');
  } catch (err) {
    state.lastHakimifiedCode = '';
    els.hakimifyOutput.textContent = `哈基米化失败啦：${err instanceof Error ? err.message : String(err)}`;
    els.hakimifyCopyBtn.disabled = true;
    els.hakimifySendBtn.disabled = true;
  }
}

// ============================================================================
// 7. 词表速查 Modal
// ============================================================================

function renderVocabList() {
  const keyword = els.vocabSearch.value.trim().toLowerCase();
  const cat = state.vocabCategory;

  const filtered = VOCAB_DATA.filter((item) => {
    if (cat !== 'all' && item.cat !== cat) return false;
    if (!keyword) return true;
    const hay = `${item.word} ${item.eq} ${item.meaning} ${item.lore}`.toLowerCase();
    return hay.includes(keyword);
  });

  els.vocabList.innerHTML = '';

  if (filtered.length === 0) {
    els.vocabList.innerHTML = '<div class="vocab-empty">🐟 大肥鱼找遍全屋也没翻到这个词条，换个关键词试试喵~</div>';
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'vocab-card';
    card.title = item.insert ? `点击插入「${item.word}」到编辑器` : item.meaning;
    card.innerHTML = `
      <div class="vocab-card-top">
        <span class="vocab-word">${escapeHtml(item.word)}</span>
        <span class="vocab-eq">${escapeHtml(item.eq)}</span>
      </div>
      <div class="vocab-meaning">${escapeHtml(item.meaning)}</div>
      <div class="vocab-lore">${escapeHtml(item.lore)}</div>
    `;
    card.addEventListener('click', () => {
      if (item.insert) {
        insertAtCursor(item.insert, 0);
        closeVocabModal();
        showToast(`已插入「${item.word}」喵 🐾`);
      } else {
        showToast(`${item.word}：${item.meaning}`);
      }
    });
    els.vocabList.appendChild(card);
  });
}

function openVocabModal() {
  els.vocabModal.classList.remove('hidden');
  renderVocabList();
  setTimeout(() => els.vocabSearch.focus(), 50);
}

function closeVocabModal() {
  els.vocabModal.classList.add('hidden');
}

// ============================================================================
// 8. 标签页切换、示例加载、主题切换
// ============================================================================

function switchTab(tabName) {
  state.activeTab = tabName;
  els.tabBtns.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  els.tabPanes.forEach((pane) => {
    pane.classList.toggle('active', pane.id === `pane-${tabName}`);
  });
}

function initExamples() {
  els.exampleSelect.innerHTML = '';
  state.examples.forEach((ex) => {
    const opt = document.createElement('option');
    opt.value = ex.id;
    opt.textContent = ex.title;
    els.exampleSelect.appendChild(opt);
  });

  const first = state.examples[0];
  if (first) {
    loadExampleById(first.id, false);
  }
}

function loadExampleById(id, notify = true) {
  const found = state.examples.find((e) => e.id === id) || state.examples[0];
  if (!found) return;

  state.currentExampleId = found.id;
  els.exampleSelect.value = found.id;
  els.exampleDesc.textContent = found.description || '零基础秒懂的中文 AI 梗编程语言 · 写代码像喂大肥鱼吃大白饭';
  els.codeEditor.value = found.code;

  updateEditorMetrics();
  refreshCompiledOutputs();
  if (notify) {
    showToast(`已切换示例：${found.title} 🍱`);
  }
}

function initTheme() {
  const saved = localStorage.getItem('hakimi-playground-theme');
  const initial = saved === 'alchemy' ? 'alchemy' : 'cream';
  applyTheme(initial, false);
}

function applyTheme(theme, notify = true) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('hakimi-playground-theme', theme);
  if (theme === 'alchemy') {
    els.themeIcon.textContent = '☀️';
    els.themeToggle.title = '切换到浅色奶油白米饭模式';
    if (notify) showToast('已切换：深夜炼丹暗色模式 🌙🔥');
  } else {
    els.themeIcon.textContent = '🌙';
    els.themeToggle.title = '切换到深夜炼丹暗色模式';
    if (notify) showToast('已切换：奶油白米饭浅色模式 ☀️🍚');
  }
}

// ============================================================================
// 9. 事件绑定与初始化启动
// ============================================================================

function bindEvents() {
  // 快捷键提示区分 Mac / Win
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  els.runShortcutHint.textContent = isMac ? '⌘↵' : 'Ctrl+↵';

  // 顶部栏
  els.exampleSelect.addEventListener('change', (e) => loadExampleById(e.target.value, true));
  els.strictCatToggle.addEventListener('change', () => {
    refreshCompiledOutputs();
    showToast(
      els.strictCatToggle.checked
        ? '🐱 严格猫德模式已开启：漏写“喵”将被猫德学院点名！'
        : '🐟 已恢复宽容模式：漏写一两个“喵”也温柔放行~'
    );
  });
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'alchemy' ? 'cream' : 'alchemy', true);
  });
  els.runBtn.addEventListener('click', executeCode);

  // 快捷词条折叠
  els.chipToggleBtn.addEventListener('click', () => {
    const collapsed = els.chipRows.classList.toggle('collapsed');
    els.chipToggleBtn.textContent = collapsed ? '展开 ▾' : '收起 ▴';
    els.chipToggleBtn.setAttribute('aria-expanded', String(!collapsed));
  });

  // 编辑器事件
  els.codeEditor.addEventListener('input', () => {
    updateEditorMetrics();
    scheduleLiveCompile();
  });
  els.codeEditor.addEventListener('scroll', () => {
    els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  });
  els.codeEditor.addEventListener('keydown', handleEditorKeydown);
  els.codeEditor.addEventListener('click', updateCursorPos);
  els.codeEditor.addEventListener('keyup', updateCursorPos);

  els.resetExampleBtn.addEventListener('click', () => {
    loadExampleById(state.currentExampleId, false);
    showToast('已恢复当前示例初始代码 ↺');
  });
  els.clearEditorBtn.addEventListener('click', () => {
    els.codeEditor.value = '';
    els.codeEditor.focus();
    updateEditorMetrics();
    refreshCompiledOutputs();
    showToast('编辑器已清空 🧹');
  });

  // 右侧标签切换
  els.tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // 终端清空
  els.clearTerminalBtn.addEventListener('click', () => {
    els.terminalStream.innerHTML = `
      <div class="empty-state">
        <div class="empty-mascot">🐱🍚🐟</div>
        <p class="empty-title">终端已洗净擦亮，随时继续干饭喵！</p>
        <p class="empty-desc">按「▶ 运行」或 <code>${isMac ? 'Cmd' : 'Ctrl'} + Enter</code> 重新执行代码。</p>
      </div>
    `;
    setRunStatus('idle', '终端已清空');
    updateTerminalBadge(0, false);
  });

  // 复制 JS / Python
  els.copyJsBtn.addEventListener('click', () => copyText(state.lastJsCode, els.copyJsBtn));
  els.copyPyBtn.addEventListener('click', () => copyText(state.lastPyCode, els.copyPyBtn));

  // 一键哈基米化
  els.samplePyBtn.addEventListener('click', () => {
    els.hakimifyInput.value = HAKIMIFY_SAMPLES.py;
    els.hakimifyLangSelect.value = 'py';
    runHakimify();
  });
  els.sampleJsBtn.addEventListener('click', () => {
    els.hakimifyInput.value = HAKIMIFY_SAMPLES.js;
    els.hakimifyLangSelect.value = 'js';
    runHakimify();
  });
  els.hakimifyConvertBtn.addEventListener('click', runHakimify);
  els.hakimifyCopyBtn.addEventListener('click', () =>
    copyText(state.lastHakimifiedCode, els.hakimifyCopyBtn)
  );
  els.hakimifySendBtn.addEventListener('click', () => {
    if (!state.lastHakimifiedCode) return;
    els.codeEditor.value = state.lastHakimifiedCode;
    updateEditorMetrics();
    refreshCompiledOutputs();
    showToast('已送入左侧编辑器，马上开跑 🚀');
    executeCode();
  });

  // 词表速查 Modal
  els.vocabBtn.addEventListener('click', openVocabModal);
  els.vocabCloseBtn.addEventListener('click', closeVocabModal);
  els.vocabModal.addEventListener('click', (e) => {
    if (e.target === els.vocabModal) closeVocabModal();
  });
  els.vocabSearch.addEventListener('input', renderVocabList);
  els.vocabFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.vocabCategory = btn.dataset.cat;
    els.vocabFilters.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p === btn);
    });
    renderVocabList();
  });

  // 全局快捷键：ESC 关闭词表 Modal，Cmd/Ctrl+Enter 随时运行（在非哈基米化输入框里）
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.vocabModal.classList.contains('hidden')) {
      closeVocabModal();
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      if (document.activeElement === els.hakimifyInput) {
        e.preventDefault();
        runHakimify();
      } else if (document.activeElement !== els.codeEditor) {
        e.preventDefault();
        executeCode();
      }
    }
  });
}

function init() {
  initTheme();
  renderChips();
  bindEvents();
  initExamples();
}

init();
