#include "hakimi.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ---- Arena Implementation ---- */

void hkm_arena_init(HkmArena *a) {
    a->head = NULL;
}

void *hkm_arena_alloc(HkmArena *a, size_t size) {
    size = (size + 7U) & ~7U;
    if (size == 0) size = 8;
    HkmArenaChunk *c = a->head;
    if (!c || c->used + size > c->cap) {
        size_t cap = size > 65536 ? size + 4096 : 65536;
        c = (HkmArenaChunk *)malloc(sizeof(HkmArenaChunk) + cap);
        if (!c) {
            fprintf(stderr, "😾 [圆头耄耋暴走] Stage-0 内存分配失败喵！\n");
            exit(1);
        }
        c->next = a->head;
        c->used = 0;
        c->cap = cap;
        a->head = c;
    }
    void *p = c->data + c->used;
    memset(p, 0, size);
    c->used += size;
    return p;
}

char *hkm_arena_strndup(HkmArena *a, const char *s, size_t len) {
    char *p = (char *)hkm_arena_alloc(a, len + 1);
    if (len > 0) memcpy(p, s, len);
    p[len] = '\0';
    return p;
}

char *hkm_arena_strdup(HkmArena *a, const char *s) {
    return hkm_arena_strndup(a, s ? s : "", s ? strlen(s) : 0);
}

void hkm_arena_free(HkmArena *a) {
    HkmArenaChunk *c = a->head;
    while (c) {
        HkmArenaChunk *n = c->next;
        free(c);
        c = n;
    }
    a->head = NULL;
}

/* ---- UTF-8 Helpers ---- */

static int utf8_decode(const char *s, size_t len, size_t pos, uint32_t *out_cp) {
    if (pos >= len) { *out_cp = 0; return 0; }
    unsigned char b0 = (unsigned char)s[pos];
    if (b0 < 0x80) {
        *out_cp = b0;
        return 1;
    } else if ((b0 & 0xE0) == 0xC0 && pos + 1 < len) {
        *out_cp = ((uint32_t)(b0 & 0x1F) << 6) | ((uint32_t)((unsigned char)s[pos + 1] & 0x3F));
        return 2;
    } else if ((b0 & 0xF0) == 0xE0 && pos + 2 < len) {
        *out_cp = ((uint32_t)(b0 & 0x0F) << 12) |
                  ((uint32_t)((unsigned char)s[pos + 1] & 0x3F) << 6) |
                  ((uint32_t)((unsigned char)s[pos + 2] & 0x3F));
        return 3;
    } else if ((b0 & 0xF8) == 0xF0 && pos + 3 < len) {
        *out_cp = ((uint32_t)(b0 & 0x07) << 18) |
                  ((uint32_t)((unsigned char)s[pos + 1] & 0x3F) << 12) |
                  ((uint32_t)((unsigned char)s[pos + 2] & 0x3F) << 6) |
                  ((uint32_t)((unsigned char)s[pos + 3] & 0x3F));
        return 4;
    }
    *out_cp = b0;
    return 1;
}

static int utf8_encode(uint32_t cp, char out[4]) {
    if (cp < 0x80) {
        out[0] = (char)cp;
        return 1;
    } else if (cp < 0x800) {
        out[0] = (char)(0xC0 | (cp >> 6));
        out[1] = (char)(0x80 | (cp & 0x3F));
        return 2;
    } else if (cp < 0x10000) {
        out[0] = (char)(0xE0 | (cp >> 12));
        out[1] = (char)(0x80 | ((cp >> 6) & 0x3F));
        out[2] = (char)(0x80 | (cp & 0x3F));
        return 3;
    } else {
        out[0] = (char)(0xF0 | (cp >> 18));
        out[1] = (char)(0x80 | ((cp >> 12) & 0x3F));
        out[2] = (char)(0x80 | ((cp >> 6) & 0x3F));
        out[3] = (char)(0x80 | (cp & 0x3F));
        return 4;
    }
}

static bool is_horiz_space(uint32_t cp) {
    return cp == ' ' || cp == '\t' || cp == 0x0B || cp == 0x0C ||
           cp == 0x00A0 || cp == 0x3000 || cp == 0xFEFF;
}

static bool is_cn_punct_or_quote(uint32_t cp) {
    switch (cp) {
        case 0xFF08: case 0xFF09: /* （ ） */
        case 0x3010: case 0x3011: /* 【 】 */
        case 0xFF0C: case 0xFF1A: /* ， ： */
        case 0xFF1B: case 0xFF01: /* ； ！ */
        case 0x201C: case 0x201D: /* “ ” */
        case 0x2018: case 0x2019: /* ‘ ’ */
        case 0x300C: case 0x300D: /* 「 」 */
        case 0x3002: case 0x3001: /* 。 、 */
            return true;
        default:
            return false;
    }
}

static bool is_ident_start(uint32_t cp) {
    if (cp == '_' || cp == '$' || (cp >= 'a' && cp <= 'z') || (cp >= 'A' && cp <= 'Z'))
        return true;
    if (cp >= 0x80 && !is_horiz_space(cp) && !is_cn_punct_or_quote(cp))
        return true;
    return false;
}

static bool is_ident_cont(uint32_t cp) {
    if (is_ident_start(cp) || (cp >= '0' && cp <= '9'))
        return true;
    return false;
}

static void tok_push(HkmTokList *list, HkmTok t) {
    if (list->count >= list->cap) {
        size_t ncap = list->cap ? list->cap * 2 : 512;
        HkmTok *ni = (HkmTok *)realloc(list->items, ncap * sizeof(HkmTok));
        if (!ni) {
            fprintf(stderr, "😾 [圆头耄耋暴走] 词法表扩容失败喵！\n");
            exit(1);
        }
        list->items = ni;
        list->cap = ncap;
    }
    list->items[list->count++] = t;
}

typedef struct {
    const char *word;
    HkmTokKind  kind;
} KwEntry;

static const KwEntry KEYWORDS[] = {
    {"哈基米",     TOK_KW_HAKIMI},
    {"大肥鱼",     TOK_KW_DAFEIYU},
    {"曼波",       TOK_KW_MANBO},
    {"极其",       TOK_KW_JIQI},
    {"喵",         TOK_KW_MIAO},
    {"我去吃饭了", TOK_KW_RETURN},
    {"如果",       TOK_KW_IF},
    {"阿西噶",     TOK_KW_ELSE},
    {"否则",       TOK_KW_ELSE},
    {"在",         TOK_KW_IN},
    {"摸鱼",       TOK_KW_CONTINUE},
    {"吃饱了",     TOK_KW_BREAK},
    {"满血",       TOK_KW_TRUE},
    {"幻觉",       TOK_KW_FALSE},
    {"空碗",       TOK_KW_NULL},
    {"中间迷失",   TOK_KW_NULL},
    {"并且",       TOK_KW_AND},
    {"又极其",     TOK_KW_AND},
    {"或者",       TOK_KW_OR},
    {"干饭",       TOK_KW_GANFAN},
    {"本鲸",       TOK_KW_THIS},
    {"本喵",       TOK_KW_THIS},
    {"新建",       TOK_KW_NEW},
    {"南北绿豆",   TOK_KW_IMPORT},
    {"白嫖",       TOK_KW_FROM},
    {"的",         TOK_KW_OF},
    {"叫",         TOK_KW_AS},
    {"反重力",     TOK_KW_ANTIGRAVITY},
    {"压库乃鲁",   TOK_KW_AWAIT},
    {"哦鲸鲸",     TOK_KW_CLASS},
    {"继承",       TOK_KW_EXTENDS},
    {"嗯用户",     TOK_KW_TRY},
    {"北美大豆包", TOK_KW_CATCH},
    {"已深度思考", TOK_KW_FINALLY},
    {"哈气",       TOK_KW_THROW},
    {"彻底怒了",   TOK_KW_PANIC},
    {"开源菩萨",   TOK_KW_EXPORT},
    {"闭源",       TOK_KW_PRIVATE},
    {"画大饼",     TOK_KW_TODO},
    {"拔网线",     TOK_KW_EXIT},
    {"外包",       TOK_KW_SPAWN},
    {"换个主题",   TOK_KW_RESET},
    {"查成分",     TOK_KW_TYPEOF},
    {"套壳",       TOK_KW_INSTANCEOF},
    {"超类",       TOK_KW_SUPER},
    {NULL,         TOK_EOF}
};

static HkmTokKind lookup_keyword(const char *s, size_t len) {
    for (size_t i = 0; KEYWORDS[i].word != NULL; i++) {
        if (strlen(KEYWORDS[i].word) == len && memcmp(KEYWORDS[i].word, s, len) == 0) {
            return KEYWORDS[i].kind;
        }
    }
    return TOK_IDENT;
}

static int hex_val(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return -1;
}

bool hkm_lex(HkmArena *arena, const char *filename, const char *src, size_t len, HkmTokList *out) {
    memset(out, 0, sizeof(*out));
    size_t pos = 0;
    int line = 1;
    int col = 1;

    while (pos < len) {
        uint32_t cp = 0;
        int nbytes = utf8_decode(src, len, pos, &cp);
        if (nbytes <= 0) break;

        /* Horizontal whitespace */
        if (is_horiz_space(cp)) {
            pos += (size_t)nbytes;
            col++;
            continue;
        }

        /* Newlines */
        if (cp == '\n' || cp == '\r') {
            HkmTok t = {TOK_NEWLINE, "\n", 1, 0, 0.0, line, col};
            tok_push(out, t);
            if (cp == '\r' && pos + 1 < len && src[pos + 1] == '\n') pos += 2;
            else pos += 1;
            line++;
            col = 1;
            continue;
        }

        /* Line comments: # or // */
        if (cp == '#' || (cp == '/' && pos + 1 < len && src[pos + 1] == '/')) {
            while (pos < len && src[pos] != '\n' && src[pos] != '\r') {
                pos++;
            }
            continue;
        }

        /* Block comments */
        if (cp == '/' && pos + 1 < len && src[pos + 1] == '*') {
            int sline = line, scol = col;
            pos += 2; col += 2;
            bool closed = false;
            while (pos < len) {
                if (src[pos] == '*' && pos + 1 < len && src[pos + 1] == '/') {
                    pos += 2; col += 2;
                    closed = true;
                    break;
                }
                if (src[pos] == '\n') {
                    pos++; line++; col = 1;
                } else {
                    uint32_t c2;
                    int nb2 = utf8_decode(src, len, pos, &c2);
                    pos += (size_t)(nb2 > 0 ? nb2 : 1);
                    col++;
                }
            }
            if (!closed) {
                fprintf(stderr, "🐱 [猫德学院 LEX_UNTERMINATED_COMMENT] %s (第 %d 行第 %d 列) 多行注释 /* 没闭合喵！\n",
                        filename, sline, scol);
                out->error_count++;
            }
            continue;
        }

        /* String literals (ASCII & Chinese quotes) */
        uint32_t close_q = 0;
        if (cp == '"') close_q = '"';
        else if (cp == '\'') close_q = '\'';
        else if (cp == 0x201C) close_q = 0x201D; /* “ ” */
        else if (cp == 0x2018) close_q = 0x2019; /* ‘ ’ */
        else if (cp == 0x300C) close_q = 0x300D; /* 「 」 */

        if (close_q != 0) {
            int sline = line, scol = col;
            pos += (size_t)nbytes;
            col++;

            size_t cap = 64, slen = 0;
            char *buf = (char *)malloc(cap);
            bool closed = false;
            while (pos < len) {
                uint32_t sc = 0;
                int snb = utf8_decode(src, len, pos, &sc);
                if (sc == close_q) {
                    pos += (size_t)snb;
                    col++;
                    closed = true;
                    break;
                }
                if (sc == '\n' || sc == '\r') {
                    break;
                }
                if (slen + 8 >= cap) {
                    cap *= 2;
                    buf = (char *)realloc(buf, cap);
                }
                if (sc == '\\') {
                    pos++; col++;
                    if (pos >= len) break;
                    char esc = src[pos++]; col++;
                    switch (esc) {
                        case 'n':  buf[slen++] = '\n'; break;
                        case 't':  buf[slen++] = '\t'; break;
                        case 'r':  buf[slen++] = '\r'; break;
                        case '\\': buf[slen++] = '\\'; break;
                        case '"':  buf[slen++] = '"';  break;
                        case '\'': buf[slen++] = '\''; break;
                        case '0':  buf[slen++] = '\0'; break;
                        case 'x': {
                            if (pos + 1 < len && hex_val(src[pos]) >= 0 && hex_val(src[pos + 1]) >= 0) {
                                buf[slen++] = (char)((hex_val(src[pos]) << 4) | hex_val(src[pos + 1]));
                                pos += 2; col += 2;
                            } else {
                                buf[slen++] = '\\'; buf[slen++] = 'x';
                            }
                            break;
                        }
                        case 'u': {
                            if (pos + 3 < len &&
                                hex_val(src[pos]) >= 0 && hex_val(src[pos + 1]) >= 0 &&
                                hex_val(src[pos + 2]) >= 0 && hex_val(src[pos + 3]) >= 0) {
                                uint32_t ucp = ((uint32_t)hex_val(src[pos]) << 12) |
                                               ((uint32_t)hex_val(src[pos + 1]) << 8) |
                                               ((uint32_t)hex_val(src[pos + 2]) << 4) |
                                               (uint32_t)hex_val(src[pos + 3]);
                                char tmp[4];
                                int tn = utf8_encode(ucp, tmp);
                                memcpy(buf + slen, tmp, (size_t)tn);
                                slen += (size_t)tn;
                                pos += 4; col += 4;
                            } else {
                                buf[slen++] = '\\'; buf[slen++] = 'u';
                            }
                            break;
                        }
                        default:
                            buf[slen++] = esc;
                            break;
                    }
                } else {
                    memcpy(buf + slen, src + pos, (size_t)snb);
                    slen += (size_t)snb;
                    pos += (size_t)snb;
                    col++;
                }
            }
            if (!closed) {
                fprintf(stderr, "🐱 [猫德学院 LEX_UNTERMINATED_STRING] %s (第 %d 行第 %d 列) 字符串未闭合喵！\n",
                        filename, sline, scol);
                out->error_count++;
            }
            char *interned = hkm_arena_strndup(arena, buf, slen);
            free(buf);
            HkmTok t = {TOK_STR, interned, slen, 0, 0.0, sline, scol};
            tok_push(out, t);
            continue;
        }

        /* Numbers */
        if (cp >= '0' && cp <= '9') {
            int sline = line, scol = col;
            size_t start = pos;
            if (src[pos] == '0' && pos + 1 < len && (src[pos + 1] == 'x' || src[pos + 1] == 'X')) {
                pos += 2; col += 2;
                uint64_t val = 0;
                while (pos < len) {
                    if (src[pos] == '_') { pos++; col++; continue; }
                    int hv = hex_val(src[pos]);
                    if (hv < 0) break;
                    val = (val << 4) | (uint64_t)hv;
                    pos++; col++;
                }
                HkmTok t = {TOK_INT, hkm_arena_strndup(arena, src + start, pos - start), pos - start,
                            (int64_t)val, (double)val, sline, scol};
                tok_push(out, t);
                continue;
            }
            if (src[pos] == '0' && pos + 1 < len && (src[pos + 1] == 'b' || src[pos + 1] == 'B')) {
                pos += 2; col += 2;
                uint64_t val = 0;
                while (pos < len && (src[pos] == '0' || src[pos] == '1' || src[pos] == '_')) {
                    if (src[pos] != '_') val = (val << 1) | (uint64_t)(src[pos] - '0');
                    pos++; col++;
                }
                HkmTok t = {TOK_INT, hkm_arena_strndup(arena, src + start, pos - start), pos - start,
                            (int64_t)val, (double)val, sline, scol};
                tok_push(out, t);
                continue;
            }

            bool is_float = false;
            char clean[128];
            size_t clen = 0;
            while (pos < len && ((src[pos] >= '0' && src[pos] <= '9') || src[pos] == '_')) {
                if (src[pos] != '_' && clen + 1 < sizeof(clean)) clean[clen++] = src[pos];
                pos++; col++;
            }
            if (pos + 1 < len && src[pos] == '.' && src[pos + 1] >= '0' && src[pos + 1] <= '9') {
                is_float = true;
                if (clen + 1 < sizeof(clean)) clean[clen++] = '.';
                pos++; col++;
                while (pos < len && ((src[pos] >= '0' && src[pos] <= '9') || src[pos] == '_')) {
                    if (src[pos] != '_' && clen + 1 < sizeof(clean)) clean[clen++] = src[pos];
                    pos++; col++;
                }
            }
            if (pos < len && (src[pos] == 'e' || src[pos] == 'E')) {
                is_float = true;
                if (clen + 1 < sizeof(clean)) clean[clen++] = src[pos];
                pos++; col++;
                if (pos < len && (src[pos] == '+' || src[pos] == '-')) {
                    if (clen + 1 < sizeof(clean)) clean[clen++] = src[pos];
                    pos++; col++;
                }
                while (pos < len && src[pos] >= '0' && src[pos] <= '9') {
                    if (clen + 1 < sizeof(clean)) clean[clen++] = src[pos];
                    pos++; col++;
                }
            }
            clean[clen] = '\0';
            if (is_float) {
                double dv = strtod(clean, NULL);
                HkmTok t = {TOK_FLOAT, hkm_arena_strndup(arena, clean, clen), clen,
                            (int64_t)dv, dv, sline, scol};
                tok_push(out, t);
            } else {
                uint64_t uv = strtoull(clean, NULL, 10);
                HkmTok t = {TOK_INT, hkm_arena_strndup(arena, clean, clen), clen,
                            (int64_t)uv, (double)uv, sline, scol};
                tok_push(out, t);
            }
            continue;
        }

        /* Identifiers & Keywords */
        if (is_ident_start(cp)) {
            int sline = line, scol = col;
            size_t start = pos;
            pos += (size_t)nbytes;
            col++;
            while (pos < len) {
                uint32_t c2 = 0;
                int nb2 = utf8_decode(src, len, pos, &c2);
                if (!is_ident_cont(c2)) break;
                pos += (size_t)nb2;
                col++;
            }
            size_t idlen = pos - start;
            char *idtext = hkm_arena_strndup(arena, src + start, idlen);
            HkmTokKind kind = lookup_keyword(idtext, idlen);
            HkmTok t = {kind, idtext, idlen, 0, 0.0, sline, scol};
            tok_push(out, t);
            continue;
        }

        /* Full-width Chinese punctuation */
        int sline = line, scol = col;
        if (cp == 0xFF08) { tok_push(out, (HkmTok){TOK_LPAREN, "(", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0xFF09) { tok_push(out, (HkmTok){TOK_RPAREN, ")", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0x3010) { tok_push(out, (HkmTok){TOK_LBRACKET, "[", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0x3011) { tok_push(out, (HkmTok){TOK_RBRACKET, "]", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0xFF0C) { tok_push(out, (HkmTok){TOK_COMMA, ",", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0xFF1A) { tok_push(out, (HkmTok){TOK_COLON, ":", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0xFF1B) { tok_push(out, (HkmTok){TOK_SEMI, ";", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }
        if (cp == 0xFF01) { tok_push(out, (HkmTok){TOK_BANG, "!", 1, 0, 0, sline, scol}); pos += (size_t)nbytes; col++; continue; }

        /* Multi-char ASCII operators */
        char c0 = src[pos];
        char c1 = (pos + 1 < len) ? src[pos + 1] : '\0';
        char c2 = (pos + 2 < len) ? src[pos + 2] : '\0';

        if (c0 == '>' && c1 == '>' && c2 == '>') {
            tok_push(out, (HkmTok){TOK_USHR, ">>>", 3, 0, 0, sline, scol});
            pos += 3; col += 3; continue;
        }
        if (c0 == '=' && c1 == '=') {
            if (c2 == '=') { pos += 3; col += 3; } else { pos += 2; col += 2; }
            tok_push(out, (HkmTok){TOK_EQEQ, "==", 2, 0, 0, sline, scol});
            continue;
        }
        if (c0 == '!' && c1 == '=') {
            if (c2 == '=') { pos += 3; col += 3; } else { pos += 2; col += 2; }
            tok_push(out, (HkmTok){TOK_NE, "!=", 2, 0, 0, sline, scol});
            continue;
        }
        if (c0 == '=' && c1 == '>') { tok_push(out, (HkmTok){TOK_FATARROW, "=>", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '-' && c1 == '>') { tok_push(out, (HkmTok){TOK_ARROW, "->", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '<' && c1 == '=') { tok_push(out, (HkmTok){TOK_LE, "<=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '>' && c1 == '=') { tok_push(out, (HkmTok){TOK_GE, ">=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '<' && c1 == '<') { tok_push(out, (HkmTok){TOK_SHL, "<<", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '>' && c1 == '>') { tok_push(out, (HkmTok){TOK_SHR, ">>", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '+' && c1 == '=') { tok_push(out, (HkmTok){TOK_PLUSEQ, "+=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '-' && c1 == '=') { tok_push(out, (HkmTok){TOK_MINUSEQ, "-=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '*' && c1 == '=') { tok_push(out, (HkmTok){TOK_STAREQ, "*=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '/' && c1 == '=') { tok_push(out, (HkmTok){TOK_SLASHEQ, "/=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '%' && c1 == '=') { tok_push(out, (HkmTok){TOK_PERCENTEQ, "%=", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '&' && c1 == '&') { tok_push(out, (HkmTok){TOK_ANDAND, "&&", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }
        if (c0 == '|' && c1 == '|') { tok_push(out, (HkmTok){TOK_OROR, "||", 2, 0, 0, sline, scol}); pos += 2; col += 2; continue; }

        /* Single-char ASCII operators & punctuation */
        HkmTokKind sk = TOK_EOF;
        switch (c0) {
            case '+': sk = TOK_PLUS; break;
            case '-': sk = TOK_MINUS; break;
            case '*': sk = TOK_STAR; break;
            case '/': sk = TOK_SLASH; break;
            case '%': sk = TOK_PERCENT; break;
            case '=': sk = TOK_EQ; break;
            case '<': sk = TOK_LT; break;
            case '>': sk = TOK_GT; break;
            case '!': sk = TOK_BANG; break;
            case '&': sk = TOK_AMP; break;
            case '|': sk = TOK_PIPE; break;
            case '^': sk = TOK_CARET; break;
            case '~': sk = TOK_TILDE; break;
            case '(': sk = TOK_LPAREN; break;
            case ')': sk = TOK_RPAREN; break;
            case '{': sk = TOK_LBRACE; break;
            case '}': sk = TOK_RBRACE; break;
            case '[': sk = TOK_LBRACKET; break;
            case ']': sk = TOK_RBRACKET; break;
            case ',': sk = TOK_COMMA; break;
            case '.': sk = TOK_DOT; break;
            case ':': sk = TOK_COLON; break;
            case ';': sk = TOK_SEMI; break;
            default: break;
        }
        if (sk != TOK_EOF) {
            tok_push(out, (HkmTok){sk, hkm_arena_strndup(arena, src + pos, 1), 1, 0, 0, sline, scol});
            pos++; col++;
            continue;
        }

        fprintf(stderr, "🐱 [猫德学院 LEX_UNKNOWN] %s (第 %d 行第 %d 列) 出现神秘字符 0x%X 喵！\n",
                filename, sline, scol, cp);
        out->error_count++;
        pos += (size_t)nbytes;
        col++;
    }

    tok_push(out, (HkmTok){TOK_EOF, "", 0, 0, 0.0, line, col});
    return out->error_count == 0;
}
