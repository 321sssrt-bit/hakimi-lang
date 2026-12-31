#define _XOPEN_SOURCE 700
#include "hakimi.h"

#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ---- File Reading & Path Utilities ---- */

char *hkm_read_entire_file(const char *path, size_t *out_len) {
    FILE *f = fopen(path, "rb");
    if (!f) return NULL;
    if (fseek(f, 0, SEEK_END) != 0) { fclose(f); return NULL; }
    long sz = ftell(f);
    if (sz < 0) { fclose(f); return NULL; }
    rewind(f);
    char *buf = (char *)malloc((size_t)sz + 1);
    if (!buf) { fclose(f); return NULL; }
    size_t nr = fread(buf, 1, (size_t)sz, f);
    fclose(f);
    buf[nr] = '\0';
    if (out_len) *out_len = nr;
    return buf;
}

static char *dirname_dup(HkmArena *arena, const char *path) {
    const char *slash = strrchr(path, '/');
    if (!slash) return hkm_arena_strdup(arena, ".");
    if (slash == path) return hkm_arena_strdup(arena, "/");
    return hkm_arena_strndup(arena, path, (size_t)(slash - path));
}

static char *stem_dup(HkmArena *arena, const char *path) {
    const char *base = strrchr(path, '/');
    base = base ? base + 1 : path;
    const char *dot = strrchr(base, '.');
    size_t len = dot ? (size_t)(dot - base) : strlen(base);
    return hkm_arena_strndup(arena, base, len);
}

static char *resolve_path(HkmArena *arena, const char *base_dir, const char *rel) {
    char combined[PATH_MAX];
    if (rel[0] == '/') {
        snprintf(combined, sizeof(combined), "%s", rel);
    } else {
        snprintf(combined, sizeof(combined), "%s/%s", base_dir, rel);
    }
    char resolved[PATH_MAX];
    if (realpath(combined, resolved)) {
        return hkm_arena_strdup(arena, resolved);
    }
    return hkm_arena_strdup(arena, combined);
}

/* ---- Parser State ---- */

typedef struct {
    HkmProgram *prog;
    HkmModule  *mod;
    const char *filename;
    HkmTokList *toks;
    size_t      pos;
    int         error_count;
} Parser;

static HkmTok *peek(Parser *p, size_t off) {
    size_t idx = p->pos + off;
    if (idx >= p->toks->count) return &p->toks->items[p->toks->count - 1];
    return &p->toks->items[idx];
}

static HkmTok *cur(Parser *p) { return peek(p, 0); }

static HkmTok *advance(Parser *p) {
    HkmTok *t = cur(p);
    if (p->pos + 1 < p->toks->count) p->pos++;
    return t;
}

static void skip_newlines(Parser *p) {
    while (cur(p)->kind == TOK_NEWLINE) advance(p);
}

static bool is_ident_or_kw(HkmTokKind k) {
    return k == TOK_IDENT || (k >= TOK_KW_HAKIMI && k <= TOK_KW_SUPER);
}

static void parse_error(Parser *p, int line, int col, const char *msg) {
    fprintf(stderr, "🐱 [猫德学院 SYNTAX] %s (第 %d 行第 %d 列) %s\n",
            p->filename, line, col, msg);
    p->error_count++;
    p->prog->error_count++;
}

static bool expect(Parser *p, HkmTokKind k, const char *msg) {
    skip_newlines(p);
    if (cur(p)->kind == k) {
        advance(p);
        return true;
    }
    parse_error(p, cur(p)->line, cur(p)->col, msg);
    return false;
}

static HkmExpr *new_expr(Parser *p, HkmExprKind kind, int line, int col) {
    HkmExpr *e = (HkmExpr *)hkm_arena_alloc(&p->prog->arena, sizeof(HkmExpr));
    e->kind = kind;
    e->line = line;
    e->col = col;
    return e;
}

static HkmStmt *new_stmt(Parser *p, HkmStmtKind kind, int line, int col) {
    HkmStmt *s = (HkmStmt *)hkm_arena_alloc(&p->prog->arena, sizeof(HkmStmt));
    s->kind = kind;
    s->line = line;
    s->col = col;
    return s;
}

/* ---- Type Annotation Parsing ---- */

static HkmType parse_type_name(Parser *p) {
    HkmType t = {HKM_TY_VAL, NULL};
    skip_newlines(p);
    if (!is_ident_or_kw(cur(p)->kind)) {
        parse_error(p, cur(p)->line, cur(p)->col, "期望类型名（如 草莓/浮点/字节/布尔/文字/闭源指针/空/任意）喵！");
        return t;
    }
    const char *name = advance(p)->text;
    if (strcmp(name, "草莓") == 0 || strcmp(name, "i64") == 0) {
        t.kind = HKM_TY_I64;
    } else if (strcmp(name, "浮点") == 0 || strcmp(name, "f64") == 0) {
        t.kind = HKM_TY_F64;
    } else if (strcmp(name, "字节") == 0 || strcmp(name, "u8") == 0) {
        t.kind = HKM_TY_U8;
    } else if (strcmp(name, "布尔") == 0 || strcmp(name, "bool") == 0) {
        t.kind = HKM_TY_BOOL;
    } else if (strcmp(name, "文字") == 0 || strcmp(name, "str") == 0) {
        t.kind = HKM_TY_STR;
    } else if (strcmp(name, "闭源指针") == 0 || strcmp(name, "ptr") == 0) {
        t.kind = HKM_TY_PTR;
    } else if (strcmp(name, "空") == 0 || strcmp(name, "void") == 0) {
        t.kind = HKM_TY_VOID;
    } else if (strcmp(name, "任意") == 0 || strcmp(name, "any") == 0) {
        t.kind = HKM_TY_VAL;
    } else {
        t.kind = HKM_TY_CLASS;
        t.class_name = name;
    }
    return t;
}

/* ---- Forward Declarations ---- */

static HkmExpr *parse_expr(Parser *p);
static HkmStmt *parse_stmt(Parser *p);
static HkmStmtList parse_block(Parser *p);

/* ---- Statement Terminator & Strict Cat Virtue ---- */

static bool consume_terminator(Parser *p, int stmt_line, int stmt_col) {
    bool has_miao = false;
    while (cur(p)->kind == TOK_KW_MIAO || cur(p)->kind == TOK_SEMI) {
        if (cur(p)->kind == TOK_KW_MIAO) has_miao = true;
        advance(p);
    }
    if (!has_miao && p->prog->strict_cat) {
        fprintf(stderr, "🐱 [猫德学院 CAT001] %s (第 %d 行第 %d 列) 严格猫德模式要求每条语句必须以「喵」结尾喵！\n",
                p->filename, stmt_line, stmt_col);
        p->error_count++;
        p->prog->error_count++;
    }
    if (cur(p)->kind == TOK_NEWLINE) advance(p);
    return has_miao;
}

/* ---- Lambda Lookahead ---- */

static bool is_paren_lambda_ahead(Parser *p) {
    if (cur(p)->kind != TOK_LPAREN) return false;
    size_t i = 1;
    int depth = 1;
    while (p->pos + i < p->toks->count && depth > 0) {
        HkmTokKind k = peek(p, i)->kind;
        if (k == TOK_LPAREN) depth++;
        else if (k == TOK_RPAREN) depth--;
        else if (k == TOK_EOF) return false;
        i++;
    }
    if (depth != 0) return false;
    while (p->pos + i < p->toks->count && peek(p, i)->kind == TOK_NEWLINE) i++;
    if (peek(p, i)->kind == TOK_ARROW) {
        /* optional -> RetType => */
        i++;
        while (p->pos + i < p->toks->count && peek(p, i)->kind == TOK_NEWLINE) i++;
        if (is_ident_or_kw(peek(p, i)->kind)) i++;
        while (p->pos + i < p->toks->count && peek(p, i)->kind == TOK_NEWLINE) i++;
    }
    return peek(p, i)->kind == TOK_FATARROW;
}

static HkmExpr *parse_lambda_from_parens(Parser *p) {
    int line = cur(p)->line, col = cur(p)->col;
    advance(p); /* ( */
    HkmParam params_tmp[32];
    size_t pcount = 0;
    skip_newlines(p);
    if (cur(p)->kind != TOK_RPAREN) {
        for (;;) {
            skip_newlines(p);
            if (!is_ident_or_kw(cur(p)->kind)) {
                parse_error(p, cur(p)->line, cur(p)->col, "期望匿名大肥鱼参数名喵！");
                break;
            }
            const char *pname = advance(p)->text;
            HkmType pty = {HKM_TY_AUTO, NULL};
            if (cur(p)->kind == TOK_COLON) {
                advance(p);
                pty = parse_type_name(p);
            }
            if (pcount < 32) {
                params_tmp[pcount].name = pname;
                params_tmp[pcount].type = pty;
                pcount++;
            }
            skip_newlines(p);
            if (cur(p)->kind == TOK_COMMA) { advance(p); continue; }
            break;
        }
    }
    expect(p, TOK_RPAREN, "匿名函数参数列表缺少右括号 ) 喵！");
    HkmType rty = {HKM_TY_AUTO, NULL};
    if (cur(p)->kind == TOK_ARROW) {
        advance(p);
        rty = parse_type_name(p);
    }
    expect(p, TOK_FATARROW, "匿名函数缺少 => 喵！");

    HkmExpr *e = new_expr(p, EXPR_LAMBDA, line, col);
    e->u.lambda.lambda_id = p->prog->next_lambda_id++;
    e->u.lambda.param_count = pcount;
    e->u.lambda.ret_type = rty;
    if (pcount > 0) {
        e->u.lambda.params = (HkmParam *)hkm_arena_alloc(&p->prog->arena, pcount * sizeof(HkmParam));
        memcpy(e->u.lambda.params, params_tmp, pcount * sizeof(HkmParam));
    }
    skip_newlines(p);
    if (cur(p)->kind == TOK_LBRACE) {
        e->u.lambda.is_block = true;
        e->u.lambda.body_stmts = parse_block(p);
    } else {
        e->u.lambda.is_block = false;
        e->u.lambda.body_expr = parse_expr(p);
    }
    return e;
}

/* ---- Expressions ---- */

static HkmExpr **parse_arg_list(Parser *p, size_t *out_count) {
    *out_count = 0;
    expect(p, TOK_LPAREN, "期望 ( 喵！");
    skip_newlines(p);
    if (cur(p)->kind == TOK_RPAREN) {
        advance(p);
        return NULL;
    }
    size_t cap = 16, cnt = 0;
    HkmExpr **tmp = (HkmExpr **)malloc(cap * sizeof(HkmExpr *));
    for (;;) {
        skip_newlines(p);
        if (cur(p)->kind == TOK_RPAREN) break;
        HkmExpr *arg = parse_expr(p);
        if (cnt >= cap) { cap *= 2; tmp = (HkmExpr **)realloc(tmp, cap * sizeof(HkmExpr *)); }
        tmp[cnt++] = arg;
        skip_newlines(p);
        if (cur(p)->kind == TOK_COMMA) { advance(p); continue; }
        break;
    }
    expect(p, TOK_RPAREN, "参数列表缺少右括号 ) 喵！");
    *out_count = cnt;
    if (cnt == 0) { free(tmp); return NULL; }
    HkmExpr **arr = (HkmExpr **)hkm_arena_alloc(&p->prog->arena, cnt * sizeof(HkmExpr *));
    memcpy(arr, tmp, cnt * sizeof(HkmExpr *));
    free(tmp);
    return arr;
}

static HkmExpr *parse_primary(Parser *p) {
    skip_newlines(p);
    HkmTok *t = cur(p);

    if (t->kind == TOK_INT) {
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_INT, t->line, t->col);
        e->u.int_val = t->int_val;
        return e;
    }
    if (t->kind == TOK_FLOAT) {
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_FLOAT, t->line, t->col);
        e->u.float_val = t->float_val;
        return e;
    }
    if (t->kind == TOK_STR) {
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_STR, t->line, t->col);
        e->u.str_val.data = t->text;
        e->u.str_val.len = t->len;
        return e;
    }
    if (t->kind == TOK_KW_TRUE) {
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_BOOL, t->line, t->col);
        e->u.bool_val = true;
        return e;
    }
    if (t->kind == TOK_KW_FALSE) {
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_BOOL, t->line, t->col);
        e->u.bool_val = false;
        return e;
    }
    if (t->kind == TOK_KW_NULL) {
        advance(p);
        return new_expr(p, EXPR_NULL, t->line, t->col);
    }
    if (t->kind == TOK_KW_THIS) {
        advance(p);
        return new_expr(p, EXPR_THIS, t->line, t->col);
    }
    if (t->kind == TOK_KW_SUPER) {
        advance(p);
        return new_expr(p, EXPR_SUPER, t->line, t->col);
    }
    if (t->kind == TOK_KW_NEW) {
        advance(p);
        skip_newlines(p);
        if (!is_ident_or_kw(cur(p)->kind)) {
            parse_error(p, cur(p)->line, cur(p)->col, "新建 后面缺少类名喵！");
            return new_expr(p, EXPR_NULL, t->line, t->col);
        }
        const char *mod_alias = NULL;
        const char *cname = advance(p)->text;
        if (cur(p)->kind == TOK_DOT) {
            advance(p);
            skip_newlines(p);
            if (is_ident_or_kw(cur(p)->kind)) {
                mod_alias = cname;
                cname = advance(p)->text;
            }
        }
        HkmExpr *e = new_expr(p, EXPR_NEW, t->line, t->col);
        e->u.new_e.mod_alias = mod_alias;
        e->u.new_e.class_name = cname;
        if (cur(p)->kind == TOK_LPAREN) {
            e->u.new_e.args = parse_arg_list(p, &e->u.new_e.arg_count);
        }
        return e;
    }
    if (t->kind == TOK_LBRACKET) {
        advance(p);
        size_t cap = 16, cnt = 0;
        HkmExpr **elems = (HkmExpr **)malloc(cap * sizeof(HkmExpr *));
        skip_newlines(p);
        while (cur(p)->kind != TOK_RBRACKET && cur(p)->kind != TOK_EOF) {
            HkmExpr *el = parse_expr(p);
            if (cnt >= cap) { cap *= 2; elems = (HkmExpr **)realloc(elems, cap * sizeof(HkmExpr *)); }
            elems[cnt++] = el;
            skip_newlines(p);
            if (cur(p)->kind == TOK_COMMA) { advance(p); skip_newlines(p); continue; }
            break;
        }
        expect(p, TOK_RBRACKET, "列表缺少右括号 ] 喵！");
        HkmExpr *e = new_expr(p, EXPR_LIST, t->line, t->col);
        e->u.list.count = cnt;
        if (cnt > 0) {
            e->u.list.elems = (HkmExpr **)hkm_arena_alloc(&p->prog->arena, cnt * sizeof(HkmExpr *));
            memcpy(e->u.list.elems, elems, cnt * sizeof(HkmExpr *));
        }
        free(elems);
        return e;
    }
    if (t->kind == TOK_LBRACE) {
        advance(p);
        size_t cap = 16, cnt = 0;
        HkmObjEntry *entries = (HkmObjEntry *)malloc(cap * sizeof(HkmObjEntry));
        skip_newlines(p);
        while (cur(p)->kind != TOK_RBRACE && cur(p)->kind != TOK_EOF) {
            const char *key = NULL;
            if (cur(p)->kind == TOK_STR || is_ident_or_kw(cur(p)->kind)) {
                key = advance(p)->text;
            } else {
                parse_error(p, cur(p)->line, cur(p)->col, "对象字面量键名非法喵！");
                break;
            }
            expect(p, TOK_COLON, "对象字面量缺少冒号 : 喵！");
            HkmExpr *val = parse_expr(p);
            if (cnt >= cap) { cap *= 2; entries = (HkmObjEntry *)realloc(entries, cap * sizeof(HkmObjEntry)); }
            entries[cnt].key = key;
            entries[cnt].value = val;
            cnt++;
            skip_newlines(p);
            if (cur(p)->kind == TOK_COMMA) { advance(p); skip_newlines(p); continue; }
            break;
        }
        expect(p, TOK_RBRACE, "对象字面量缺少右花括号 } 喵！");
        HkmExpr *e = new_expr(p, EXPR_OBJECT, t->line, t->col);
        e->u.obj.count = cnt;
        if (cnt > 0) {
            e->u.obj.entries = (HkmObjEntry *)hkm_arena_alloc(&p->prog->arena, cnt * sizeof(HkmObjEntry));
            memcpy(e->u.obj.entries, entries, cnt * sizeof(HkmObjEntry));
        }
        free(entries);
        return e;
    }
    if (t->kind == TOK_LPAREN) {
        if (is_paren_lambda_ahead(p)) {
            return parse_lambda_from_parens(p);
        }
        advance(p);
        HkmExpr *inner = parse_expr(p);
        expect(p, TOK_RPAREN, "表达式缺少右括号 ) 喵！");
        return inner;
    }
    if (t->kind == TOK_IDENT) {
        if (peek(p, 1)->kind == TOK_FATARROW) {
            const char *pname = advance(p)->text;
            advance(p); /* => */
            HkmExpr *e = new_expr(p, EXPR_LAMBDA, t->line, t->col);
            e->u.lambda.lambda_id = p->prog->next_lambda_id++;
            e->u.lambda.param_count = 1;
            e->u.lambda.params = (HkmParam *)hkm_arena_alloc(&p->prog->arena, sizeof(HkmParam));
            e->u.lambda.params[0].name = pname;
            e->u.lambda.params[0].type = (HkmType){HKM_TY_AUTO, NULL};
            skip_newlines(p);
            if (cur(p)->kind == TOK_LBRACE) {
                e->u.lambda.is_block = true;
                e->u.lambda.body_stmts = parse_block(p);
            } else {
                e->u.lambda.is_block = false;
                e->u.lambda.body_expr = parse_expr(p);
            }
            return e;
        }
        advance(p);
        HkmExpr *e = new_expr(p, EXPR_IDENT, t->line, t->col);
        e->u.ident = t->text;
        return e;
    }

    parse_error(p, t->line, t->col, "这里期望一个表达式喵！");
    advance(p);
    return new_expr(p, EXPR_NULL, t->line, t->col);
}

static HkmExpr *parse_postfix(Parser *p) {
    HkmExpr *expr = parse_primary(p);
    for (;;) {
        if (cur(p)->kind == TOK_LPAREN) {
            int line = cur(p)->line, col = cur(p)->col;
            HkmExpr *call = new_expr(p, EXPR_CALL, line, col);
            call->u.call.callee = expr;
            call->u.call.args = parse_arg_list(p, &call->u.call.arg_count);
            expr = call;
        } else if (cur(p)->kind == TOK_DOT) {
            int line = cur(p)->line, col = cur(p)->col;
            advance(p);
            skip_newlines(p);
            if (!is_ident_or_kw(cur(p)->kind)) {
                parse_error(p, cur(p)->line, cur(p)->col, "点号 . 后期望成员名喵！");
                break;
            }
            const char *prop = advance(p)->text;
            HkmExpr *mem = new_expr(p, EXPR_MEMBER, line, col);
            mem->u.member.object = expr;
            mem->u.member.prop = prop;
            expr = mem;
        } else if (cur(p)->kind == TOK_LBRACKET) {
            int line = cur(p)->line, col = cur(p)->col;
            advance(p);
            HkmExpr *idx = parse_expr(p);
            expect(p, TOK_RBRACKET, "下标访问缺少右括号 ] 喵！");
            HkmExpr *ix = new_expr(p, EXPR_INDEX, line, col);
            ix->u.index.object = expr;
            ix->u.index.index = idx;
            expr = ix;
        } else {
            break;
        }
    }
    return expr;
}

static HkmExpr *parse_unary(Parser *p) {
    skip_newlines(p);
    HkmTok *t = cur(p);
    if (t->kind == TOK_KW_TYPEOF) {
        advance(p);
        HkmExpr *op = parse_unary(p);
        HkmExpr *e = new_expr(p, EXPR_TYPEOF, t->line, t->col);
        e->u.typeof_e.operand = op;
        return e;
    }
    if (t->kind == TOK_MINUS || t->kind == TOK_PLUS || t->kind == TOK_BANG ||
        t->kind == TOK_TILDE || t->kind == TOK_KW_ANTIGRAVITY ||
        t->kind == TOK_KW_AWAIT || t->kind == TOK_KW_SPAWN) {
        HkmTokKind op = advance(p)->kind;
        HkmExpr *operand = parse_unary(p);
        if (op == TOK_PLUS || op == TOK_KW_AWAIT) return operand;
        HkmExpr *e = new_expr(p, EXPR_UNARY, t->line, t->col);
        e->u.unary.op = op;
        e->u.unary.operand = operand;
        return e;
    }
    return parse_postfix(p);
}

static HkmExpr *parse_mul(Parser *p) {
    HkmExpr *left = parse_unary(p);
    while (cur(p)->kind == TOK_STAR || cur(p)->kind == TOK_SLASH || cur(p)->kind == TOK_PERCENT) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_unary(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = op->kind;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_add(Parser *p) {
    HkmExpr *left = parse_mul(p);
    while (cur(p)->kind == TOK_PLUS || cur(p)->kind == TOK_MINUS || cur(p)->kind == TOK_KW_GANFAN) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_mul(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = op->kind;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_shift(Parser *p) {
    HkmExpr *left = parse_add(p);
    while (cur(p)->kind == TOK_SHL || cur(p)->kind == TOK_SHR || cur(p)->kind == TOK_USHR) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_add(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = op->kind;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_rel(Parser *p) {
    HkmExpr *left = parse_shift(p);
    while (cur(p)->kind == TOK_LT || cur(p)->kind == TOK_LE ||
           cur(p)->kind == TOK_GT || cur(p)->kind == TOK_GE ||
           cur(p)->kind == TOK_KW_INSTANCEOF) {
        HkmTok *op = advance(p);
        if (op->kind == TOK_KW_INSTANCEOF) {
            skip_newlines(p);
            const char *cname = is_ident_or_kw(cur(p)->kind) ? advance(p)->text : "";
            HkmExpr *ie = new_expr(p, EXPR_INSTANCEOF, op->line, op->col);
            ie->u.instanceof_e.left = left;
            ie->u.instanceof_e.class_name = cname;
            left = ie;
        } else {
            HkmExpr *right = parse_shift(p);
            HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
            b->u.binary.op = op->kind;
            b->u.binary.left = left;
            b->u.binary.right = right;
            left = b;
        }
    }
    return left;
}

static HkmExpr *parse_eq(Parser *p) {
    HkmExpr *left = parse_rel(p);
    while (cur(p)->kind == TOK_KW_JIQI || cur(p)->kind == TOK_EQEQ || cur(p)->kind == TOK_NE) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_rel(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = (op->kind == TOK_NE) ? TOK_NE : TOK_EQEQ;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_bitand(Parser *p) {
    HkmExpr *left = parse_eq(p);
    while (cur(p)->kind == TOK_AMP) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_eq(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = TOK_AMP;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_bitxor(Parser *p) {
    HkmExpr *left = parse_bitand(p);
    while (cur(p)->kind == TOK_CARET) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_bitand(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = TOK_CARET;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_bitor(Parser *p) {
    HkmExpr *left = parse_bitxor(p);
    while (cur(p)->kind == TOK_PIPE) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_bitxor(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = TOK_PIPE;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_and(Parser *p) {
    HkmExpr *left = parse_bitor(p);
    while (cur(p)->kind == TOK_KW_AND || cur(p)->kind == TOK_ANDAND) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_bitor(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = TOK_KW_AND;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_or(Parser *p) {
    HkmExpr *left = parse_and(p);
    while (cur(p)->kind == TOK_KW_OR || cur(p)->kind == TOK_OROR) {
        HkmTok *op = advance(p);
        HkmExpr *right = parse_and(p);
        HkmExpr *b = new_expr(p, EXPR_BINARY, op->line, op->col);
        b->u.binary.op = TOK_KW_OR;
        b->u.binary.left = left;
        b->u.binary.right = right;
        left = b;
    }
    return left;
}

static HkmExpr *parse_assign(Parser *p) {
    HkmExpr *left = parse_or(p);
    HkmTokKind k = cur(p)->kind;
    if (k == TOK_EQ || k == TOK_PLUSEQ || k == TOK_MINUSEQ ||
        k == TOK_STAREQ || k == TOK_SLASHEQ || k == TOK_PERCENTEQ) {
        HkmTok *op = advance(p);
        HkmExpr *val = parse_assign(p);
        HkmExpr *a = new_expr(p, EXPR_ASSIGN, op->line, op->col);
        a->u.assign.op = op->kind;
        a->u.assign.target = left;
        a->u.assign.value = val;
        return a;
    }
    return left;
}

static HkmExpr *parse_expr(Parser *p) {
    return parse_assign(p);
}

/* ---- Statements & Blocks ---- */

static HkmStmtList parse_block(Parser *p) {
    HkmStmtList list = {NULL, 0};
    expect(p, TOK_LBRACE, "期望左花括号 { 喵！");
    size_t cap = 16, cnt = 0;
    HkmStmt **arr = (HkmStmt **)malloc(cap * sizeof(HkmStmt *));
    for (;;) {
        skip_newlines(p);
        while (cur(p)->kind == TOK_SEMI || cur(p)->kind == TOK_KW_MIAO) advance(p);
        skip_newlines(p);
        if (cur(p)->kind == TOK_RBRACE || cur(p)->kind == TOK_EOF) break;
        HkmStmt *st = parse_stmt(p);
        if (st) {
            if (cnt >= cap) { cap *= 2; arr = (HkmStmt **)realloc(arr, cap * sizeof(HkmStmt *)); }
            arr[cnt++] = st;
        }
    }
    expect(p, TOK_RBRACE, "代码块缺少右花括号 } 喵！");
    list.count = cnt;
    if (cnt > 0) {
        list.items = (HkmStmt **)hkm_arena_alloc(&p->prog->arena, cnt * sizeof(HkmStmt *));
        memcpy(list.items, arr, cnt * sizeof(HkmStmt *));
    }
    free(arr);
    return list;
}

static HkmFnDecl parse_fn_decl(Parser *p, bool is_async) {
    HkmFnDecl fn;
    memset(&fn, 0, sizeof(fn));
    fn.is_async = is_async;
    fn.line = cur(p)->line;
    skip_newlines(p);
    if (!is_ident_or_kw(cur(p)->kind)) {
        parse_error(p, cur(p)->line, cur(p)->col, "大肥鱼后面缺少函数名喵！");
        fn.name = "__anon";
    } else {
        fn.name = advance(p)->text;
    }
    expect(p, TOK_LPAREN, "函数定义缺少左括号 ( 喵！");
    HkmParam ptmp[32];
    size_t pcnt = 0;
    skip_newlines(p);
    if (cur(p)->kind != TOK_RPAREN) {
        for (;;) {
            skip_newlines(p);
            if (!is_ident_or_kw(cur(p)->kind)) {
                parse_error(p, cur(p)->line, cur(p)->col, "函数参数名非法喵！");
                break;
            }
            const char *pname = advance(p)->text;
            HkmType pty = {HKM_TY_AUTO, NULL};
            if (cur(p)->kind == TOK_COLON) {
                advance(p);
                pty = parse_type_name(p);
            }
            if (pcnt < 32) {
                ptmp[pcnt].name = pname;
                ptmp[pcnt].type = pty;
                pcnt++;
            }
            skip_newlines(p);
            if (cur(p)->kind == TOK_COMMA) { advance(p); continue; }
            break;
        }
    }
    expect(p, TOK_RPAREN, "函数参数列表缺少右括号 ) 喵！");
    fn.param_count = pcnt;
    if (pcnt > 0) {
        fn.params = (HkmParam *)hkm_arena_alloc(&p->prog->arena, pcnt * sizeof(HkmParam));
        memcpy(fn.params, ptmp, pcnt * sizeof(HkmParam));
    }
    fn.ret_type = (HkmType){HKM_TY_AUTO, NULL};
    if (cur(p)->kind == TOK_ARROW) {
        advance(p);
        fn.ret_type = parse_type_name(p);
    }
    skip_newlines(p);
    fn.body = parse_block(p);
    return fn;
}

static HkmStmt *parse_if_stmt(Parser *p) {
    HkmTok *t = advance(p); /* 如果 */
    HkmStmt *st = new_stmt(p, STMT_IF, t->line, t->col);
    st->u.if_s.cond = parse_expr(p);
    skip_newlines(p);
    st->u.if_s.then_b = parse_block(p);
    skip_newlines(p);
    if (cur(p)->kind == TOK_KW_ELSE) {
        advance(p);
        skip_newlines(p);
        st->u.if_s.has_else = true;
        if (cur(p)->kind == TOK_KW_IF) {
            HkmStmt *elif_st = parse_if_stmt(p);
            st->u.if_s.else_b.count = 1;
            st->u.if_s.else_b.items = (HkmStmt **)hkm_arena_alloc(&p->prog->arena, sizeof(HkmStmt *));
            st->u.if_s.else_b.items[0] = elif_st;
        } else {
            st->u.if_s.else_b = parse_block(p);
        }
    }
    return st;
}

static HkmStmt *parse_stmt(Parser *p) {
    skip_newlines(p);
    HkmTok *t = cur(p);
    bool is_export = false;

    if (t->kind == TOK_KW_EXPORT) {
        is_export = true;
        advance(p);
        skip_newlines(p);
        t = cur(p);
    }
    if (t->kind == TOK_KW_PRIVATE) {
        advance(p);
        skip_newlines(p);
        t = cur(p);
    }

    /* Variable declaration: 哈基米 name [: Type] [= expr] 喵 */
    if (t->kind == TOK_KW_HAKIMI) {
        advance(p);
        skip_newlines(p);
        if (!is_ident_or_kw(cur(p)->kind)) {
            parse_error(p, cur(p)->line, cur(p)->col, "哈基米后面缺少变量名喵！");
            return NULL;
        }
        const char *vname = advance(p)->text;
        HkmType vty = {HKM_TY_AUTO, NULL};
        if (cur(p)->kind == TOK_COLON) {
            advance(p);
            vty = parse_type_name(p);
        }
        HkmExpr *init = NULL;
        if (cur(p)->kind == TOK_EQ) {
            advance(p);
            init = parse_expr(p);
        }
        HkmStmt *st = new_stmt(p, STMT_VAR, t->line, t->col);
        st->is_export = is_export;
        st->u.var_s.name = vname;
        st->u.var_s.type = vty;
        st->u.var_s.init = init;
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* Async function: 反重力 大肥鱼 ... */
    if (t->kind == TOK_KW_ANTIGRAVITY && peek(p, 1)->kind == TOK_KW_DAFEIYU) {
        advance(p); /* 反重力 */
        advance(p); /* 大肥鱼 */
        HkmStmt *st = new_stmt(p, STMT_FN, t->line, t->col);
        st->is_export = is_export;
        st->u.fn_s = parse_fn_decl(p, true);
        return st;
    }

    /* Function declaration: 大肥鱼 ... */
    if (t->kind == TOK_KW_DAFEIYU) {
        advance(p);
        HkmStmt *st = new_stmt(p, STMT_FN, t->line, t->col);
        st->is_export = is_export;
        st->u.fn_s = parse_fn_decl(p, false);
        return st;
    }

    /* Class declaration: 哦鲸鲸 Name [继承 Base] { ... } */
    if (t->kind == TOK_KW_CLASS) {
        advance(p);
        skip_newlines(p);
        const char *cname = is_ident_or_kw(cur(p)->kind) ? advance(p)->text : "__AnonClass";
        const char *bname = NULL;
        if (cur(p)->kind == TOK_KW_EXTENDS) {
            advance(p);
            skip_newlines(p);
            if (is_ident_or_kw(cur(p)->kind)) bname = advance(p)->text;
        }
        expect(p, TOK_LBRACE, "哦鲸鲸类定义缺少左花括号 { 喵！");
        size_t fcap = 16, fcnt = 0;
        size_t mcap = 16, mcnt = 0;
        HkmClassField *ftmp = (HkmClassField *)malloc(fcap * sizeof(HkmClassField));
        HkmFnDecl     *mtmp = (HkmFnDecl *)malloc(mcap * sizeof(HkmFnDecl));
        for (;;) {
            skip_newlines(p);
            while (cur(p)->kind == TOK_SEMI || cur(p)->kind == TOK_KW_MIAO) advance(p);
            skip_newlines(p);
            if (cur(p)->kind == TOK_RBRACE || cur(p)->kind == TOK_EOF) break;
            if (cur(p)->kind == TOK_KW_PRIVATE || cur(p)->kind == TOK_KW_EXPORT) advance(p);
            if (cur(p)->kind == TOK_KW_HAKIMI) {
                HkmTok *ft = advance(p);
                const char *fname = is_ident_or_kw(cur(p)->kind) ? advance(p)->text : "_f";
                HkmType fty = {HKM_TY_AUTO, NULL};
                if (cur(p)->kind == TOK_COLON) { advance(p); fty = parse_type_name(p); }
                HkmExpr *finit = NULL;
                if (cur(p)->kind == TOK_EQ) { advance(p); finit = parse_expr(p); }
                consume_terminator(p, ft->line, ft->col);
                if (fcnt >= fcap) { fcap *= 2; ftmp = (HkmClassField *)realloc(ftmp, fcap * sizeof(HkmClassField)); }
                ftmp[fcnt].name = fname;
                ftmp[fcnt].type = fty;
                ftmp[fcnt].init = finit;
                fcnt++;
            } else {
                bool is_async = false;
                if (cur(p)->kind == TOK_KW_ANTIGRAVITY) { is_async = true; advance(p); }
                if (cur(p)->kind == TOK_KW_DAFEIYU) advance(p);
                HkmFnDecl m = parse_fn_decl(p, is_async);
                if (mcnt >= mcap) { mcap *= 2; mtmp = (HkmFnDecl *)realloc(mtmp, mcap * sizeof(HkmFnDecl)); }
                mtmp[mcnt++] = m;
            }
        }
        expect(p, TOK_RBRACE, "哦鲸鲸类定义缺少右花括号 } 喵！");
        HkmStmt *st = new_stmt(p, STMT_CLASS, t->line, t->col);
        st->is_export = is_export;
        st->u.class_s.name = cname;
        st->u.class_s.base_name = bname;
        st->u.class_s.field_count = fcnt;
        if (fcnt > 0) {
            st->u.class_s.fields = (HkmClassField *)hkm_arena_alloc(&p->prog->arena, fcnt * sizeof(HkmClassField));
            memcpy(st->u.class_s.fields, ftmp, fcnt * sizeof(HkmClassField));
        }
        st->u.class_s.method_count = mcnt;
        if (mcnt > 0) {
            st->u.class_s.methods = (HkmFnDecl *)hkm_arena_alloc(&p->prog->arena, mcnt * sizeof(HkmFnDecl));
            memcpy(st->u.class_s.methods, mtmp, mcnt * sizeof(HkmFnDecl));
        }
        free(ftmp);
        free(mtmp);
        return st;
    }

    /* Module import: 南北绿豆 "path" [叫 alias] 喵  OR  南北绿豆 Stdlib [叫 alias] 喵 */
    if (t->kind == TOK_KW_IMPORT) {
        advance(p);
        skip_newlines(p);
        HkmStmt *st = new_stmt(p, STMT_IMPORT_MOD, t->line, t->col);
        st->u.import_mod.resolved_mod_id = -1;
        if (cur(p)->kind == TOK_STR) {
            st->u.import_mod.is_file = true;
            st->u.import_mod.spec = advance(p)->text;
            st->u.import_mod.alias = stem_dup(&p->prog->arena, st->u.import_mod.spec);
        } else if (is_ident_or_kw(cur(p)->kind)) {
            st->u.import_mod.is_file = false;
            st->u.import_mod.spec = advance(p)->text;
            st->u.import_mod.alias = st->u.import_mod.spec;
        } else {
            parse_error(p, cur(p)->line, cur(p)->col, "南北绿豆后面期望模块名或文件路径字符串喵！");
            return NULL;
        }
        if (cur(p)->kind == TOK_KW_AS) {
            advance(p);
            skip_newlines(p);
            if (is_ident_or_kw(cur(p)->kind)) st->u.import_mod.alias = advance(p)->text;
        }
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* Named import: 白嫖 "path" 的 sym1 [叫 a1], sym2 喵 */
    if (t->kind == TOK_KW_FROM) {
        advance(p);
        skip_newlines(p);
        if (cur(p)->kind != TOK_STR) {
            parse_error(p, cur(p)->line, cur(p)->col, "白嫖后面期望文件路径字符串喵！");
            return NULL;
        }
        const char *mpath = advance(p)->text;
        expect(p, TOK_KW_OF, "白嫖导入缺少关键词「的」喵！");
        size_t scap = 32, scnt = 0;
        HkmImportSym *stmp = (HkmImportSym *)malloc(scap * sizeof(HkmImportSym));
        for (;;) {
            skip_newlines(p);
            if (!is_ident_or_kw(cur(p)->kind)) break;
            const char *orig = advance(p)->text;
            const char *local = orig;
            if (cur(p)->kind == TOK_KW_AS) {
                advance(p);
                skip_newlines(p);
                if (is_ident_or_kw(cur(p)->kind)) local = advance(p)->text;
            }
            if (scnt >= scap) { scap *= 2; stmp = (HkmImportSym *)realloc(stmp, scap * sizeof(HkmImportSym)); }
            stmp[scnt].orig_name = orig;
            stmp[scnt].local_name = local;
            scnt++;
            if (cur(p)->kind == TOK_COMMA) { advance(p); continue; }
            break;
        }
        HkmStmt *st = new_stmt(p, STMT_IMPORT_NAMED, t->line, t->col);
        st->u.import_named.path = mpath;
        st->u.import_named.resolved_mod_id = -1;
        st->u.import_named.sym_count = scnt;
        if (scnt > 0) {
            st->u.import_named.syms = (HkmImportSym *)hkm_arena_alloc(&p->prog->arena, scnt * sizeof(HkmImportSym));
            memcpy(st->u.import_named.syms, stmp, scnt * sizeof(HkmImportSym));
        }
        free(stmp);
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* If */
    if (t->kind == TOK_KW_IF) {
        return parse_if_stmt(p);
    }

    /* Loop: 曼波 (cond) { ... }  OR  曼波 x 在 iter { ... } */
    if (t->kind == TOK_KW_MANBO) {
        advance(p);
        skip_newlines(p);
        /* Check for-in: `曼波 ident 在 expr { ... }` or `曼波 (ident 在 expr) { ... }` */
        if (is_ident_or_kw(cur(p)->kind) && peek(p, 1)->kind == TOK_KW_IN) {
            const char *vname = advance(p)->text;
            advance(p); /* 在 */
            HkmExpr *iter = parse_expr(p);
            skip_newlines(p);
            HkmStmt *st = new_stmt(p, STMT_FOR_IN, t->line, t->col);
            st->u.for_in_s.var_name = vname;
            st->u.for_in_s.iter = iter;
            st->u.for_in_s.body = parse_block(p);
            return st;
        }
        if (cur(p)->kind == TOK_LPAREN && is_ident_or_kw(peek(p, 1)->kind) && peek(p, 2)->kind == TOK_KW_IN) {
            advance(p); /* ( */
            const char *vname = advance(p)->text;
            advance(p); /* 在 */
            HkmExpr *iter = parse_expr(p);
            expect(p, TOK_RPAREN, "曼波循环缺少右括号 ) 喵！");
            skip_newlines(p);
            HkmStmt *st = new_stmt(p, STMT_FOR_IN, t->line, t->col);
            st->u.for_in_s.var_name = vname;
            st->u.for_in_s.iter = iter;
            st->u.for_in_s.body = parse_block(p);
            return st;
        }
        HkmExpr *cond = parse_expr(p);
        skip_newlines(p);
        HkmStmt *st = new_stmt(p, STMT_WHILE, t->line, t->col);
        st->u.while_s.cond = cond;
        st->u.while_s.body = parse_block(p);
        return st;
    }

    /* Return: 我去吃饭了 [expr] 喵 */
    if (t->kind == TOK_KW_RETURN) {
        advance(p);
        HkmStmt *st = new_stmt(p, STMT_RETURN, t->line, t->col);
        HkmTokKind nk = cur(p)->kind;
        if (nk != TOK_KW_MIAO && nk != TOK_SEMI && nk != TOK_NEWLINE &&
            nk != TOK_RBRACE && nk != TOK_EOF) {
            st->u.return_s.value = parse_expr(p);
        }
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* Break / Continue */
    if (t->kind == TOK_KW_BREAK) {
        advance(p);
        HkmStmt *st = new_stmt(p, STMT_BREAK, t->line, t->col);
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }
    if (t->kind == TOK_KW_CONTINUE) {
        advance(p);
        HkmStmt *st = new_stmt(p, STMT_CONTINUE, t->line, t->col);
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* Try / Catch / Finally */
    if (t->kind == TOK_KW_TRY) {
        advance(p);
        HkmStmt *st = new_stmt(p, STMT_TRY, t->line, t->col);
        skip_newlines(p);
        st->u.try_s.try_b = parse_block(p);
        skip_newlines(p);
        if (cur(p)->kind == TOK_KW_CATCH) {
            advance(p);
            st->u.try_s.has_catch = true;
            skip_newlines(p);
            if (cur(p)->kind == TOK_LPAREN) {
                advance(p);
                skip_newlines(p);
                if (is_ident_or_kw(cur(p)->kind)) st->u.try_s.catch_var = advance(p)->text;
                expect(p, TOK_RPAREN, "北美大豆包捕获变量缺少右括号 ) 喵！");
            } else if (is_ident_or_kw(cur(p)->kind)) {
                st->u.try_s.catch_var = advance(p)->text;
            }
            skip_newlines(p);
            st->u.try_s.catch_b = parse_block(p);
        }
        skip_newlines(p);
        if (cur(p)->kind == TOK_KW_FINALLY) {
            advance(p);
            st->u.try_s.has_finally = true;
            skip_newlines(p);
            st->u.try_s.finally_b = parse_block(p);
        }
        return st;
    }

    /* Throw / Panic / Todo / Exit / Reset */
    if (t->kind == TOK_KW_THROW || t->kind == TOK_KW_PANIC ||
        t->kind == TOK_KW_TODO || t->kind == TOK_KW_EXIT || t->kind == TOK_KW_RESET) {
        HkmTokKind kw = advance(p)->kind;
        HkmStmtKind sk = STMT_THROW;
        if (kw == TOK_KW_PANIC) sk = STMT_PANIC;
        else if (kw == TOK_KW_TODO) sk = STMT_TODO;
        else if (kw == TOK_KW_EXIT) sk = STMT_EXIT;
        else if (kw == TOK_KW_RESET) sk = STMT_RESET;

        HkmStmt *st = new_stmt(p, sk, t->line, t->col);
        if (cur(p)->kind == TOK_LPAREN && peek(p, 1)->kind == TOK_RPAREN) {
            advance(p); advance(p);
        } else {
            HkmTokKind nk = cur(p)->kind;
            if (nk != TOK_KW_MIAO && nk != TOK_SEMI && nk != TOK_NEWLINE &&
                nk != TOK_RBRACE && nk != TOK_EOF) {
                st->u.expr_s.value = parse_expr(p);
            }
        }
        st->has_miao = consume_terminator(p, t->line, t->col);
        return st;
    }

    /* Block */
    if (t->kind == TOK_LBRACE) {
        HkmStmt *st = new_stmt(p, STMT_BLOCK, t->line, t->col);
        st->u.block_s = parse_block(p);
        return st;
    }

    /* Expression statement */
    HkmExpr *e = parse_expr(p);
    HkmStmt *st = new_stmt(p, STMT_EXPR, t->line, t->col);
    st->u.expr_s.value = e;
    st->has_miao = consume_terminator(p, t->line, t->col);
    return st;
}

/* ---- Program & Multi-File Module Loader ---- */

HkmProgram *hkm_program_new(bool strict_cat) {
    HkmProgram *prog = (HkmProgram *)calloc(1, sizeof(HkmProgram));
    hkm_arena_init(&prog->arena);
    prog->strict_cat = strict_cat;
    return prog;
}

void hkm_program_free(HkmProgram *prog) {
    if (!prog) return;
    hkm_arena_free(&prog->arena);
    free(prog->mods);
    free(prog);
}

static int find_loaded_mod(HkmProgram *prog, const char *canon_path) {
    for (size_t i = 0; i < prog->mod_count; i++) {
        if (strcmp(prog->mods[i]->path, canon_path) == 0) {
            return prog->mods[i]->id;
        }
    }
    return -1;
}

typedef struct LoadingNode {
    const char *path;
    int id;
    struct LoadingNode *next;
} LoadingNode;

static LoadingNode *g_loading_stack = NULL;

static int find_loading_id(const char *path) {
    for (LoadingNode *n = g_loading_stack; n; n = n->next) {
        if (strcmp(n->path, path) == 0) return n->id;
    }
    return -1;
}

static int g_next_mod_id = 0;

static int load_module_rec(HkmProgram *prog, const char *canon_path) {
    int existing = find_loaded_mod(prog, canon_path);
    if (existing >= 0) return existing;
    int in_prog = find_loading_id(canon_path);
    if (in_prog >= 0) return in_prog;

    size_t src_len = 0;
    char *src = hkm_read_entire_file(canon_path, &src_len);
    if (!src) {
        fprintf(stderr, "🐟 [大肥鱼赛博幻觉] 找不到模块文件：%s\n", canon_path);
        prog->error_count++;
        return -1;
    }

    int my_id = g_next_mod_id++;
    LoadingNode lnode = {canon_path, my_id, g_loading_stack};
    g_loading_stack = &lnode;

    HkmTokList toks;
    bool lex_ok = hkm_lex(&prog->arena, canon_path, src, src_len, &toks);
    free(src);
    if (!lex_ok) prog->error_count += toks.error_count;

    HkmModule *mod = (HkmModule *)hkm_arena_alloc(&prog->arena, sizeof(HkmModule));
    mod->id = my_id;
    mod->path = canon_path;
    mod->dir = dirname_dup(&prog->arena, canon_path);

    Parser parser = {prog, mod, canon_path, &toks, 0, 0};
    size_t cap = 64, cnt = 0;
    HkmStmt **arr = (HkmStmt **)malloc(cap * sizeof(HkmStmt *));
    for (;;) {
        skip_newlines(&parser);
        while (cur(&parser)->kind == TOK_SEMI || cur(&parser)->kind == TOK_KW_MIAO) advance(&parser);
        skip_newlines(&parser);
        if (cur(&parser)->kind == TOK_EOF) break;
        size_t before = parser.pos;
        HkmStmt *st = parse_stmt(&parser);
        if (st) {
            if (cnt >= cap) { cap *= 2; arr = (HkmStmt **)realloc(arr, cap * sizeof(HkmStmt *)); }
            arr[cnt++] = st;
        }
        if (parser.pos == before && cur(&parser)->kind != TOK_EOF) advance(&parser);
    }
    mod->stmts.count = cnt;
    if (cnt > 0) {
        mod->stmts.items = (HkmStmt **)hkm_arena_alloc(&prog->arena, cnt * sizeof(HkmStmt *));
        memcpy(mod->stmts.items, arr, cnt * sizeof(HkmStmt *));
    }
    free(arr);
    free(toks.items);
    mod->error_count = parser.error_count;

    /* Recursively load dependencies (DFS post-order) */
    for (size_t i = 0; i < mod->stmts.count; i++) {
        HkmStmt *st = mod->stmts.items[i];
        if (st->kind == STMT_IMPORT_MOD && st->u.import_mod.is_file) {
            char *dep = resolve_path(&prog->arena, mod->dir, st->u.import_mod.spec);
            st->u.import_mod.resolved_mod_id = load_module_rec(prog, dep);
        } else if (st->kind == STMT_IMPORT_NAMED) {
            char *dep = resolve_path(&prog->arena, mod->dir, st->u.import_named.path);
            st->u.import_named.resolved_mod_id = load_module_rec(prog, dep);
        }
    }

    g_loading_stack = lnode.next;

    /* Append module AFTER its dependencies */
    if (prog->mod_count >= prog->mod_cap) {
        prog->mod_cap = prog->mod_cap ? prog->mod_cap * 2 : 16;
        prog->mods = (HkmModule **)realloc(prog->mods, prog->mod_cap * sizeof(HkmModule *));
    }
    prog->mods[prog->mod_count++] = mod;
    return my_id;
}

int hkm_load_module(HkmProgram *prog, const char *filepath) {
    g_next_mod_id = 0;
    g_loading_stack = NULL;
    char *canon = resolve_path(&prog->arena, ".", filepath);
    return load_module_rec(prog, canon);
}
