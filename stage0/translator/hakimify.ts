const HEADER_COMMENT = '# ✨ 由普通 JS/Python 代码一键「哈基米化」生成喵！';

const PH_START = '\uE000';
const PH_END = '\uE001';
const ANY_PH_RE = /\uE000([SC])(\d+)\uE001/g;

export type SourceLang = 'js' | 'py';
export type HakimifyLangOption = SourceLang | 'auto';

export interface HakimifyResult {
  hakimiCode: string;
  detectedLang: SourceLang;
}

interface MaskStore {
  strings: string[];
  comments: string[];
}

function makeStrPh(id: number): string {
  return `${PH_START}S${id}${PH_END}`;
}

function makeCmtPh(id: number): string {
  return `${PH_START}C${id}${PH_END}`;
}

function restorePlaceholders(text: string, store: MaskStore): string {
  // Loop in case a placeholder restoration contains nested placeholders (e.g. template / f-string)
  let current = text;
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    current = current.replace(ANY_PH_RE, (_m, kind: string, idxStr: string) => {
      changed = true;
      const idx = Number(idxStr);
      return kind === 'S' ? (store.strings[idx] ?? '') : (store.comments[idx] ?? '');
    });
    if (!changed) break;
  }
  return current;
}

function escapeDoubleQuotedContent(raw: string): string {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '\\' && i + 1 < raw.length) {
      const next = raw[i + 1];
      if (next === '`') {
        out += '`';
      } else {
        out += ch + next;
      }
      i++;
    } else if (ch === '"') {
      out += '\\"';
    } else if (ch === '\n') {
      out += '\\n';
    } else if (ch === '\r') {
      // skip
    } else {
      out += ch;
    }
  }
  return out;
}

function isSimpleAtom(expr: string): boolean {
  const t = expr.trim();
  return /^[A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*$/.test(t);
}

// ============================================================================
// JS Masking (strings, template literals, comments)
// ============================================================================

function convertJsTemplateLiteral(
  rawBody: string,
  store: MaskStore,
  transformExpr: (expr: string) => string,
): string {
  const parts: string[] = [];
  let lit = '';
  let i = 0;

  while (i < rawBody.length) {
    const ch = rawBody[i];
    if (ch === '\\' && i + 1 < rawBody.length) {
      lit += ch + rawBody[i + 1];
      i += 2;
      continue;
    }
    if (ch === '$' && rawBody[i + 1] === '{') {
      if (lit.length > 0) {
        const id = store.strings.length;
        store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
        parts.push(makeStrPh(id));
        lit = '';
      }
      i += 2;
      let depth = 1;
      let exprBuf = '';
      while (i < rawBody.length && depth > 0) {
        const c = rawBody[i];
        if (c === '"' || c === "'" || c === '`') {
          const quote = c;
          exprBuf += c;
          i++;
          while (i < rawBody.length) {
            const sc = rawBody[i];
            exprBuf += sc;
            i++;
            if (sc === '\\' && i < rawBody.length) {
              exprBuf += rawBody[i];
              i++;
            } else if (sc === quote) {
              break;
            }
          }
          continue;
        }
        if (c === '{') {
          depth++;
          exprBuf += c;
        } else if (c === '}') {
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

  return parts.join(' + ');
}

function maskJS(
  code: string,
  store: MaskStore,
  transformTemplateExpr: (expr: string) => string,
): string {
  let out = '';
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];
    const next = i + 1 < n ? code[i + 1] : '';

    // Line comment // ...
    if (ch === '/' && next === '/') {
      let j = i + 2;
      while (j < n && code[j] !== '\n') j++;
      const id = store.comments.length;
      store.comments.push(code.slice(i, j));
      out += makeCmtPh(id);
      i = j;
      continue;
    }

    // Block comment /* ... */
    if (ch === '/' && next === '*') {
      let j = i + 2;
      while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
      const end = j < n ? j + 2 : n;
      const rawContent = code.slice(i + 2, j);
      const commentLines = rawContent.split('\n');
      if (commentLines.length === 1) {
        const id = store.comments.length;
        store.comments.push(`# ${commentLines[0].trim()}`);
        out += makeCmtPh(id);
      } else {
        const converted = commentLines
          .map((l) => {
            const cleaned = l.replace(/^\s*\*?\s?/, '').trimEnd();
            const id = store.comments.length;
            store.comments.push(cleaned ? `# ${cleaned}` : '#');
            return makeCmtPh(id);
          })
          .join('\n');
        out += converted;
      }
      i = end;
      continue;
    }

    // Single or double quoted string
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (code[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j++;
          break;
        }
        if (code[j] === '\n') {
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

    // Template literal `...`
    if (ch === '`') {
      let j = i + 1;
      let braceDepth = 0;
      while (j < n) {
        if (code[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (code[j] === '$' && code[j + 1] === '{') {
          braceDepth++;
          j += 2;
          continue;
        }
        if (braceDepth > 0) {
          if (code[j] === '{') braceDepth++;
          else if (code[j] === '}') braceDepth--;
          j++;
          continue;
        }
        if (code[j] === '`') {
          j++;
          break;
        }
        j++;
      }
      const rawBody = code.slice(i + 1, code[j - 1] === '`' ? j - 1 : j);
      if (rawBody.includes('${')) {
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

// ============================================================================
// Python Masking (strings, triple-quoted strings, f-strings, # comments)
// ============================================================================

function convertPythonFString(
  rawBody: string,
  store: MaskStore,
  transformExpr: (expr: string) => string,
): string {
  const parts: string[] = [];
  let lit = '';
  let i = 0;

  while (i < rawBody.length) {
    const ch = rawBody[i];
    if (ch === '\\' && i + 1 < rawBody.length) {
      lit += ch + rawBody[i + 1];
      i += 2;
      continue;
    }
    if (ch === '{' && rawBody[i + 1] === '{') {
      lit += '{';
      i += 2;
      continue;
    }
    if (ch === '}' && rawBody[i + 1] === '}') {
      lit += '}';
      i += 2;
      continue;
    }
    if (ch === '{') {
      if (lit.length > 0) {
        const id = store.strings.length;
        store.strings.push(`"${escapeDoubleQuotedContent(lit)}"`);
        parts.push(makeStrPh(id));
        lit = '';
      }
      i++;
      let depth = 1;
      let exprBuf = '';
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
            if (sc === '\\' && i < rawBody.length) {
              exprBuf += rawBody[i];
              i++;
            } else if (sc === q) {
              break;
            }
          }
          continue;
        }
        if (c === '{') {
          depth++;
          exprBuf += c;
        } else if (c === '}') {
          depth--;
          if (depth > 0) exprBuf += c;
        } else {
          exprBuf += c;
        }
        i++;
      }
      // Strip simple format specifier (e.g. x:.2f -> x) at top level
      let cleanExpr = exprBuf;
      let pDepth = 0;
      for (let k = 0; k < exprBuf.length; k++) {
        const ck = exprBuf[k];
        if (ck === '(' || ck === '[' || ck === '{') pDepth++;
        else if (ck === ')' || ck === ']' || ck === '}') pDepth--;
        else if (ck === ':' && pDepth === 0) {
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

  return parts.join(' + ');
}

function maskPython(
  code: string,
  store: MaskStore,
  transformFExpr: (expr: string) => string,
): string {
  let out = '';
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];

    // Python line comment # ...
    if (ch === '#') {
      let j = i + 1;
      while (j < n && code[j] !== '\n') j++;
      const id = store.comments.length;
      store.comments.push(code.slice(i, j));
      out += makeCmtPh(id);
      i = j;
      continue;
    }

    // Optional Python string prefix: f, r, b, u, fr, rf, br, rb (case-insensitive)
    let prefix = '';
    let quoteStart = i;
    if (
      /[fFrRbBuU]/.test(ch) &&
      (i === 0 || !/[A-Za-z0-9_\u4e00-\u9fff]/.test(code[i - 1]))
    ) {
      const two = code.slice(i, i + 2).toLowerCase();
      if (
        (two === 'fr' || two === 'rf' || two === 'br' || two === 'rb') &&
        (code[i + 2] === '"' || code[i + 2] === "'")
      ) {
        prefix = two;
        quoteStart = i + 2;
      } else if (code[i + 1] === '"' || code[i + 1] === "'") {
        prefix = ch.toLowerCase();
        quoteStart = i + 1;
      }
    }

    if (code[quoteStart] === '"' || code[quoteStart] === "'") {
      const quote = code[quoteStart];
      const isTriple =
        code[quoteStart + 1] === quote && code[quoteStart + 2] === quote;
      const isFString = prefix.includes('f');

      if (isTriple) {
        let j = quoteStart + 3;
        while (j < n) {
          if (code[j] === '\\' && j + 1 < n) {
            j += 2;
            continue;
          }
          if (code[j] === quote && code[j + 1] === quote && code[j + 2] === quote) {
            j += 3;
            break;
          }
          j++;
        }
        const bodyEnd =
          j >= quoteStart + 6 &&
          code[j - 1] === quote &&
          code[j - 2] === quote &&
          code[j - 3] === quote
            ? j - 3
            : j;
        const rawBody = code.slice(quoteStart + 3, bodyEnd);
        if (isFString && rawBody.includes('{')) {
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
          if (code[j] === '\\' && j + 1 < n) {
            j += 2;
            continue;
          }
          if (code[j] === quote) {
            j++;
            break;
          }
          if (code[j] === '\n') {
            break;
          }
          j++;
        }
        const closed = j > quoteStart + 1 && code[j - 1] === quote;
        const rawBody = code.slice(quoteStart + 1, closed ? j - 1 : j);
        if (isFString && rawBody.includes('{')) {
          out += convertPythonFString(rawBody, store, transformFExpr);
        } else if (prefix) {
          // Strip Python-only prefix (r/b/u/f) to produce valid Hakimi string
          const id = store.strings.length;
          const content = prefix.includes('r')
            ? escapeDoubleQuotedContent(rawBody.replace(/\\/g, '\\\\'))
            : escapeDoubleQuotedContent(rawBody);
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

// ============================================================================
// Auto Language Detection
// ============================================================================

function stripStringsAndCommentsForDetection(code: string): string {
  let out = '';
  let i = 0;
  const n = code.length;
  while (i < n) {
    const ch = code[i];
    const next = i + 1 < n ? code[i + 1] : '';
    if (ch === '/' && next === '/') {
      while (i < n && code[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
      out += ' ';
      continue;
    }
    if (ch === '#') {
      while (i < n && code[i] !== '\n') i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch;
      if ((q === '"' || q === "'") && code[i + 1] === q && code[i + 2] === q) {
        i += 3;
        while (i < n && !(code[i] === q && code[i + 1] === q && code[i + 2] === q)) {
          if (code[i] === '\\') i++;
          i++;
        }
        i += 3;
      } else {
        i++;
        while (i < n && code[i] !== q && code[i] !== '\n') {
          if (code[i] === '\\') i++;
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

function countMatches(text: string, re: RegExp, cap = 5): number {
  const matches = text.match(re);
  return matches ? Math.min(matches.length, cap) : 0;
}

function detectLanguage(code: string): SourceLang {
  const normalized = code.replace(/\r\n?/g, '\n');
  const stripped = stripStringsAndCommentsForDetection(normalized);

  let pyScore = 0;
  let jsScore = 0;

  // Strong Python signals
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
    5,
  ) * 4;
  pyScore += countMatches(stripped, /(?<!\.)\bprint\s*\(/g, 4) * 3;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:True|False|None)\b/g, 4) * 3;
  pyScore += countMatches(stripped, /^\s*raise\b/gm, 3) * 3;
  pyScore += countMatches(stripped, /^\s*pass\b/gm, 3) * 3;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:input|len|range)\s*\(/g, 4) * 2;
  pyScore += countMatches(stripped, /(?<!\.)\b(?:and|or|not)\b/g, 4) * 2;
  pyScore += countMatches(normalized, /^\s*#/gm, 3) * 1;

  // Strong JavaScript signals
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

  return pyScore > jsScore ? 'py' : 'js';
}

// ============================================================================
// JS -> Hakimi Translator
// ============================================================================

function splitTrailingComment(line: string): { codePart: string; commentPart: string } {
  // Match optional horizontal whitespace followed by one or more comment placeholders at EOL
  const m = line.match(/([ \t]*(?:\uE000C\d+\uE001[ \t]*)+)$/);
  if (m && m.index !== undefined) {
    return {
      codePart: line.slice(0, m.index),
      commentPart: m[1],
    };
  }
  return { codePart: line, commentPart: '' };
}

function transformJsForLoops(code: string): string {
  const forRe = /\bfor\s*\(/g;
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = forRe.exec(code)) !== null) {
    const startIdx = match.index;
    const openParenIdx = forRe.lastIndex - 1;

    // Find matching closing parenthesis
    let depth = 1;
    let i = openParenIdx + 1;
    while (i < code.length && depth > 0) {
      if (code[i] === '(') depth++;
      else if (code[i] === ')') depth--;
      i++;
    }

    if (depth !== 0) {
      continue;
    }

    const inner = code.slice(openParenIdx + 1, i - 1).trim();

    // Case 1: for (let/const/var x of iterable)
    const ofMatch = inner.match(
      /^(?:(?:let|const|var)\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s+of\s+([\s\S]+)$/,
    );
    if (ofMatch) {
      result += code.slice(lastIndex, startIdx);
      result += `曼波 ${ofMatch[1]} 在 ${ofMatch[2].trim()}`;
      lastIndex = i;
      forRe.lastIndex = i;
      continue;
    }

    // Case 2: Simple counting loop for (let i = 0; i < n; i++)
    const countMatch = inner.match(
      /^(?:(?:let|const|var)\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*=\s*([^;]+);\s*([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*<\s*([^;]+);\s*(.+)$/,
    );
    if (countMatch && countMatch[1] === countMatch[3]) {
      const v = countMatch[1];
      const startExpr = countMatch[2].trim();
      const endExpr = countMatch[4].trim();
      const step = countMatch[5].trim();
      const isStepOne =
        step === `${v}++` ||
        step === `++${v}` ||
        new RegExp(`^${v}\\s*\\+=\\s*1$`).test(step) ||
        new RegExp(`^${v}\\s*=\\s*${v}\\s*\\+\\s*1$`).test(step);
      if (isStepOne) {
        result += code.slice(lastIndex, startIdx);
        result += `曼波 ${v} 在 范围(${startExpr}, ${endExpr})`;
        lastIndex = i;
        forRe.lastIndex = i;
        continue;
      }
    }
  }

  result += code.slice(lastIndex);
  return result;
}

function transformJsImports(line: string): string {
  // import { a, b } from "mod"
  const named = line.match(
    /^(\s*)import\s*\{([^}]+)\}\s*from\s*(\uE000S\d+\uE001)\s*;?\s*$/,
  );
  if (named) {
    return `${named[1]}白嫖 ${named[3]} 的 ${named[2].trim()} 喵`;
  }
  // import foo from "mod"
  const defImp = line.match(
    /^(\s*)import\s+([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s+from\s+(\uE000S\d+\uE001)\s*;?\s*$/,
  );
  if (defImp) {
    return `${defImp[1]}南北绿豆 ${defImp[3]} 叫 ${defImp[2]} 喵`;
  }
  return line;
}

function replaceJsTokens(code: string): string {
  let s = code;

  // 1. For-of / simple counting for loops first
  s = transformJsForLoops(s);

  // 2. Multi-word & compound patterns before single-word keywords
  s = s.replace(/\bconsole\.log\s*\(/g, '大白饭(');
  s = s.replace(/(?<!\.)\bprompt\s*\(/g, '豆包(');
  s = s.replace(/(?<!\.)\bthrow\s+new\s+Error\s*\(/g, '哈气(');
  s = s.replace(/(?<!\.)\basync\s+function\b/g, '反重力 大肥鱼');
  s = s.replace(/(?<!\.)\belse\s+if\b/g, '阿西噶 如果');
  s = s.replace(/(?<!\.)\bexport\s+default\b/g, '开源菩萨');

  // 3. Operators (order matters: !== before ===/==, increment/decrement)
  s = s.replace(/!==/g, '!=');
  s = s.replace(/[ \t]*(?<![!=<>])===?(?!=)[ \t]*/g, ' 极其 ');
  s = s.replace(/[ \t]*&&[ \t]*/g, ' 并且 ');
  s = s.replace(/[ \t]*\|\|[ \t]*/g, ' 或者 ');
  s = s.replace(/\b([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)\s*\+\+/g, '$1 += 1');
  s = s.replace(/\b([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)\s*--/g, '$1 -= 1');
  s = s.replace(/\+\+\s*([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)/g, '$1 += 1');
  s = s.replace(/--\s*([A-Za-z_$\u4e00-\u9fff][\w$.\u4e00-\u9fff]*)/g, '$1 -= 1');

  // 4. Single-word JS keywords (protect member accesses via (?<!\.))
  s = s.replace(/(?<!\.)\bfunction\b/g, '大肥鱼');
  s = s.replace(/(?<!\.)\b(?:let|const|var)\b/g, '哈基米');
  s = s.replace(/(?<!\.)\bwhile\b/g, '曼波');
  s = s.replace(/(?<!\.)\breturn\b/g, '我去吃饭了');
  s = s.replace(/(?<!\.)\belse\b/g, '阿西噶');
  s = s.replace(/(?<!\.)\bif\b/g, '如果');
  s = s.replace(/(?<!\.)\btrue\b/g, '满血');
  s = s.replace(/(?<!\.)\bfalse\b/g, '幻觉');
  s = s.replace(/(?<!\.)\b(?:null|undefined)\b/g, '空碗');
  s = s.replace(/(?<!\.)\bcontinue\b/g, '摸鱼');
  s = s.replace(/(?<!\.)\bbreak\b/g, '吃饱了');
  s = s.replace(/(?<!\.)\bclass\b/g, '哦鲸鲸');
  s = s.replace(/(?<!\.)\bextends\b/g, '继承');
  s = s.replace(/(?<!\.)\bconstructor\s*\(/g, '大肥鱼 初始化(');
  s = s.replace(/(?<!\.)\bthis\./g, '本鲸.');
  s = s.replace(/(?<!\.)\bthis\b/g, '本鲸');
  s = s.replace(/(?<!\.)\bnew\b/g, '新建');
  s = s.replace(/(?<!\.)\btry\b/g, '嗯用户');
  s = s.replace(/(?<!\.)\bcatch\b/g, '北美大豆包');
  s = s.replace(/(?<!\.)\bfinally\b/g, '已深度思考');
  s = s.replace(/(?<!\.)\bthrow\b/g, '哈气');
  s = s.replace(/(?<!\.)\bawait\b/g, '压库乃鲁');
  s = s.replace(/(?<!\.)\basync\b/g, '反重力');
  s = s.replace(/(?<!\.)\bexport\b/g, '开源菩萨');

  return s;
}

type JsBraceKind = 'block' | 'class' | 'object';

const JS_METHOD_SKIP_NAMES = new Set([
  'if',
  'else',
  'for',
  'while',
  'switch',
  'catch',
  'try',
  'finally',
  'return',
  'function',
  'constructor',
  '如果',
  '阿西噶',
  '曼波',
  '北美大豆包',
  '嗯用户',
  '已深度思考',
  '大肥鱼',
  '我去吃饭了',
]);

function classifyOpeningBrace(prefixBeforeBrace: string): JsBraceKind {
  const trimmed = prefixBeforeBrace.trimEnd();
  if (/(?:^|\s)哦鲸鲸\s+/.test(trimmed)) {
    return 'class';
  }
  if (trimmed.endsWith('=>')) {
    return 'block';
  }
  if (
    /[=([,:?+]$/.test(trimmed) ||
    /(?:^|\s)(?:我去吃饭了|哈气)$/.test(trimmed)
  ) {
    return 'object';
  }
  return 'block';
}

function replaceSemicolonsOutsideParens(line: string, startParenDepth: number): string {
  let out = '';
  let pDepth = startParenDepth;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '(') pDepth++;
    else if (ch === ')') pDepth = Math.max(0, pDepth - 1);

    if (ch === ';' && pDepth === 0) {
      out = out.replace(/[ \t]+$/, '');
      out += ' 喵';
    } else {
      out += ch;
    }
  }
  return out;
}

function shouldAppendMiaoJS(
  codePart: string,
  parenDepthAfter: number,
  bracketDepthAfter: number,
  topBraceBefore: JsBraceKind | undefined,
  topBraceAfter: JsBraceKind | undefined,
): boolean {
  const trimmed = codePart.trim();
  if (!trimmed) return false;
  if (parenDepthAfter > 0 || bracketDepthAfter > 0) return false;
  if (topBraceBefore === 'object' && topBraceAfter === 'object') return false;
  if (topBraceBefore === 'class' && topBraceAfter === 'class') return false;

  if (trimmed.endsWith('喵')) return false;
  if (/[{,([\]:]$/.test(trimmed)) return false;
  if (trimmed.endsWith('=>')) return false;
  if (/(?:\+|-|\*|\/|%|=|\?|\.|并且|或者|极其)$/.test(trimmed)) return false;

  // Closing brace '}' ends a block unless it closes an object literal
  if (trimmed.endsWith('}')) {
    if (topBraceBefore === 'object' && topBraceAfter !== 'object') {
      return true;
    }
    const opensAndClosesObject =
      /^(?:开源菩萨\s+)?(?:哈基米\s+|我去吃饭了\s+)/.test(trimmed) &&
      trimmed.includes('{') &&
      topBraceBefore === topBraceAfter;
    if (!opensAndClosesObject) {
      return false;
    }
  }

  return true;
}

export function hakimifyJS(jsCode: string): string {
  const normalized = jsCode.replace(/\r\n?/g, '\n');
  if (!normalized.trim()) {
    return HEADER_COMMENT;
  }

  const store: MaskStore = { strings: [], comments: [] };
  const masked = maskJS(normalized, store, (expr) => replaceJsTokens(expr));

  // First do whole-code token/for-loop replacement (safe because strings/comments are masked)
  const transformedWhole = replaceJsTokens(masked);

  const lines = transformedWhole.split('\n');
  const outLines: string[] = [];

  const braceStack: JsBraceKind[] = [];
  let parenDepth = 0;
  let bracketDepth = 0;

  for (const rawLine of lines) {
    const { codePart: rawCodePart, commentPart } = splitTrailingComment(rawLine);
    let codePart = transformJsImports(rawCodePart);

    const topBraceBefore = braceStack[braceStack.length - 1];

    // Inside a JS class body, turn `methodName(...) {` into `大肥鱼 methodName(...) {`
    if (topBraceBefore === 'class' && parenDepth === 0 && bracketDepth === 0) {
      const methodMatch = codePart.match(
        /^(\s*)(?:static\s+)?(反重力\s+)?([A-Za-z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\s*\(/,
      );
      if (methodMatch && !JS_METHOD_SKIP_NAMES.has(methodMatch[3])) {
        const indent = methodMatch[1];
        const asyncPrefix = methodMatch[2] ?? '';
        const methodName = methodMatch[3];
        const rest = codePart.slice(methodMatch[0].length);
        codePart = `${indent}${asyncPrefix}大肥鱼 ${methodName}(${rest}`;
      }
    }

    // Replace statement-terminating semicolons with ` 喵`
    const hadSemicolon = codePart.includes(';');
    if (hadSemicolon) {
      codePart = replaceSemicolonsOutsideParens(codePart, parenDepth);
    }

    // Update delimiter depths and brace stack across codePart
    for (let i = 0; i < codePart.length; i++) {
      const ch = codePart[i];
      if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === '[') bracketDepth++;
      else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
      else if (ch === '{') {
        const kind = classifyOpeningBrace(codePart.slice(0, i));
        braceStack.push(kind);
      } else if (ch === '}') {
        braceStack.pop();
      }
    }

    const topBraceAfter = braceStack[braceStack.length - 1];

    // Append ` 喵` on regular statements that omitted ';'
    if (
      shouldAppendMiaoJS(
        codePart,
        parenDepth,
        bracketDepth,
        topBraceBefore,
        topBraceAfter,
      )
    ) {
      codePart = `${codePart.trimEnd()} 喵`;
    }

    // Restore strings/comments for this line; strip quotes around module name in import if needed
    let finalLine = restorePlaceholders(codePart + commentPart, store);
    // Clean up quoted module names on 南北绿豆 / 白嫖 lines
    finalLine = finalLine.replace(
      /^(\s*)(南北绿豆|白嫖)\s+["']([^"']+)["']/,
      '$1$2 $3',
    );
    outLines.push(finalLine);
  }

  return `${HEADER_COMMENT}\n${outLines.join('\n')}`;
}

// ============================================================================
// Python -> Hakimi Translator
// ============================================================================

interface PyBlock {
  indent: number;
  kind: 'class' | 'def' | 'if' | 'elif' | 'else' | 'loop' | 'try' | 'except' | 'finally' | 'other';
  declaredVars: Set<string>;
}

function expandLeadingIndent(line: string): { indent: number; indentStr: string; content: string } {
  let i = 0;
  let indent = 0;
  while (i < line.length && (line[i] === ' ' || line[i] === '\t')) {
    if (line[i] === '\t') {
      indent += 4 - (indent % 4);
    } else {
      indent += 1;
    }
    i++;
  }
  return {
    indent,
    indentStr: ' '.repeat(indent),
    content: line.slice(i),
  };
}

function findTopLevelColon(text: string): number {
  let p = 0;
  let b = 0;
  let c = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') p++;
    else if (ch === ')') p = Math.max(0, p - 1);
    else if (ch === '[') b++;
    else if (ch === ']') b = Math.max(0, b - 1);
    else if (ch === '{') c++;
    else if (ch === '}') c = Math.max(0, c - 1);
    else if (ch === ':' && p === 0 && b === 0 && c === 0) {
      return i;
    }
  }
  return -1;
}

function countDelimiterDelta(text: string): number {
  let delta = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(' || ch === '[' || ch === '{') delta++;
    else if (ch === ')' || ch === ']' || ch === '}') delta--;
  }
  return delta;
}

function isWrappedInSingleParens(expr: string): boolean {
  const t = expr.trim();
  if (!t.startsWith('(') || !t.endsWith(')')) return false;
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '(') depth++;
    else if (t[i] === ')') {
      depth--;
      if (depth === 0 && i < t.length - 1) return false;
    }
  }
  return depth === 0;
}

function extractParamNames(rawParams: string): string[] {
  const names: string[] = [];
  // Split at top-level commas
  let depth = 0;
  let start = 0;
  const parts: string[] = [];
  for (let i = 0; i < rawParams.length; i++) {
    const ch = rawParams[i];
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      parts.push(rawParams.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(rawParams.slice(start));

  for (const part of parts) {
    const cleaned = part.trim().replace(/^\*+/, '');
    const m = cleaned.match(/^([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)/);
    if (m) names.push(m[1]);
  }
  return names;
}

function stripParamTypeAnnotations(rawParams: string): string {
  // Remove simple `: Type` annotations from parameters while keeping `= default`
  let depth = 0;
  let start = 0;
  const parts: string[] = [];
  for (let i = 0; i < rawParams.length; i++) {
    const ch = rawParams[i];
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      parts.push(rawParams.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(rawParams.slice(start));

  return parts
    .map((p) => {
      const trimmed = p.trim();
      if (!trimmed) return '';
      const eqIdx = trimmed.indexOf('=');
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx !== -1 && (eqIdx === -1 || colonIdx < eqIdx)) {
        const namePart = trimmed.slice(0, colonIdx).trim();
        const defaultPart = eqIdx !== -1 ? ` ${trimmed.slice(eqIdx).trim()}` : '';
        return namePart + defaultPart;
      }
      return trimmed;
    })
    .filter((p) => p.length > 0)
    .join(', ');
}

function transformPyExpr(expr: string, definedClasses: Set<string>): string {
  let s = expr;

  // Builtin function calls
  s = s.replace(/(?<!\.)\bprint\s*\(/g, '大白饭(');
  s = s.replace(/(?<!\.)\binput\s*\(/g, '豆包(');
  s = s.replace(/(?<!\.)\blen\s*\(/g, '胖宝宝(');
  s = s.replace(/(?<!\.)\brange\s*\(/g, '范围(');

  // self. -> 本鲸. and standalone self -> 本鲸
  s = s.replace(/(?<!\.)\bself\./g, '本鲸.');
  s = s.replace(/(?<!\.)\bself\b/g, '本鲸');

  // Python floor division `a // b` -> `Math.floor(a / b)` (prevents // being parsed as comment)
  s = s.replace(
    /([A-Za-z0-9_)\]\u4e00-\u9fff]+)[ \t]*\/\/[ \t]*([A-Za-z0-9_([\u4e00-\u9fff]+)/g,
    'Math.floor($1 / $2)',
  );

  // `is not` / `is` identity operators
  s = s.replace(/[ \t]*\bis\s+not\b[ \t]*/g, ' != ');
  s = s.replace(/[ \t]*\bis\b[ \t]*/g, ' 极其 ');

  // Equality & boolean operators
  s = s.replace(/[ \t]*(?<![!=<>])==(?!=)[ \t]*/g, ' 极其 ');
  s = s.replace(/[ \t]*(?<!\.)\band\b[ \t]*/g, ' 并且 ');
  s = s.replace(/[ \t]*(?<!\.)\bor\b[ \t]*/g, ' 或者 ');
  s = s.replace(/(?<!\.)\bnot\s*\(/g, '反重力 (');
  s = s.replace(/(?<!\.)\bnot\b/g, '反重力');

  // Async await
  s = s.replace(/(?<!\.)\bawait\b/g, '压库乃鲁');

  // Literals
  s = s.replace(/(?<!\.)\bTrue\b/g, '满血');
  s = s.replace(/(?<!\.)\bFalse\b/g, '幻觉');
  s = s.replace(/(?<!\.)\bNone\b/g, '空碗');

  // Add `新建 ` when instantiating classes defined in this Python file
  if (definedClasses.size > 0) {
    for (const clsName of definedClasses) {
      const re = new RegExp(`(?<![.\\w\\u4e00-\\u9fff])(?<!新建\\s)(?<!哦鲸鲸\\s)(?<!继承\\s)(?<!大肥鱼\\s)${clsName}\\s*\\(`, 'g');
      s = s.replace(re, `新建 ${clsName}(`);
    }
  }

  return s;
}

function isVarDeclaredInScopes(
  name: string,
  rootVars: Set<string>,
  blockStack: PyBlock[],
): boolean {
  if (rootVars.has(name)) return true;
  for (let i = blockStack.length - 1; i >= 0; i--) {
    if (blockStack[i].declaredVars.has(name)) return true;
  }
  return false;
}

function declareVarInCurrentScope(
  name: string,
  rootVars: Set<string>,
  blockStack: PyBlock[],
): void {
  if (blockStack.length > 0) {
    blockStack[blockStack.length - 1].declaredVars.add(name);
  } else {
    rootVars.add(name);
  }
}

function transformPySimpleStmt(
  stmt: string,
  definedClasses: Set<string>,
  rootVars: Set<string>,
  blockStack: PyBlock[],
  isContinuation: boolean,
  endsIncomplete: boolean,
): string {
  const trimmed = stmt.trim();
  if (!trimmed) return '';

  // from foo import bar, baz
  const fromImp = trimmed.match(
    /^from\s+([A-Za-z0-9_.\u4e00-\u9fff]+)\s+import\s+(.+)$/,
  );
  if (fromImp) {
    const members = fromImp[2].trim();
    for (const m of members.split(',')) {
      const alias = m.trim().split(/\s+as\s+/);
      const localName = (alias[1] ?? alias[0]).trim();
      if (/^[A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*$/.test(localName)) {
        declareVarInCurrentScope(localName, rootVars, blockStack);
      }
    }
    return `白嫖 ${fromImp[1]} 的 ${members} 喵`;
  }

  // import foo [as bar]
  const imp = trimmed.match(
    /^import\s+([A-Za-z0-9_.\u4e00-\u9fff]+)(?:\s+as\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*))?$/,
  );
  if (imp) {
    const mod = imp[1];
    const alias = imp[2];
    declareVarInCurrentScope(alias ?? mod.split('.')[0], rootVars, blockStack);
    return alias ? `南北绿豆 ${mod} 叫 ${alias} 喵` : `南北绿豆 ${mod} 喵`;
  }

  // return [expr]
  const ret = trimmed.match(/^return(?:\s+([\s\S]+))?$/);
  if (ret) {
    const suffix = endsIncomplete ? '' : ' 喵';
    if (ret[1]) {
      return `我去吃饭了 ${transformPyExpr(ret[1], definedClasses)}${suffix}`;
    }
    return `我去吃饭了${suffix}`;
  }

  // continue / pass
  if (trimmed === 'continue' || trimmed === 'pass') {
    return '摸鱼 喵';
  }

  // break
  if (trimmed === 'break') {
    return '吃饱了 喵';
  }

  // raise Exception(...) / raise expr
  const raiseExc = trimmed.match(
    /^raise\s+(?:Exception|ValueError|TypeError|RuntimeError|KeyError|IndexError|Error)\s*\(([\s\S]*)\)$/,
  );
  if (raiseExc) {
    return `哈气(${transformPyExpr(raiseExc[1], definedClasses)})${endsIncomplete ? '' : ' 喵'}`;
  }
  const raiseAny = trimmed.match(/^raise(?:\s+([\s\S]+))?$/);
  if (raiseAny) {
    const suffix = endsIncomplete ? '' : ' 喵';
    if (raiseAny[1]) {
      return `哈气 ${transformPyExpr(raiseAny[1], definedClasses)}${suffix}`;
    }
    return `哈气("异常")${suffix}`;
  }

  // Python decorator lines (convert to comment so Hakimi parser stays happy)
  if (!isContinuation && trimmed.startsWith('@')) {
    return `# ${trimmed}`;
  }

  // Simple variable assignment (first occurrence gets `哈基米 `)
  if (!isContinuation) {
    const assignMatch = trimmed.match(
      /^([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)(?:\s*:\s*[^=+\-*/]+)?\s*=(?!=)\s*([\s\S]*)$/,
    );
    if (assignMatch) {
      const varName = assignMatch[1];
      const rhs = transformPyExpr(assignMatch[2], definedClasses);
      const alreadyDeclared = isVarDeclaredInScopes(varName, rootVars, blockStack);
      const suffix = endsIncomplete ? '' : ' 喵';
      if (!alreadyDeclared) {
        declareVarInCurrentScope(varName, rootVars, blockStack);
        return `哈基米 ${varName} = ${rhs}${suffix}`;
      }
      return `${varName} = ${rhs}${suffix}`;
    }
  }

  // Regular expression / compound assignment / continuation line
  const transformed = transformPyExpr(trimmed, definedClasses);
  if (isContinuation && endsIncomplete) {
    return transformed;
  }
  if (endsIncomplete) {
    return transformed;
  }
  // Don't append 喵 to standalone closing delimiter of multi-line literal? Wait: `]` ending `nums = [\n 1\n]` SHOULD get ` 喵`!
  return `${transformed} 喵`;
}

export function hakimifyPython(pyCode: string): string {
  const normalized = pyCode.replace(/\r\n?/g, '\n');
  if (!normalized.trim()) {
    return HEADER_COMMENT;
  }

  // Pre-scan defined class names so `Pet(...)` becomes `新建 Pet(...)`
  const definedClasses = new Set<string>();
  const classScanRe = /^\s*class\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\b/gm;
  let cm: RegExpExecArray | null;
  while ((cm = classScanRe.exec(normalized)) !== null) {
    definedClasses.add(cm[1]);
  }

  const store: MaskStore = { strings: [], comments: [] };
  const masked = maskPython(normalized, store, (expr) =>
    transformPyExpr(expr, definedClasses),
  );

  const lines = masked.split('\n');
  const outLines: string[] = [];
  const blockStack: PyBlock[] = [];
  const rootVars = new Set<string>();

  // Buffer blank / comment-only lines so closing '}' appears BEFORE outdented comments
  interface PendingTrivia {
    indent: number;
    isBlank: boolean;
    text: string;
  }
  let pendingTrivia: PendingTrivia[] = [];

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

    // Blank line or comment-only line
    if (!trimmedCode) {
      const restored = restorePlaceholders(rawLine, store);
      if (openDelimiters > 0) {
        outLines.push(restored);
      } else {
        pendingTrivia.push({
          indent,
          isBlank: commentPart.trim().length === 0,
          text: restored,
        });
      }
      continue;
    }

    // Continuation of multi-line expression inside (), [], {}
    if (openDelimiters > 0) {
      openDelimiters = Math.max(0, openDelimiters + countDelimiterDelta(trimmedCode));
      const endsIncomplete = openDelimiters > 0 || trimmedCode.endsWith('\\');
      const cleaned = trimmedCode.replace(/\\$/, '').trimEnd();
      const stmtOut = transformPySimpleStmt(
        cleaned,
        definedClasses,
        rootVars,
        blockStack,
        true,
        endsIncomplete,
      );
      outLines.push(restorePlaceholders(`${indentStr}${stmtOut}${commentPart}`, store));
      continue;
    }

    // Check if this line is a continuation clause (elif / else / except / finally)
    const isClauseContinuation = /^(?:elif\b|else\s*:|except\b|finally\s*:)/.test(
      trimmedCode,
    );

    // Close blocks whose indent is strictly greater than current indent
    // (or >= current indent if this line is NOT a clause continuation)
    const closeBlocks = () => {
      while (blockStack.length > 0) {
        const top = blockStack[blockStack.length - 1];
        if (top.indent > indent) {
          blockStack.pop();
          outLines.push(`${' '.repeat(top.indent)}}`);
        } else if (!isClauseContinuation && top.indent === indent) {
          blockStack.pop();
          outLines.push(`${' '.repeat(top.indent)}}`);
        } else {
          break;
        }
      }
    };

    // Flush trivia that belongs INSIDE blocks before closing them, keep outdented trivia for after
    const willCloseAny =
      blockStack.length > 0 &&
      (blockStack[blockStack.length - 1].indent > indent ||
        (!isClauseContinuation && blockStack[blockStack.length - 1].indent === indent));

    if (willCloseAny) {
      const topIndent = blockStack[blockStack.length - 1].indent;
      const insideTrivia: PendingTrivia[] = [];
      const outsideTrivia: PendingTrivia[] = [];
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

    // Pop the matching same-indent block silently if this is elif / else / except / finally
    let closedClausePrefix = '';
    if (
      isClauseContinuation &&
      blockStack.length > 0 &&
      blockStack[blockStack.length - 1].indent === indent
    ) {
      blockStack.pop();
      closedClausePrefix = '} ';
    }

    // Check for Python block headers ending with top-level ':'
    const colonIdx = findTopLevelColon(trimmedCode);
    const isBlockKeyword =
      /^(?:async\s+def\b|def\b|class\b|if\b|elif\b|else\b|for\b|while\b|try\b|except\b|finally\b)/.test(
        trimmedCode,
      );

    if (isBlockKeyword && colonIdx !== -1) {
      const header = trimmedCode.slice(0, colonIdx).trim();
      const inlineBody = trimmedCode.slice(colonIdx + 1).trim();

      let hakimiHeader = '';
      let blockKind: PyBlock['kind'] = 'other';
      const initialVars = new Set<string>();

      // 1. class Foo(Bar) / class Foo
      const classMatch = header.match(
        /^class\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)(?:\s*\(([^)]*)\))?$/,
      );
      if (classMatch) {
        const clsName = classMatch[1];
        const baseRaw = classMatch[2]?.trim() ?? '';
        const baseName = baseRaw.split(',')[0]?.trim() ?? '';
        declareVarInCurrentScope(clsName, rootVars, blockStack);
        if (baseName && baseName !== 'object') {
          hakimiHeader = `哦鲸鲸 ${clsName} 继承 ${baseName} {`;
        } else {
          hakimiHeader = `哦鲸鲸 ${clsName} {`;
        }
        blockKind = 'class';
      }

      // 2. [async] def name(params) [-> ret]
      const defMatch =
        !hakimiHeader &&
        header.match(
          /^(async\s+)?def\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\s*\(([\s\S]*)\)(?:\s*->[\s\S]+)?$/,
        );
      if (defMatch) {
        const isAsync = Boolean(defMatch[1]);
        const rawFnName = defMatch[2];
        let rawParams = defMatch[3];
        const inClass =
          blockStack.length > 0 && blockStack[blockStack.length - 1].kind === 'class';

        const fnName = rawFnName === '__init__' ? '初始化' : rawFnName;
        if (inClass || rawFnName === '__init__') {
          rawParams = rawParams.replace(/^\s*self\b(?:\s*:\s*[^,]+)?\s*(?:,\s*)?/, '');
        }
        const cleanedParams = stripParamTypeAnnotations(rawParams);
        for (const p of extractParamNames(cleanedParams)) {
          initialVars.add(p);
        }
        const transformedParams = transformPyExpr(cleanedParams, definedClasses);
        if (!inClass) {
          declareVarInCurrentScope(fnName, rootVars, blockStack);
        }
        const prefix = isAsync ? '反重力 大肥鱼' : '大肥鱼';
        hakimiHeader = `${prefix} ${fnName}(${transformedParams}) {`;
        blockKind = 'def';
      }

      // 3. for x in iterable
      const forMatch =
        !hakimiHeader &&
        header.match(
          /^for\s+([A-Za-z_\u4e00-\u9fff][\w\u4e00-\u9fff]*)\s+in\s+([\s\S]+)$/,
        );
      if (forMatch) {
        const loopVar = forMatch[1];
        const iterable = transformPyExpr(forMatch[2].trim(), definedClasses);
        initialVars.add(loopVar);
        hakimiHeader = `曼波 ${loopVar} 在 ${iterable} {`;
        blockKind = 'loop';
      }

      // 4. while cond
      const whileMatch = !hakimiHeader && header.match(/^while\s+([\s\S]+)$/);
      if (whileMatch) {
        const cond = transformPyExpr(whileMatch[1].trim(), definedClasses);
        const wrapped = isWrappedInSingleParens(cond) ? cond : `(${cond})`;
        hakimiHeader = `曼波 ${wrapped} {`;
        blockKind = 'loop';
      }

      // 5. if cond
      const ifMatch = !hakimiHeader && header.match(/^if\s+([\s\S]+)$/);
      if (ifMatch) {
        const cond = transformPyExpr(ifMatch[1].trim(), definedClasses);
        hakimiHeader = `如果 ${cond} {`;
        blockKind = 'if';
      }

      // 6. elif cond
      const elifMatch = !hakimiHeader && header.match(/^elif\s+([\s\S]+)$/);
      if (elifMatch) {
        const cond = transformPyExpr(elifMatch[1].trim(), definedClasses);
        hakimiHeader = `${closedClausePrefix}阿西噶 如果 ${cond} {`;
        blockKind = 'elif';
      }

      // 7. else
      if (!hakimiHeader && header === 'else') {
        hakimiHeader = `${closedClausePrefix}阿西噶 {`;
        blockKind = 'else';
      }

      // 8. try
      if (!hakimiHeader && header === 'try') {
        hakimiHeader = '嗯用户 {';
        blockKind = 'try';
      }

      // 9. except [Exc as e | e]
      const exceptMatch = !hakimiHeader && header.match(/^except(?:\s+([\s\S]+))?$/);
      if (exceptMatch) {
        let errVar = '错误';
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
        hakimiHeader = `${closedClausePrefix}北美大豆包 (${errVar}) {`;
        blockKind = 'except';
      }

      // 10. finally
      if (!hakimiHeader && header === 'finally') {
        hakimiHeader = `${closedClausePrefix}已深度思考 {`;
        blockKind = 'finally';
      }

      if (hakimiHeader) {
        if (inlineBody) {
          // Single-line Python block, e.g. `if x == 1: return True`
          const tempBlock: PyBlock = { indent, kind: blockKind, declaredVars: initialVars };
          blockStack.push(tempBlock);
          const bodyStmt = transformPySimpleStmt(
            inlineBody,
            definedClasses,
            rootVars,
            blockStack,
            false,
            false,
          );
          blockStack.pop();
          outLines.push(
            restorePlaceholders(
              `${indentStr}${hakimiHeader} ${bodyStmt} }${commentPart}`,
              store,
            ),
          );
        } else {
          blockStack.push({ indent, kind: blockKind, declaredVars: initialVars });
          outLines.push(
            restorePlaceholders(`${indentStr}${hakimiHeader}${commentPart}`, store),
          );
        }
        continue;
      }
    }

    // Normal Python statement
    openDelimiters = Math.max(0, openDelimiters + countDelimiterDelta(trimmedCode));
    const endsIncomplete = openDelimiters > 0 || trimmedCode.endsWith('\\');
    const cleaned = trimmedCode.replace(/\\$/, '').trimEnd();

    const stmtOut = transformPySimpleStmt(
      cleaned,
      definedClasses,
      rootVars,
      blockStack,
      false,
      endsIncomplete,
    );
    outLines.push(restorePlaceholders(`${indentStr}${stmtOut}${commentPart}`, store));
  }

  // Close all remaining open Python blocks at EOF
  if (blockStack.length > 0) {
    // Flush any non-blank comments that belonged inside the innermost block before closing
    const trailingOutside: PendingTrivia[] = [];
    for (const t of pendingTrivia) {
      if (!t.isBlank && t.indent > blockStack[blockStack.length - 1].indent) {
        outLines.push(t.text);
      } else {
        trailingOutside.push(t);
      }
    }
    while (blockStack.length > 0) {
      const top = blockStack.pop()!;
      outLines.push(`${' '.repeat(top.indent)}}`);
    }
    // Keep meaningful trailing comments, trim redundant trailing blank lines
    for (const t of trailingOutside) {
      if (!t.isBlank) outLines.push(t.text);
    }
    pendingTrivia = [];
  } else {
    // Flush trailing comments (skip trailing empty lines)
    while (pendingTrivia.length > 0 && pendingTrivia[pendingTrivia.length - 1].isBlank) {
      pendingTrivia.pop();
    }
    flushTrivia();
  }

  return `${HEADER_COMMENT}\n${outLines.join('\n')}`;
}

// ============================================================================
// Unified Entry Point
// ============================================================================

export function hakimify(
  code: string,
  lang: HakimifyLangOption = 'auto',
): HakimifyResult {
  const detectedLang: SourceLang = lang === 'auto' ? detectLanguage(code) : lang;
  const hakimiCode =
    detectedLang === 'py' ? hakimifyPython(code) : hakimifyJS(code);
  return { hakimiCode, detectedLang };
}
