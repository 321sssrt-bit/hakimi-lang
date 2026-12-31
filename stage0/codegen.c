#define _XOPEN_SOURCE 700
#include "hakimi.h"
#include "runtime_c.h"

#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

/* ---- Dynamic String Buffer ---- */

typedef struct {
    char  *data;
    size_t len;
    size_t cap;
} SB;

static void sb_reserve(SB *sb, size_t extra) {
    if (sb->len + extra + 1 <= sb->cap) return;
    size_t nc = sb->cap ? sb->cap * 2 : 4096;
    while (nc < sb->len + extra + 1) nc *= 2;
    sb->data = (char *)realloc(sb->data, nc);
    sb->cap = nc;
}

static void sb_puts(SB *sb, const char *s) {
    size_t n = strlen(s);
    sb_reserve(sb, n);
    memcpy(sb->data + sb->len, s, n);
    sb->len += n;
    sb->data[sb->len] = '\0';
}

static void sb_printf(SB *sb, const char *fmt, ...) {
    va_list ap;
    va_start(ap, fmt);
    int n = vsnprintf(NULL, 0, fmt, ap);
    va_end(ap);
    if (n <= 0) return;
    sb_reserve(sb, (size_t)n);
    va_start(ap, fmt);
    vsnprintf(sb->data + sb->len, (size_t)n + 1, fmt, ap);
    va_end(ap);
    sb->len += (size_t)n;
}

static void sb_c_str(SB *sb, const char *data, size_t len) {
    sb_puts(sb, "\"");
    for (size_t i = 0; i < len; i++) {
        unsigned char c = (unsigned char)data[i];
        if (c == '\\') sb_puts(sb, "\\\\");
        else if (c == '"') sb_puts(sb, "\\\"");
        else if (c == '\n') sb_puts(sb, "\\n");
        else if (c == '\r') sb_puts(sb, "\\r");
        else if (c == '\t') sb_puts(sb, "\\t");
        else if (c < 0x20 || c >= 0x7F) sb_printf(sb, "\\%03o", c);
        else { char tmp[2] = {(char)c, '\0'}; sb_puts(sb, tmp); }
    }
    sb_puts(sb, "\"");
}

static void mangle_ident(char *out, size_t cap, const char *name) {
    size_t pos = 0;
    for (const unsigned char *p = (const unsigned char *)name; *p && pos + 5 < cap; p++) {
        if ((*p >= 'a' && *p <= 'z') || (*p >= 'A' && *p <= 'Z') || (*p >= '0' && *p <= '9')) {
            out[pos++] = (char)*p;
        } else if (*p == '_') {
            out[pos++] = '_'; out[pos++] = '_';
        } else {
            static const char hex[] = "0123456789abcdef";
            out[pos++] = '_';
            out[pos++] = hex[*p >> 4];
            out[pos++] = hex[*p & 15];
        }
    }
    out[pos] = '\0';
}

/* ---- C Type System ---- */

typedef enum {
    CT_VAL = 0,  /* HkmVal (boxed tagged 64-bit) */
    CT_I64,      /* int64_t (unboxed 草莓) */
    CT_U8,       /* int64_t masked to 0..255 (字节) */
    CT_PTR,      /* int64_t (raw 闭源指针, bitcast to/from HkmVal) */
    CT_F64,      /* double (unboxed 浮点) */
    CT_BOOL,     /* bool (unboxed 布尔) */
    CT_STR,      /* HkmVal (HkmStr*, unified with CT_VAL) */
    CT_VOID      /* void (空) */
} CType;

static CType hkm_type_to_ct(HkmType t, CType fallback) {
    switch (t.kind) {
        case HKM_TY_I64:   return CT_I64;
        case HKM_TY_U8:    return CT_U8;
        case HKM_TY_PTR:   return CT_PTR;
        case HKM_TY_F64:   return CT_F64;
        case HKM_TY_BOOL:  return CT_BOOL;
        case HKM_TY_STR:   return CT_STR;
        case HKM_TY_VOID:  return CT_VOID;
        case HKM_TY_VAL:   return CT_VAL;
        case HKM_TY_CLASS: return CT_VAL;
        case HKM_TY_AUTO:  return fallback;
    }
    return fallback;
}

static const char *ct_c_name(CType ct) {
    switch (ct) {
        case CT_I64:  return "int64_t";
        case CT_U8:   return "int64_t";
        case CT_PTR:  return "int64_t";
        case CT_F64:  return "double";
        case CT_BOOL: return "bool";
        case CT_VOID: return "void";
        case CT_STR:  return "HkmVal";
        case CT_VAL:  return "HkmVal";
    }
    return "HkmVal";
}

/* ---- Symbol Tables ---- */

typedef enum {
    SYM_VAR,
    SYM_FN,
    SYM_CLASS,
    SYM_MOD_ALIAS,
    SYM_STDLIB_MOD
} SymKind;

typedef struct {
    const char *name;
    SymKind     kind;
    CType       ct;
    int         mod_id;
    const char *orig_name; /* for named imports */
    HkmFnDecl  *fn_decl;
    HkmStmt    *cls_stmt;
    bool        is_pure_int;
    CType       ret_ct;
    CType       param_cts[64];
    size_t      param_count;
} ModSym;

typedef struct {
    int     mod_id;
    ModSym *syms;
    size_t  count;
    size_t  cap;
} ModSymTable;

typedef struct {
    const char *name;
    const char *c_name;
    CType       ct;
    int         depth;
} LocalVar;

typedef struct {
    int      mod_id;
    HkmStmt *stmt;
} ClassReg;

typedef struct {
    int       mod_id;
    HkmExpr  *expr;
} LambdaReg;

typedef struct {
    HkmProgram  *prog;
    ModSymTable *mod_tables; /* indexed by mod_id */
    int          max_mod_id;
    ClassReg    *classes;
    size_t       class_count;
    size_t       class_cap;
    LambdaReg   *lambdas;
    size_t       lambda_count;
    size_t       lambda_cap;

    /* Current emission state */
    SB          *out;
    int          cur_mod_id;
    int          indent;
    int          scope_depth;
    int          try_depth;
    int          tmp_id;
    CType        cur_ret_ct;
    const char  *cur_class_name;
    const char  *cur_base_class;
    LocalVar     locals[2048];
    size_t       local_count;
} CG;

static void add_mod_sym(ModSymTable *t, ModSym s) {
    /* Update existing if same name */
    for (size_t i = 0; i < t->count; i++) {
        if (strcmp(t->syms[i].name, s.name) == 0) {
            t->syms[i] = s;
            return;
        }
    }
    if (t->count >= t->cap) {
        t->cap = t->cap ? t->cap * 2 : 32;
        t->syms = (ModSym *)realloc(t->syms, t->cap * sizeof(ModSym));
    }
    t->syms[t->count++] = s;
}

static ModSym *find_mod_sym(CG *cg, int mod_id, const char *name) {
    if (mod_id < 0 || mod_id > cg->max_mod_id) return NULL;
    ModSymTable *t = &cg->mod_tables[mod_id];
    for (size_t i = 0; i < t->count; i++) {
        if (strcmp(t->syms[i].name, name) == 0) return &t->syms[i];
    }
    return NULL;
}

static ClassReg *find_class_in_mod(CG *cg, int mod_id, const char *name) {
    if (!name) return NULL;
    for (size_t i = 0; i < cg->class_count; i++) {
        if (cg->classes[i].mod_id == mod_id && strcmp(cg->classes[i].stmt->u.class_s.name, name) == 0)
            return &cg->classes[i];
    }
    return NULL;
}

static ClassReg *find_class(CG *cg, const char *name) {
    if (!name) return NULL;
    for (size_t i = 0; i < cg->class_count; i++) {
        if (strcmp(cg->classes[i].stmt->u.class_s.name, name) == 0) return &cg->classes[i];
    }
    return NULL;
}

static HkmType find_class_field_type(CG *cg, const char *cls_name, const char *field_name) {
    const char *cur_c = cls_name;
    while (cur_c) {
        ClassReg *cr = find_class(cg, cur_c);
        if (!cr) break;
        for (size_t i = 0; i < cr->stmt->u.class_s.field_count; i++) {
            if (strcmp(cr->stmt->u.class_s.fields[i].name, field_name) == 0) {
                return cr->stmt->u.class_s.fields[i].type;
            }
        }
        cur_c = cr->stmt->u.class_s.base_name;
    }
    return (HkmType){HKM_TY_AUTO, NULL};
}

static LocalVar *find_local(CG *cg, const char *name) {
    for (size_t i = cg->local_count; i > 0; i--) {
        if (strcmp(cg->locals[i - 1].name, name) == 0) return &cg->locals[i - 1];
    }
    return NULL;
}

static LocalVar *push_local(CG *cg, const char *name, CType ct) {
    if (cg->local_count >= 2048) return &cg->locals[2047];
    LocalVar *v = &cg->locals[cg->local_count++];
    char m[128];
    mangle_ident(m, sizeof(m), name);
    char cname[160];
    snprintf(cname, sizeof(cname), "hl_%d_%s", cg->tmp_id++, m);
    v->name = name;
    v->c_name = hkm_arena_strdup(&cg->prog->arena, cname);
    v->ct = ct;
    v->depth = cg->scope_depth;
    return v;
}

static void pop_scope(CG *cg) {
    while (cg->local_count > 0 && cg->locals[cg->local_count - 1].depth >= cg->scope_depth) {
        cg->local_count--;
    }
}

static void emit_indent(CG *cg) {
    for (int i = 0; i < cg->indent; i++) sb_puts(cg->out, "    ");
}

/* ---- Pure Integer Function Detection (Fast Path for Benchmarks) ---- */

static bool expr_is_pure_int(HkmExpr *e, const char *self_fn) {
    if (!e) return true;
    switch (e->kind) {
        case EXPR_INT:
        case EXPR_BOOL:
        case EXPR_IDENT:
            return true;
        case EXPR_UNARY:
            return (e->u.unary.op == TOK_MINUS || e->u.unary.op == TOK_BANG || e->u.unary.op == TOK_TILDE)
                && expr_is_pure_int(e->u.unary.operand, self_fn);
        case EXPR_BINARY:
            if (e->u.binary.op == TOK_KW_GANFAN) return false;
            return expr_is_pure_int(e->u.binary.left, self_fn) && expr_is_pure_int(e->u.binary.right, self_fn);
        case EXPR_ASSIGN:
            return e->u.assign.target->kind == EXPR_IDENT && expr_is_pure_int(e->u.assign.value, self_fn);
        case EXPR_CALL:
            if (e->u.call.callee->kind == EXPR_IDENT && strcmp(e->u.call.callee->u.ident, self_fn) == 0) {
                for (size_t i = 0; i < e->u.call.arg_count; i++) {
                    if (!expr_is_pure_int(e->u.call.args[i], self_fn)) return false;
                }
                return true;
            }
            return false;
        default:
            return false;
    }
}

static bool stmts_are_pure_int(HkmStmtList list, const char *self_fn) {
    for (size_t i = 0; i < list.count; i++) {
        HkmStmt *s = list.items[i];
        switch (s->kind) {
            case STMT_VAR:
                if (s->u.var_s.type.kind != HKM_TY_AUTO && s->u.var_s.type.kind != HKM_TY_I64 && s->u.var_s.type.kind != HKM_TY_BOOL)
                    return false;
                if (!expr_is_pure_int(s->u.var_s.init, self_fn)) return false;
                break;
            case STMT_IF:
                if (!expr_is_pure_int(s->u.if_s.cond, self_fn)) return false;
                if (!stmts_are_pure_int(s->u.if_s.then_b, self_fn)) return false;
                if (s->u.if_s.has_else && !stmts_are_pure_int(s->u.if_s.else_b, self_fn)) return false;
                break;
            case STMT_WHILE:
                if (!expr_is_pure_int(s->u.while_s.cond, self_fn)) return false;
                if (!stmts_are_pure_int(s->u.while_s.body, self_fn)) return false;
                break;
            case STMT_RETURN:
                if (!expr_is_pure_int(s->u.return_s.value, self_fn)) return false;
                break;
            case STMT_BREAK:
            case STMT_CONTINUE:
                break;
            case STMT_EXPR:
                if (!expr_is_pure_int(s->u.expr_s.value, self_fn)) return false;
                break;
            case STMT_BLOCK:
                if (!stmts_are_pure_int(s->u.block_s, self_fn)) return false;
                break;
            default:
                return false;
        }
    }
    return true;
}

static bool fn_has_any_annotation(HkmFnDecl *fn) {
    if (fn->ret_type.kind != HKM_TY_AUTO) return true;
    for (size_t i = 0; i < fn->param_count; i++) {
        if (fn->params[i].type.kind != HKM_TY_AUTO) return true;
    }
    return false;
}

/* ---- Lambda Collector ---- */

static void collect_lambdas_expr(CG *cg, int mod_id, HkmExpr *e);
static void collect_lambdas_stmts(CG *cg, int mod_id, HkmStmtList list);

static void collect_lambdas_expr(CG *cg, int mod_id, HkmExpr *e) {
    if (!e) return;
    switch (e->kind) {
        case EXPR_LAMBDA:
            if (cg->lambda_count >= cg->lambda_cap) {
                cg->lambda_cap = cg->lambda_cap ? cg->lambda_cap * 2 : 16;
                cg->lambdas = (LambdaReg *)realloc(cg->lambdas, cg->lambda_cap * sizeof(LambdaReg));
            }
            cg->lambdas[cg->lambda_count++] = (LambdaReg){mod_id, e};
            if (e->u.lambda.is_block) collect_lambdas_stmts(cg, mod_id, e->u.lambda.body_stmts);
            else collect_lambdas_expr(cg, mod_id, e->u.lambda.body_expr);
            break;
        case EXPR_UNARY: collect_lambdas_expr(cg, mod_id, e->u.unary.operand); break;
        case EXPR_BINARY:
            collect_lambdas_expr(cg, mod_id, e->u.binary.left);
            collect_lambdas_expr(cg, mod_id, e->u.binary.right);
            break;
        case EXPR_ASSIGN:
            collect_lambdas_expr(cg, mod_id, e->u.assign.target);
            collect_lambdas_expr(cg, mod_id, e->u.assign.value);
            break;
        case EXPR_CALL:
            collect_lambdas_expr(cg, mod_id, e->u.call.callee);
            for (size_t i = 0; i < e->u.call.arg_count; i++) collect_lambdas_expr(cg, mod_id, e->u.call.args[i]);
            break;
        case EXPR_NEW:
            for (size_t i = 0; i < e->u.new_e.arg_count; i++) collect_lambdas_expr(cg, mod_id, e->u.new_e.args[i]);
            break;
        case EXPR_MEMBER: collect_lambdas_expr(cg, mod_id, e->u.member.object); break;
        case EXPR_INDEX:
            collect_lambdas_expr(cg, mod_id, e->u.index.object);
            collect_lambdas_expr(cg, mod_id, e->u.index.index);
            break;
        case EXPR_LIST:
            for (size_t i = 0; i < e->u.list.count; i++) collect_lambdas_expr(cg, mod_id, e->u.list.elems[i]);
            break;
        case EXPR_OBJECT:
            for (size_t i = 0; i < e->u.obj.count; i++) collect_lambdas_expr(cg, mod_id, e->u.obj.entries[i].value);
            break;
        case EXPR_TYPEOF: collect_lambdas_expr(cg, mod_id, e->u.typeof_e.operand); break;
        case EXPR_INSTANCEOF: collect_lambdas_expr(cg, mod_id, e->u.instanceof_e.left); break;
        default: break;
    }
}

static void collect_lambdas_stmts(CG *cg, int mod_id, HkmStmtList list) {
    for (size_t i = 0; i < list.count; i++) {
        HkmStmt *s = list.items[i];
        switch (s->kind) {
            case STMT_VAR: collect_lambdas_expr(cg, mod_id, s->u.var_s.init); break;
            case STMT_FN: collect_lambdas_stmts(cg, mod_id, s->u.fn_s.body); break;
            case STMT_CLASS:
                for (size_t f = 0; f < s->u.class_s.field_count; f++) collect_lambdas_expr(cg, mod_id, s->u.class_s.fields[f].init);
                for (size_t m = 0; m < s->u.class_s.method_count; m++) collect_lambdas_stmts(cg, mod_id, s->u.class_s.methods[m].body);
                break;
            case STMT_IF:
                collect_lambdas_expr(cg, mod_id, s->u.if_s.cond);
                collect_lambdas_stmts(cg, mod_id, s->u.if_s.then_b);
                if (s->u.if_s.has_else) collect_lambdas_stmts(cg, mod_id, s->u.if_s.else_b);
                break;
            case STMT_WHILE:
                collect_lambdas_expr(cg, mod_id, s->u.while_s.cond);
                collect_lambdas_stmts(cg, mod_id, s->u.while_s.body);
                break;
            case STMT_FOR_IN:
                collect_lambdas_expr(cg, mod_id, s->u.for_in_s.iter);
                collect_lambdas_stmts(cg, mod_id, s->u.for_in_s.body);
                break;
            case STMT_RETURN: collect_lambdas_expr(cg, mod_id, s->u.return_s.value); break;
            case STMT_TRY:
                collect_lambdas_stmts(cg, mod_id, s->u.try_s.try_b);
                if (s->u.try_s.has_catch) collect_lambdas_stmts(cg, mod_id, s->u.try_s.catch_b);
                if (s->u.try_s.has_finally) collect_lambdas_stmts(cg, mod_id, s->u.try_s.finally_b);
                break;
            case STMT_THROW: case STMT_PANIC: case STMT_TODO: case STMT_EXIT: case STMT_EXPR:
                collect_lambdas_expr(cg, mod_id, s->u.expr_s.value);
                break;
            case STMT_BLOCK: collect_lambdas_stmts(cg, mod_id, s->u.block_s); break;
            default: break;
        }
    }
}

/* ---- Builtin Lookup ---- */

static const char *lookup_builtin_c(const char *name) {
    if (strcmp(name, "大白饭") == 0)   return "hkm_bi_print";
    if (strcmp(name, "豆包") == 0)     return "hkm_bi_input";
    if (strcmp(name, "胖宝宝") == 0)   return "hkm_bi_len";
    if (strcmp(name, "大狗叫") == 0)   return "hkm_bi_shout";
    if (strcmp(name, "DeepSleep") == 0) return "hkm_bi_sleep";
    if (strcmp(name, "打窝") == 0)     return "hkm_bi_push";
    if (strcmp(name, "蒸馏") == 0)     return "hkm_bi_distill";
    if (strcmp(name, "降智") == 0)     return "hkm_bi_trunc";
    if (strcmp(name, "赛博算命") == 0) return "hkm_bi_fortune";
    if (strcmp(name, "范围") == 0)     return "hkm_bi_range";
    if (strcmp(name, "数字") == 0)     return "hkm_bi_num";
    if (strcmp(name, "文字") == 0)     return "hkm_bi_str";
    return NULL;
}

/* ---- Expression Emission (returns resulting CType) ---- */

typedef struct {
    char *code;
    CType ct;
} ExprRes;

static ExprRes emit_expr(CG *cg, HkmExpr *e);
static void emit_stmt(CG *cg, HkmStmt *s);
static void emit_stmts(CG *cg, HkmStmtList list);

static char *coerce_code(const char *expr_c, CType from, CType to) {
    SB sb = {0};
    if (from == to || (from == CT_STR && to == CT_VAL) || (from == CT_VAL && to == CT_STR) ||
        (from == CT_I64 && to == CT_PTR) || (from == CT_PTR && to == CT_I64) ||
        (from == CT_U8 && (to == CT_I64 || to == CT_PTR))) {
        sb_puts(&sb, expr_c);
        return sb.data;
    }
    if (to == CT_VOID) {
        sb_printf(&sb, "((void)(%s))", expr_c);
        return sb.data;
    }
    if (from == CT_VOID) {
        if (to == CT_VAL || to == CT_STR) sb_printf(&sb, "((%s), HKM_NULL)", expr_c);
        else if (to == CT_BOOL) sb_printf(&sb, "((%s), false)", expr_c);
        else if (to == CT_F64) sb_printf(&sb, "((%s), 0.0)", expr_c);
        else sb_printf(&sb, "((%s), (int64_t)0)", expr_c);
        return sb.data;
    }
    if (to == CT_U8) {
        if (from == CT_VAL || from == CT_STR) sb_printf(&sb, "(hkm_unbox_int(%s) & 0xFFLL)", expr_c);
        else sb_printf(&sb, "(((int64_t)(%s)) & 0xFFLL)", expr_c);
        return sb.data;
    }
    if (to == CT_VAL || to == CT_STR) {
        if (from == CT_I64 || from == CT_U8) sb_printf(&sb, "hkm_box_int(%s)", expr_c);
        else if (from == CT_PTR) sb_printf(&sb, "((HkmVal)(%s))", expr_c);
        else if (from == CT_BOOL) sb_printf(&sb, "hkm_box_bool(%s)", expr_c);
        else if (from == CT_F64) sb_printf(&sb, "hkm_box_float(%s)", expr_c);
        else sb_puts(&sb, expr_c);
        return sb.data;
    }
    if (to == CT_PTR) {
        if (from == CT_VAL || from == CT_STR) {
            sb_printf(&sb, "(hkm_is_int(%s) ? hkm_as_int(%s) : (int64_t)(%s))", expr_c, expr_c, expr_c);
        } else {
            sb_printf(&sb, "((int64_t)(%s))", expr_c);
        }
        return sb.data;
    }
    if (to == CT_I64) {
        if (from == CT_VAL || from == CT_STR) sb_printf(&sb, "hkm_unbox_int(%s)", expr_c);
        else if (from == CT_F64) sb_printf(&sb, "((int64_t)(%s))", expr_c);
        else if (from == CT_BOOL) sb_printf(&sb, "((int64_t)(%s))", expr_c);
        else sb_puts(&sb, expr_c);
        return sb.data;
    }
    if (to == CT_F64) {
        if (from == CT_VAL || from == CT_STR) sb_printf(&sb, "hkm_unbox_float(%s)", expr_c);
        else sb_printf(&sb, "((double)(%s))", expr_c);
        return sb.data;
    }
    if (to == CT_BOOL) {
        if (from == CT_VAL || from == CT_STR) sb_printf(&sb, "hkm_truthy(%s)", expr_c);
        else sb_printf(&sb, "((%s) != 0)", expr_c);
        return sb.data;
    }
    sb_puts(&sb, expr_c);
    return sb.data;
}

static char *emit_expr_as(CG *cg, HkmExpr *e, CType to) {
    ExprRes r = emit_expr(cg, e);
    char *c = coerce_code(r.code, r.ct, to);
    free(r.code);
    return c;
}

static bool try_emit_intrinsic(CG *cg, const char *name, HkmExpr **args, size_t argc, ExprRes *out) {
    SB sb = {0};
    if (strcmp(name, "奥特曼直连") == 0) {
        sb_puts(&sb, "hkm_syscall(");
        for (int i = 0; i < 7; i++) {
            if (i > 0) sb_puts(&sb, ", ");
            if ((size_t)i < argc) {
                ExprRes r = emit_expr(cg, args[i]);
                char *c = (r.ct == CT_PTR || r.ct == CT_I64) ? strdup(r.code) : coerce_code(r.code, r.ct, CT_I64);
                sb_puts(&sb, c); free(c); free(r.code);
            } else {
                sb_puts(&sb, "0");
            }
        }
        sb_puts(&sb, ")");
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "闭源内存") == 0) {
        char *sz = argc >= 1 ? emit_expr_as(cg, args[0], CT_I64) : strdup("16");
        sb_printf(&sb, "hkm_raw_alloc(%s)", sz);
        free(sz);
        *out = (ExprRes){sb.data, CT_PTR};
        return true;
    }
    if (strcmp(name, "读字节") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "((int64_t)(*(const uint8_t *)((uintptr_t)(%s) + (size_t)(%s))))", ptr, off);
        free(ptr); free(off);
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "写字节") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 3 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        char *val = argc >= 3 ? emit_expr_as(cg, args[2], CT_I64) : (argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0"));
        sb_printf(&sb, "((void)(*(uint8_t *)((uintptr_t)(%s) + (size_t)(%s)) = (uint8_t)(%s)))", ptr, off, val);
        free(ptr); free(off); free(val);
        *out = (ExprRes){sb.data, CT_VOID};
        return true;
    }
    if (strcmp(name, "读32") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "((int64_t)(*(const uint32_t *)((uintptr_t)(%s) + (size_t)(%s))))", ptr, off);
        free(ptr); free(off);
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "写32") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 3 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        char *val = argc >= 3 ? emit_expr_as(cg, args[2], CT_I64) : (argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0"));
        sb_printf(&sb, "((void)(*(uint32_t *)((uintptr_t)(%s) + (size_t)(%s)) = (uint32_t)(%s)))", ptr, off, val);
        free(ptr); free(off); free(val);
        *out = (ExprRes){sb.data, CT_VOID};
        return true;
    }
    if (strcmp(name, "读整数") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "(*(const int64_t *)((uintptr_t)(%s) + (size_t)(%s)))", ptr, off);
        free(ptr); free(off);
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "写整数") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *off = argc >= 3 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        char *val = argc >= 3 ? emit_expr_as(cg, args[2], CT_I64) : (argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0"));
        sb_printf(&sb, "((void)(*(int64_t *)((uintptr_t)(%s) + (size_t)(%s)) = (int64_t)(%s)))", ptr, off, val);
        free(ptr); free(off); free(val);
        *out = (ExprRes){sb.data, CT_VOID};
        return true;
    }
    if (strcmp(name, "复制内存") == 0) {
        char *dst = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *src = argc >= 2 ? emit_expr_as(cg, args[1], CT_PTR) : strdup("0");
        char *len = argc >= 3 ? emit_expr_as(cg, args[2], CT_I64) : strdup("0");
        sb_printf(&sb, "((void)memmove((void *)(uintptr_t)(%s), (const void *)(uintptr_t)(%s), (size_t)(%s)))", dst, src, len);
        free(dst); free(src); free(len);
        *out = (ExprRes){sb.data, CT_VOID};
        return true;
    }
    if (strcmp(name, "取地址") == 0) {
        if (argc < 1) { sb_puts(&sb, "(int64_t)0"); *out = (ExprRes){sb.data, CT_PTR}; return true; }
        ExprRes r = emit_expr(cg, args[0]);
        if (r.ct == CT_PTR || r.ct == CT_I64) sb_printf(&sb, "((int64_t)(%s))", r.code);
        else sb_printf(&sb, "hkm_str_addr(%s)", r.code);
        free(r.code);
        *out = (ExprRes){sb.data, CT_PTR};
        return true;
    }
    if (strcmp(name, "文字字节长") == 0) {
        char *s = argc >= 1 ? emit_expr_as(cg, args[0], CT_VAL) : strdup("HKM_NULL");
        sb_printf(&sb, "hkm_str_bytelen(%s)", s);
        free(s);
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "从内存造文字") == 0) {
        char *ptr = argc >= 1 ? emit_expr_as(cg, args[0], CT_PTR) : strdup("0");
        char *len = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "hkm_str_new((const char *)(uintptr_t)(%s), (%s))", ptr, len);
        free(ptr); free(len);
        *out = (ExprRes){sb.data, CT_STR};
        return true;
    }
    if (strcmp(name, "无符号大于") == 0) {
        char *a = argc >= 1 ? emit_expr_as(cg, args[0], CT_I64) : strdup("0");
        char *b = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "((uint64_t)(%s) > (uint64_t)(%s))", a, b);
        free(a); free(b);
        *out = (ExprRes){sb.data, CT_BOOL};
        return true;
    }
    if (strcmp(name, "无符号右移") == 0) {
        char *a = argc >= 1 ? emit_expr_as(cg, args[0], CT_I64) : strdup("0");
        char *b = argc >= 2 ? emit_expr_as(cg, args[1], CT_I64) : strdup("0");
        sb_printf(&sb, "((int64_t)((uint64_t)(%s) >> ((%s) & 63)))", a, b);
        free(a); free(b);
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "启动参数个数") == 0) {
        sb_puts(&sb, "((int64_t)_hkm_argc)");
        *out = (ExprRes){sb.data, CT_I64};
        return true;
    }
    if (strcmp(name, "启动参数") == 0) {
        char *idx = argc >= 1 ? emit_expr_as(cg, args[0], CT_I64) : strdup("0");
        sb_printf(&sb, "(((%s) >= 0 && (%s) < _hkm_argc) ? hkm_str_c(_hkm_argv[(%s)]) : hkm_str_c(\"\"))", idx, idx, idx);
        free(idx);
        *out = (ExprRes){sb.data, CT_STR};
        return true;
    }
    return false;
}

static ExprRes emit_direct_fn_call(CG *cg, ModSym *sym, HkmExpr **args, size_t argc) {
    SB sb = {0};
    char m[128];
    mangle_ident(m, sizeof(m), sym->orig_name ? sym->orig_name : sym->name);
    sb_printf(&sb, "hf_%d_%s(", sym->mod_id, m);
    for (size_t i = 0; i < sym->param_count; i++) {
        if (i > 0) sb_puts(&sb, ", ");
        if (i < argc) {
            char *ac = emit_expr_as(cg, args[i], sym->param_cts[i]);
            sb_puts(&sb, ac);
            free(ac);
        } else {
            if (sym->param_cts[i] == CT_VAL || sym->param_cts[i] == CT_STR) sb_puts(&sb, "HKM_NULL");
            else if (sym->param_cts[i] == CT_BOOL) sb_puts(&sb, "false");
            else if (sym->param_cts[i] == CT_F64) sb_puts(&sb, "0.0");
            else sb_puts(&sb, "0");
        }
    }
    sb_puts(&sb, ")");
    return (ExprRes){sb.data, sym->ret_ct};
}

static ExprRes emit_varargs_call(CG *cg, const char *c_callee_fn, const char *self_c, HkmExpr **args, size_t argc) {
    SB sb = {0};
    if (argc == 0) {
        sb_printf(&sb, "%s(%s, 0, NULL)", c_callee_fn, self_c);
    } else {
        sb_printf(&sb, "%s(%s, %d, (HkmVal[]){", c_callee_fn, self_c, (int)argc);
        for (size_t i = 0; i < argc; i++) {
            if (i > 0) sb_puts(&sb, ", ");
            char *ac = emit_expr_as(cg, args[i], CT_VAL);
            sb_puts(&sb, ac);
            free(ac);
        }
        sb_puts(&sb, "})");
    }
    return (ExprRes){sb.data, CT_VAL};
}

static ExprRes emit_expr(CG *cg, HkmExpr *e) {
    SB sb = {0};
    if (!e) { sb_puts(&sb, "HKM_NULL"); return (ExprRes){sb.data, CT_VAL}; }

    switch (e->kind) {
        case EXPR_INT:
            sb_printf(&sb, "((int64_t)%lldLL)", (long long)e->u.int_val);
            return (ExprRes){sb.data, CT_I64};

        case EXPR_FLOAT:
            sb_printf(&sb, "((double)%.17g)", e->u.float_val);
            return (ExprRes){sb.data, CT_F64};

        case EXPR_STR:
            sb_puts(&sb, "hkm_str_new(");
            sb_c_str(&sb, e->u.str_val.data, e->u.str_val.len);
            sb_printf(&sb, ", %lldLL)", (long long)e->u.str_val.len);
            return (ExprRes){sb.data, CT_STR};

        case EXPR_BOOL:
            sb_puts(&sb, e->u.bool_val ? "true" : "false");
            return (ExprRes){sb.data, CT_BOOL};

        case EXPR_NULL:
            sb_puts(&sb, "HKM_NULL");
            return (ExprRes){sb.data, CT_VAL};

        case EXPR_THIS:
            sb_puts(&sb, "hkm_this");
            return (ExprRes){sb.data, CT_VAL};

        case EXPR_SUPER:
            sb_puts(&sb, "hkm_this");
            return (ExprRes){sb.data, CT_VAL};

        case EXPR_IDENT: {
            LocalVar *lv = find_local(cg, e->u.ident);
            if (lv) {
                sb_puts(&sb, lv->c_name);
                return (ExprRes){sb.data, lv->ct};
            }
            ModSym *ms = find_mod_sym(cg, cg->cur_mod_id, e->u.ident);
            if (ms) {
                char m[128];
                mangle_ident(m, sizeof(m), ms->orig_name ? ms->orig_name : ms->name);
                if (ms->kind == SYM_VAR || ms->kind == SYM_STDLIB_MOD) {
                    sb_printf(&sb, "hv_%d_%s", ms->mod_id, m);
                    return (ExprRes){sb.data, ms->ct};
                }
                if (ms->kind == SYM_FN) {
                    sb_printf(&sb, "hkm_fn_new(hw_%d_%s, ", ms->mod_id, m);
                    sb_c_str(&sb, ms->name, strlen(ms->name));
                    sb_puts(&sb, ")");
                    return (ExprRes){sb.data, CT_VAL};
                }
            }
            const char *bi = lookup_builtin_c(e->u.ident);
            if (bi) {
                sb_printf(&sb, "hkm_fn_new(%s, ", bi);
                sb_c_str(&sb, e->u.ident, strlen(e->u.ident));
                sb_puts(&sb, ")");
                return (ExprRes){sb.data, CT_VAL};
            }
            sb_puts(&sb, "HKM_NULL");
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_UNARY: {
            ExprRes op = emit_expr(cg, e->u.unary.operand);
            if (e->u.unary.op == TOK_MINUS) {
                if (op.ct == CT_I64 || op.ct == CT_U8 || op.ct == CT_PTR) {
                    sb_printf(&sb, "(-(%s))", op.code); free(op.code);
                    return (ExprRes){sb.data, CT_I64};
                }
                if (op.ct == CT_F64) {
                    sb_printf(&sb, "(-(%s))", op.code); free(op.code);
                    return (ExprRes){sb.data, CT_F64};
                }
                char *v = coerce_code(op.code, op.ct, CT_VAL);
                sb_printf(&sb, "hkm_sub(hkm_box_int(0), %s)", v);
                free(v); free(op.code);
                return (ExprRes){sb.data, CT_VAL};
            }
            if (e->u.unary.op == TOK_TILDE) {
                char *i = coerce_code(op.code, op.ct, CT_I64);
                sb_printf(&sb, "(~(%s))", i);
                free(i); free(op.code);
                return (ExprRes){sb.data, CT_I64};
            }
            if (e->u.unary.op == TOK_BANG) {
                char *b = coerce_code(op.code, op.ct, CT_BOOL);
                sb_printf(&sb, "(!(%s))", b);
                free(b); free(op.code);
                return (ExprRes){sb.data, CT_BOOL};
            }
            if (e->u.unary.op == TOK_KW_ANTIGRAVITY) {
                if (op.ct == CT_BOOL) {
                    sb_printf(&sb, "(!(%s))", op.code); free(op.code);
                    return (ExprRes){sb.data, CT_BOOL};
                }
                char *v = coerce_code(op.code, op.ct, CT_VAL);
                sb_printf(&sb, "hkm_antigravity(%s)", v);
                free(v); free(op.code);
                return (ExprRes){sb.data, CT_VAL};
            }
            /* 外包 (spawn) — execute synchronously in Stage-0 */
            return op;
        }

        case EXPR_TYPEOF: {
            char *v = emit_expr_as(cg, e->u.typeof_e.operand, CT_VAL);
            sb_printf(&sb, "hkm_typeof(%s)", v);
            free(v);
            return (ExprRes){sb.data, CT_STR};
        }

        case EXPR_INSTANCEOF: {
            char *v = emit_expr_as(cg, e->u.instanceof_e.left, CT_VAL);
            sb_printf(&sb, "hkm_instanceof(%s, ", v);
            sb_c_str(&sb, e->u.instanceof_e.class_name, strlen(e->u.instanceof_e.class_name));
            sb_puts(&sb, ")");
            free(v);
            return (ExprRes){sb.data, CT_BOOL};
        }

        case EXPR_BINARY: {
            HkmTokKind op = e->u.binary.op;
            if (op == TOK_KW_AND || op == TOK_KW_OR) {
                ExprRes l = emit_expr(cg, e->u.binary.left);
                ExprRes r = emit_expr(cg, e->u.binary.right);
                if (l.ct == CT_BOOL && r.ct == CT_BOOL) {
                    sb_printf(&sb, "((%s) %s (%s))", l.code, op == TOK_KW_AND ? "&&" : "||", r.code);
                    free(l.code); free(r.code);
                    return (ExprRes){sb.data, CT_BOOL};
                }
                char *lv = coerce_code(l.code, l.ct, CT_VAL);
                char *rv = coerce_code(r.code, r.ct, CT_VAL);
                if (op == TOK_KW_OR) {
                    sb_printf(&sb, "({ HkmVal _lv = (%s); hkm_truthy(_lv) ? _lv : (%s); })", lv, rv);
                } else {
                    sb_printf(&sb, "({ HkmVal _lv = (%s); hkm_truthy(_lv) ? (%s) : _lv; })", lv, rv);
                }
                free(lv); free(rv); free(l.code); free(r.code);
                return (ExprRes){sb.data, CT_VAL};
            }
            if (op == TOK_KW_GANFAN) {
                char *lc = emit_expr_as(cg, e->u.binary.left, CT_VAL);
                char *rc = emit_expr_as(cg, e->u.binary.right, CT_VAL);
                sb_printf(&sb, "hkm_ganfan(%s, %s)", lc, rc);
                free(lc); free(rc);
                return (ExprRes){sb.data, CT_VAL};
            }
            if (op == TOK_AMP || op == TOK_PIPE || op == TOK_CARET ||
                op == TOK_SHL || op == TOK_SHR || op == TOK_USHR) {
                char *lc = emit_expr_as(cg, e->u.binary.left, CT_I64);
                char *rc = emit_expr_as(cg, e->u.binary.right, CT_I64);
                if (op == TOK_SHL) sb_printf(&sb, "((int64_t)((uint64_t)(%s) << ((%s) & 63)))", lc, rc);
                else if (op == TOK_USHR) sb_printf(&sb, "((int64_t)((uint64_t)(%s) >> ((%s) & 63)))", lc, rc);
                else if (op == TOK_SHR) sb_printf(&sb, "((%s) >> ((%s) & 63))", lc, rc);
                else if (op == TOK_AMP) sb_printf(&sb, "((%s) & (%s))", lc, rc);
                else if (op == TOK_PIPE) sb_printf(&sb, "((%s) | (%s))", lc, rc);
                else sb_printf(&sb, "((%s) ^ (%s))", lc, rc);
                free(lc); free(rc);
                return (ExprRes){sb.data, CT_I64};
            }

            ExprRes l = emit_expr(cg, e->u.binary.left);
            ExprRes r = emit_expr(cg, e->u.binary.right);
            bool l_int = (l.ct == CT_I64 || l.ct == CT_U8 || l.ct == CT_PTR);
            bool r_int = (r.ct == CT_I64 || r.ct == CT_U8 || r.ct == CT_PTR);
            bool l_num = (l_int || l.ct == CT_F64);
            bool r_num = (r_int || r.ct == CT_F64);

            /* Equality & Comparison */
            if (op == TOK_EQEQ || op == TOK_NE) {
                if (l_int && r_int) {
                    sb_printf(&sb, "((%s) %s (%s))", l.code, op == TOK_EQEQ ? "==" : "!=", r.code);
                } else if (l.ct == CT_BOOL && r.ct == CT_BOOL) {
                    sb_printf(&sb, "((%s) %s (%s))", l.code, op == TOK_EQEQ ? "==" : "!=", r.code);
                } else if (l_num && r_num) {
                    sb_printf(&sb, "((double)(%s) %s (double)(%s))", l.code, op == TOK_EQEQ ? "==" : "!=", r.code);
                } else {
                    char *lv = coerce_code(l.code, l.ct, CT_VAL);
                    char *rv = coerce_code(r.code, r.ct, CT_VAL);
                    sb_printf(&sb, "(%shkm_eq(%s, %s))", op == TOK_NE ? "!" : "", lv, rv);
                    free(lv); free(rv);
                }
                free(l.code); free(r.code);
                return (ExprRes){sb.data, CT_BOOL};
            }
            if (op == TOK_LT || op == TOK_LE || op == TOK_GT || op == TOK_GE) {
                const char *cop = op == TOK_LT ? "<" : (op == TOK_LE ? "<=" : (op == TOK_GT ? ">" : ">="));
                if (l_int && r_int) {
                    sb_printf(&sb, "((%s) %s (%s))", l.code, cop, r.code);
                } else if (l_num && r_num) {
                    sb_printf(&sb, "((double)(%s) %s (double)(%s))", l.code, cop, r.code);
                } else {
                    char *lv = coerce_code(l.code, l.ct, CT_VAL);
                    char *rv = coerce_code(r.code, r.ct, CT_VAL);
                    sb_printf(&sb, "(hkm_cmp(%s, %s) %s 0)", lv, rv, cop);
                    free(lv); free(rv);
                }
                free(l.code); free(r.code);
                return (ExprRes){sb.data, CT_BOOL};
            }

            /* Arithmetic */
            if (l_int && r_int) {
                if (op == TOK_PLUS) sb_printf(&sb, "((%s) + (%s))", l.code, r.code);
                else if (op == TOK_MINUS) sb_printf(&sb, "((%s) - (%s))", l.code, r.code);
                else if (op == TOK_STAR) sb_printf(&sb, "((%s) * (%s))", l.code, r.code);
                else if (op == TOK_SLASH) {
                    if (e->u.binary.right->kind == EXPR_INT && e->u.binary.right->u.int_val != 0)
                        sb_printf(&sb, "((%s) / (%s))", l.code, r.code);
                    else sb_printf(&sb, "hkm_i64_div(%s, %s)", l.code, r.code);
                } else if (op == TOK_PERCENT) {
                    if (e->u.binary.right->kind == EXPR_INT && e->u.binary.right->u.int_val != 0)
                        sb_printf(&sb, "((%s) %% (%s))", l.code, r.code);
                    else sb_printf(&sb, "hkm_i64_mod(%s, %s)", l.code, r.code);
                }
                CType rct = (l.ct == CT_PTR || r.ct == CT_PTR) ? CT_PTR : CT_I64;
                free(l.code); free(r.code);
                return (ExprRes){sb.data, rct};
            }
            if (l_num && r_num) {
                if (op == TOK_PLUS) sb_printf(&sb, "((double)(%s) + (double)(%s))", l.code, r.code);
                else if (op == TOK_MINUS) sb_printf(&sb, "((double)(%s) - (double)(%s))", l.code, r.code);
                else if (op == TOK_STAR) sb_printf(&sb, "((double)(%s) * (double)(%s))", l.code, r.code);
                else if (op == TOK_SLASH) sb_printf(&sb, "((double)(%s) / (double)(%s))", l.code, r.code);
                else sb_printf(&sb, "fmod((double)(%s), (double)(%s))", l.code, r.code);
                free(l.code); free(r.code);
                return (ExprRes){sb.data, CT_F64};
            }

            char *lv = coerce_code(l.code, l.ct, CT_VAL);
            char *rv = coerce_code(r.code, r.ct, CT_VAL);
            const char *fn = op == TOK_PLUS ? "hkm_add" : (op == TOK_MINUS ? "hkm_sub" :
                             (op == TOK_STAR ? "hkm_mul" : (op == TOK_SLASH ? "hkm_div" : "hkm_mod")));
            sb_printf(&sb, "%s(%s, %s)", fn, lv, rv);
            free(lv); free(rv); free(l.code); free(r.code);
            return (ExprRes){sb.data, (op == TOK_PLUS && (l.ct == CT_STR || r.ct == CT_STR)) ? CT_STR : CT_VAL};
        }

        case EXPR_ASSIGN: {
            HkmExpr *tgt = e->u.assign.target;
            HkmTokKind op = e->u.assign.op;
            HkmExpr *val_e = e->u.assign.value;
            /* Desugar compound assignment += -= *= /= %= */
            HkmExpr bin_tmp;
            if (op != TOK_EQ) {
                bin_tmp.kind = EXPR_BINARY;
                bin_tmp.line = e->line; bin_tmp.col = e->col;
                bin_tmp.u.binary.op = op == TOK_PLUSEQ ? TOK_PLUS :
                                      (op == TOK_MINUSEQ ? TOK_MINUS :
                                      (op == TOK_STAREQ ? TOK_STAR :
                                      (op == TOK_SLASHEQ ? TOK_SLASH : TOK_PERCENT)));
                bin_tmp.u.binary.left = tgt;
                bin_tmp.u.binary.right = val_e;
                val_e = &bin_tmp;
            }
            if (tgt->kind == EXPR_IDENT) {
                LocalVar *lv = find_local(cg, tgt->u.ident);
                if (lv) {
                    char *vc = emit_expr_as(cg, val_e, lv->ct);
                    sb_printf(&sb, "(%s = %s)", lv->c_name, vc);
                    free(vc);
                    return (ExprRes){sb.data, lv->ct};
                }
                ModSym *ms = find_mod_sym(cg, cg->cur_mod_id, tgt->u.ident);
                if (ms && ms->kind == SYM_VAR) {
                    char m[128]; mangle_ident(m, sizeof(m), ms->orig_name ? ms->orig_name : ms->name);
                    char *vc = emit_expr_as(cg, val_e, ms->ct);
                    sb_printf(&sb, "(hv_%d_%s = %s)", ms->mod_id, m, vc);
                    free(vc);
                    return (ExprRes){sb.data, ms->ct};
                }
            }
            if (tgt->kind == EXPR_MEMBER) {
                char *oc = emit_expr_as(cg, tgt->u.member.object, CT_VAL);
                char *vc = NULL;
                if (tgt->u.member.object->kind == EXPR_THIS && cg->cur_class_name) {
                    HkmType fty = find_class_field_type(cg, cg->cur_class_name, tgt->u.member.prop);
                    if (fty.kind == HKM_TY_U8) {
                        char *u = emit_expr_as(cg, val_e, CT_U8);
                        vc = coerce_code(u, CT_U8, CT_VAL);
                        free(u);
                    }
                }
                if (!vc) vc = emit_expr_as(cg, val_e, CT_VAL);
                sb_printf(&sb, "(hkm_set_prop(%s, ", oc);
                sb_c_str(&sb, tgt->u.member.prop, strlen(tgt->u.member.prop));
                sb_printf(&sb, ", %s), HKM_NULL)", vc);
                free(oc); free(vc);
                return (ExprRes){sb.data, CT_VAL};
            }
            if (tgt->kind == EXPR_INDEX) {
                char *oc = emit_expr_as(cg, tgt->u.index.object, CT_VAL);
                char *ic = emit_expr_as(cg, tgt->u.index.index, CT_VAL);
                char *vc = emit_expr_as(cg, val_e, CT_VAL);
                sb_printf(&sb, "(hkm_set_index(%s, %s, %s), HKM_NULL)", oc, ic, vc);
                free(oc); free(ic); free(vc);
                return (ExprRes){sb.data, CT_VAL};
            }
            sb_puts(&sb, "HKM_NULL");
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_CALL: {
            HkmExpr *cal = e->u.call.callee;
            /* 1. Super constructor call: 超类(args...) */
            if (cal->kind == EXPR_SUPER && cg->cur_base_class) {
                ClassReg *base = find_class(cg, cg->cur_base_class);
                if (base) {
                    char mc[128], mm[128];
                    mangle_ident(mc, sizeof(mc), base->stmt->u.class_s.name);
                    mangle_ident(mm, sizeof(mm), "初始化");
                    char fnname[320];
                    snprintf(fnname, sizeof(fnname), "hcw_%d_%s_%s", base->mod_id, mc, mm);
                    return emit_varargs_call(cg, fnname, "hkm_this", e->u.call.args, e->u.call.arg_count);
                }
            }
            /* 2. Super method call: 超类.method(args...) */
            if (cal->kind == EXPR_MEMBER && cal->u.member.object->kind == EXPR_SUPER && cg->cur_base_class) {
                ClassReg *base = find_class(cg, cg->cur_base_class);
                if (base) {
                    char mc[128], mm[128];
                    mangle_ident(mc, sizeof(mc), base->stmt->u.class_s.name);
                    mangle_ident(mm, sizeof(mm), cal->u.member.prop);
                    char fnname[320];
                    snprintf(fnname, sizeof(fnname), "hcw_%d_%s_%s", base->mod_id, mc, mm);
                    return emit_varargs_call(cg, fnname, "hkm_this", e->u.call.args, e->u.call.arg_count);
                }
            }
            /* 3. Direct identifier call (intrinsics, module fns, builtins, locals) */
            if (cal->kind == EXPR_IDENT) {
                ExprRes intr;
                if (try_emit_intrinsic(cg, cal->u.ident, e->u.call.args, e->u.call.arg_count, &intr)) {
                    return intr;
                }
                LocalVar *lv = find_local(cg, cal->u.ident);
                if (lv) {
                    char *fc = coerce_code(lv->c_name, lv->ct, CT_VAL);
                    SB call_sb = {0};
                    if (e->u.call.arg_count == 0) sb_printf(&call_sb, "hkm_call_val(%s, HKM_NULL, 0, NULL)", fc);
                    else {
                        sb_printf(&call_sb, "hkm_call_val(%s, HKM_NULL, %d, (HkmVal[]){", fc, (int)e->u.call.arg_count);
                        for (size_t i = 0; i < e->u.call.arg_count; i++) {
                            if (i > 0) sb_puts(&call_sb, ", ");
                            char *ac = emit_expr_as(cg, e->u.call.args[i], CT_VAL);
                            sb_puts(&call_sb, ac); free(ac);
                        }
                        sb_puts(&call_sb, "})");
                    }
                    free(fc);
                    return (ExprRes){call_sb.data, CT_VAL};
                }
                ModSym *ms = find_mod_sym(cg, cg->cur_mod_id, cal->u.ident);
                if (ms && ms->kind == SYM_FN) {
                    return emit_direct_fn_call(cg, ms, e->u.call.args, e->u.call.arg_count);
                }
                if (ms && ms->kind == SYM_VAR) {
                    char m[128]; mangle_ident(m, sizeof(m), ms->orig_name ? ms->orig_name : ms->name);
                    char vbuf[160]; snprintf(vbuf, sizeof(vbuf), "hv_%d_%s", ms->mod_id, m);
                    SB call_sb = {0};
                    if (e->u.call.arg_count == 0) sb_printf(&call_sb, "hkm_call_val(%s, HKM_NULL, 0, NULL)", vbuf);
                    else {
                        sb_printf(&call_sb, "hkm_call_val(%s, HKM_NULL, %d, (HkmVal[]){", vbuf, (int)e->u.call.arg_count);
                        for (size_t i = 0; i < e->u.call.arg_count; i++) {
                            if (i > 0) sb_puts(&call_sb, ", ");
                            char *ac = emit_expr_as(cg, e->u.call.args[i], CT_VAL);
                            sb_puts(&call_sb, ac); free(ac);
                        }
                        sb_puts(&call_sb, "})");
                    }
                    return (ExprRes){call_sb.data, CT_VAL};
                }
                const char *bi = lookup_builtin_c(cal->u.ident);
                if (bi) {
                    return emit_varargs_call(cg, bi, "HKM_NULL", e->u.call.args, e->u.call.arg_count);
                }
            }
            /* 4. Module-qualified call: alias.fn(args...) */
            if (cal->kind == EXPR_MEMBER && cal->u.member.object->kind == EXPR_IDENT) {
                if (!find_local(cg, cal->u.member.object->u.ident)) {
                    ModSym *al = find_mod_sym(cg, cg->cur_mod_id, cal->u.member.object->u.ident);
                    if (al && al->kind == SYM_MOD_ALIAS) {
                        ModSym *target = find_mod_sym(cg, al->mod_id, cal->u.member.prop);
                        if (target && target->kind == SYM_FN) {
                            return emit_direct_fn_call(cg, target, e->u.call.args, e->u.call.arg_count);
                        }
                    }
                }
            }
            /* 5. Method call: obj.method(args...) */
            if (cal->kind == EXPR_MEMBER) {
                char *oc = emit_expr_as(cg, cal->u.member.object, CT_VAL);
                sb_printf(&sb, "hkm_method_call(%s, ", oc);
                sb_c_str(&sb, cal->u.member.prop, strlen(cal->u.member.prop));
                if (e->u.call.arg_count == 0) {
                    sb_puts(&sb, ", 0, NULL)");
                } else {
                    sb_printf(&sb, ", %d, (HkmVal[]){", (int)e->u.call.arg_count);
                    for (size_t i = 0; i < e->u.call.arg_count; i++) {
                        if (i > 0) sb_puts(&sb, ", ");
                        char *ac = emit_expr_as(cg, e->u.call.args[i], CT_VAL);
                        sb_puts(&sb, ac); free(ac);
                    }
                    sb_puts(&sb, "})");
                }
                free(oc);
                return (ExprRes){sb.data, CT_VAL};
            }
            /* 6. General dynamic call */
            char *fc = emit_expr_as(cg, cal, CT_VAL);
            if (e->u.call.arg_count == 0) {
                sb_printf(&sb, "hkm_call_val(%s, HKM_NULL, 0, NULL)", fc);
            } else {
                sb_printf(&sb, "hkm_call_val(%s, HKM_NULL, %d, (HkmVal[]){", fc, (int)e->u.call.arg_count);
                for (size_t i = 0; i < e->u.call.arg_count; i++) {
                    if (i > 0) sb_puts(&sb, ", ");
                    char *ac = emit_expr_as(cg, e->u.call.args[i], CT_VAL);
                    sb_puts(&sb, ac); free(ac);
                }
                sb_puts(&sb, "})");
            }
            free(fc);
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_NEW: {
            ClassReg *cr = NULL;
            if (e->u.new_e.mod_alias) {
                ModSym *al = find_mod_sym(cg, cg->cur_mod_id, e->u.new_e.mod_alias);
                if (al && al->kind == SYM_MOD_ALIAS) {
                    cr = find_class_in_mod(cg, al->mod_id, e->u.new_e.class_name);
                }
            } else {
                ModSym *ms = find_mod_sym(cg, cg->cur_mod_id, e->u.new_e.class_name);
                if (ms && ms->kind == SYM_CLASS) {
                    cr = find_class_in_mod(cg, ms->mod_id, ms->orig_name ? ms->orig_name : ms->name);
                }
            }
            if (!cr) cr = find_class(cg, e->u.new_e.class_name);
            if (!cr) {
                sb_puts(&sb, "hkm_obj_new(");
                sb_c_str(&sb, e->u.new_e.class_name, strlen(e->u.new_e.class_name));
                sb_puts(&sb, ")");
                return (ExprRes){sb.data, CT_VAL};
            }
            char mc[128]; mangle_ident(mc, sizeof(mc), cr->stmt->u.class_s.name);
            if (e->u.new_e.arg_count == 0) {
                sb_printf(&sb, "hnew_%d_%s(0, NULL)", cr->mod_id, mc);
            } else {
                sb_printf(&sb, "hnew_%d_%s(%d, (HkmVal[]){", cr->mod_id, mc, (int)e->u.new_e.arg_count);
                for (size_t i = 0; i < e->u.new_e.arg_count; i++) {
                    if (i > 0) sb_puts(&sb, ", ");
                    char *ac = emit_expr_as(cg, e->u.new_e.args[i], CT_VAL);
                    sb_puts(&sb, ac); free(ac);
                }
                sb_puts(&sb, "})");
            }
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_MEMBER: {
            /* Check module alias member access */
            if (e->u.member.object->kind == EXPR_IDENT && !find_local(cg, e->u.member.object->u.ident)) {
                ModSym *al = find_mod_sym(cg, cg->cur_mod_id, e->u.member.object->u.ident);
                if (al && al->kind == SYM_MOD_ALIAS) {
                    ModSym *target = find_mod_sym(cg, al->mod_id, e->u.member.prop);
                    if (target) {
                        char m[128]; mangle_ident(m, sizeof(m), target->orig_name ? target->orig_name : target->name);
                        if (target->kind == SYM_VAR) {
                            sb_printf(&sb, "hv_%d_%s", target->mod_id, m);
                            return (ExprRes){sb.data, target->ct};
                        }
                        if (target->kind == SYM_FN) {
                            sb_printf(&sb, "hkm_fn_new(hw_%d_%s, ", target->mod_id, m);
                            sb_c_str(&sb, target->name, strlen(target->name));
                            sb_puts(&sb, ")");
                            return (ExprRes){sb.data, CT_VAL};
                        }
                    }
                }
            }
            char *oc = emit_expr_as(cg, e->u.member.object, CT_VAL);
            sb_printf(&sb, "hkm_get_prop(%s, ", oc);
            sb_c_str(&sb, e->u.member.prop, strlen(e->u.member.prop));
            sb_puts(&sb, ")");
            free(oc);
            if (e->u.member.object->kind == EXPR_THIS && cg->cur_class_name) {
                HkmType fty = find_class_field_type(cg, cg->cur_class_name, e->u.member.prop);
                if (fty.kind != HKM_TY_AUTO && fty.kind != HKM_TY_VAL && fty.kind != HKM_TY_CLASS) {
                    CType fct = hkm_type_to_ct(fty, CT_VAL);
                    char *cc = coerce_code(sb.data, CT_VAL, fct);
                    free(sb.data);
                    return (ExprRes){cc, fct};
                }
            }
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_INDEX: {
            char *oc = emit_expr_as(cg, e->u.index.object, CT_VAL);
            char *ic = emit_expr_as(cg, e->u.index.index, CT_VAL);
            sb_printf(&sb, "hkm_get_index(%s, %s)", oc, ic);
            free(oc); free(ic);
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_LIST: {
            sb_printf(&sb, "({ HkmVal _l = hkm_list_new(%zu); ", e->u.list.count + 4);
            for (size_t i = 0; i < e->u.list.count; i++) {
                char *el = emit_expr_as(cg, e->u.list.elems[i], CT_VAL);
                sb_printf(&sb, "hkm_list_push(_l, %s); ", el);
                free(el);
            }
            sb_puts(&sb, "_l; })");
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_OBJECT: {
            sb_puts(&sb, "({ HkmVal _o = hkm_obj_new(NULL); ");
            for (size_t i = 0; i < e->u.obj.count; i++) {
                char *vc = emit_expr_as(cg, e->u.obj.entries[i].value, CT_VAL);
                sb_puts(&sb, "hkm_set_prop(_o, ");
                sb_c_str(&sb, e->u.obj.entries[i].key, strlen(e->u.obj.entries[i].key));
                sb_printf(&sb, ", %s); ", vc);
                free(vc);
            }
            sb_puts(&sb, "_o; })");
            return (ExprRes){sb.data, CT_VAL};
        }

        case EXPR_LAMBDA: {
            sb_printf(&sb, "hkm_fn_new(hlam_%d, \"匿名\")", e->u.lambda.lambda_id);
            return (ExprRes){sb.data, CT_VAL};
        }
    }

    sb_puts(&sb, "HKM_NULL");
    return (ExprRes){sb.data, CT_VAL};
}

/* ---- Statement Emission ---- */

static void emit_stmt(CG *cg, HkmStmt *s) {
    switch (s->kind) {
        case STMT_VAR: {
            if (s->u.var_s.init) {
                ExprRes ir = emit_expr(cg, s->u.var_s.init);
                CType fallback = CT_VAL;
                if (ir.ct == CT_PTR) fallback = CT_PTR;
                else if (cg->cur_ret_ct == CT_I64 && expr_is_pure_int(s->u.var_s.init, "")) {
                    fallback = (s->u.var_s.init->kind == EXPR_BOOL) ? CT_BOOL : CT_I64;
                }
                CType vct = hkm_type_to_ct(s->u.var_s.type, fallback);
                LocalVar *lv = push_local(cg, s->u.var_s.name, vct);
                char *ic = coerce_code(ir.code, ir.ct, vct);
                free(ir.code);
                emit_indent(cg);
                sb_printf(cg->out, "%s %s = %s;\n", ct_c_name(vct), lv->c_name, ic);
                free(ic);
            } else {
                CType vct = hkm_type_to_ct(s->u.var_s.type, CT_VAL);
                LocalVar *lv = push_local(cg, s->u.var_s.name, vct);
                const char *z = (vct == CT_VAL || vct == CT_STR) ? "HKM_NULL" : (vct == CT_BOOL ? "false" : "0");
                emit_indent(cg);
                sb_printf(cg->out, "%s %s = %s;\n", ct_c_name(vct), lv->c_name, z);
            }
            break;
        }

        case STMT_IF: {
            char *cc = emit_expr_as(cg, s->u.if_s.cond, CT_BOOL);
            emit_indent(cg);
            sb_printf(cg->out, "if (%s) {\n", cc);
            free(cc);
            cg->indent++; cg->scope_depth++;
            emit_stmts(cg, s->u.if_s.then_b);
            pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg);
            if (s->u.if_s.has_else) {
                sb_puts(cg->out, "} else {\n");
                cg->indent++; cg->scope_depth++;
                emit_stmts(cg, s->u.if_s.else_b);
                pop_scope(cg); cg->scope_depth--; cg->indent--;
                emit_indent(cg);
            }
            sb_puts(cg->out, "}\n");
            break;
        }

        case STMT_WHILE: {
            char *cc = emit_expr_as(cg, s->u.while_s.cond, CT_BOOL);
            emit_indent(cg);
            sb_printf(cg->out, "while (%s) {\n", cc);
            free(cc);
            cg->indent++; cg->scope_depth++;
            emit_stmts(cg, s->u.while_s.body);
            pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg);
            sb_puts(cg->out, "}\n");
            break;
        }

        case STMT_FOR_IN: {
            int id = cg->tmp_id++;
            char *it = emit_expr_as(cg, s->u.for_in_s.iter, CT_VAL);
            emit_indent(cg);
            sb_printf(cg->out, "{\n");
            cg->indent++; cg->scope_depth++;
            emit_indent(cg); sb_printf(cg->out, "HkmVal _it%d = %s;\n", id, it); free(it);
            emit_indent(cg); sb_printf(cg->out, "int64_t _ik%d = hkm_obj_kind(_it%d);\n", id, id);
            emit_indent(cg); sb_printf(cg->out, "int64_t _in%d = (_ik%d == HKM_KIND_LIST) ? ((HkmList *)(uintptr_t)_it%d)->len : ((_ik%d == HKM_KIND_OBJ) ? ((HkmObj *)(uintptr_t)_it%d)->count : ((_ik%d == HKM_KIND_STR) ? ((HkmStr *)(uintptr_t)_it%d)->len : 0));\n", id, id, id, id, id, id, id);
            emit_indent(cg); sb_printf(cg->out, "for (int64_t _ii%d = 0; _ii%d < _in%d; _ii%d++) {\n", id, id, id, id);
            cg->indent++; cg->scope_depth++;
            LocalVar *lv = push_local(cg, s->u.for_in_s.var_name, CT_VAL);
            emit_indent(cg);
            sb_printf(cg->out, "HkmVal %s = (_ik%d == HKM_KIND_LIST) ? ((HkmList *)(uintptr_t)_it%d)->data[_ii%d] : ((_ik%d == HKM_KIND_OBJ) ? ((HkmObj *)(uintptr_t)_it%d)->entries[_ii%d].key : hkm_str_new(((HkmStr *)(uintptr_t)_it%d)->data + _ii%d, 1));\n",
                      lv->c_name, id, id, id, id, id, id, id, id);
            emit_stmts(cg, s->u.for_in_s.body);
            pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg); sb_puts(cg->out, "}\n");
            pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg); sb_puts(cg->out, "}\n");
            break;
        }

        case STMT_RETURN: {
            if (cg->try_depth > 0) {
                emit_indent(cg);
                sb_printf(cg->out, "_hkm_try_sp -= %d;\n", cg->try_depth);
            }
            emit_indent(cg);
            if (cg->cur_ret_ct == CT_VOID) {
                if (s->u.return_s.value) {
                    ExprRes r = emit_expr(cg, s->u.return_s.value);
                    sb_printf(cg->out, "(void)(%s); return;\n", r.code);
                    free(r.code);
                } else {
                    sb_puts(cg->out, "return;\n");
                }
            } else {
                if (s->u.return_s.value) {
                    char *rc = emit_expr_as(cg, s->u.return_s.value, cg->cur_ret_ct);
                    sb_printf(cg->out, "return %s;\n", rc);
                    free(rc);
                } else {
                    const char *z = (cg->cur_ret_ct == CT_VAL || cg->cur_ret_ct == CT_STR) ? "HKM_NULL" :
                                    (cg->cur_ret_ct == CT_BOOL ? "false" : "0");
                    sb_printf(cg->out, "return %s;\n", z);
                }
            }
            break;
        }

        case STMT_BREAK:
            emit_indent(cg); sb_puts(cg->out, "break;\n");
            break;

        case STMT_CONTINUE:
            emit_indent(cg); sb_puts(cg->out, "continue;\n");
            break;

        case STMT_TRY: {
            int id = cg->tmp_id++;
            emit_indent(cg); sb_puts(cg->out, "{\n");
            cg->indent++;
            emit_indent(cg); sb_printf(cg->out, "int _caught%d = 0; HkmVal _err%d = HKM_NULL;\n", id, id);
            emit_indent(cg); sb_printf(cg->out, "if (_hkm_try_sp < HKM_MAX_TRY && setjmp(_hkm_try_buf[_hkm_try_sp++]) == 0) {\n");
            cg->indent++; cg->scope_depth++; cg->try_depth++;
            emit_stmts(cg, s->u.try_s.try_b);
            emit_indent(cg); sb_puts(cg->out, "_hkm_try_sp--;\n");
            cg->try_depth--; pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg); sb_printf(cg->out, "} else { _caught%d = 1; _err%d = _hkm_last_exc; }\n", id, id);
            if (s->u.try_s.has_catch) {
                emit_indent(cg); sb_printf(cg->out, "if (_caught%d) {\n", id);
                cg->indent++; cg->scope_depth++;
                if (s->u.try_s.catch_var) {
                    LocalVar *cv = push_local(cg, s->u.try_s.catch_var, CT_VAL);
                    emit_indent(cg); sb_printf(cg->out, "HkmVal %s = _err%d;\n", cv->c_name, id);
                }
                emit_stmts(cg, s->u.try_s.catch_b);
                pop_scope(cg); cg->scope_depth--; cg->indent--;
                emit_indent(cg); sb_puts(cg->out, "}\n");
            }
            if (s->u.try_s.has_finally) {
                cg->scope_depth++;
                emit_stmts(cg, s->u.try_s.finally_b);
                pop_scope(cg); cg->scope_depth--;
            }
            cg->indent--;
            emit_indent(cg); sb_puts(cg->out, "}\n");
            break;
        }

        case STMT_THROW: {
            char *vc = s->u.expr_s.value ? emit_expr_as(cg, s->u.expr_s.value, CT_VAL) : strdup("HKM_NULL");
            emit_indent(cg); sb_printf(cg->out, "hkm_hiss(%s);\n", vc);
            free(vc);
            break;
        }

        case STMT_PANIC: {
            char *vc = s->u.expr_s.value ? emit_expr_as(cg, s->u.expr_s.value, CT_VAL) : strdup("HKM_NULL");
            emit_indent(cg); sb_printf(cg->out, "hkm_panic(%s);\n", vc);
            free(vc);
            break;
        }

        case STMT_TODO: {
            char *vc = s->u.expr_s.value ? emit_expr_as(cg, s->u.expr_s.value, CT_VAL) : strdup("hkm_str_c(\"此功能将在下一代 AGI 发布会重磅上线，敬请期待！\")");
            emit_indent(cg); sb_printf(cg->out, "printf(\"🥞 [奥特曼画大饼] %%s\\n\", ((HkmStr *)(uintptr_t)hkm_to_str(%s))->data);\n", vc);
            free(vc);
            break;
        }

        case STMT_EXIT: {
            char *vc = s->u.expr_s.value ? emit_expr_as(cg, s->u.expr_s.value, CT_I64) : strdup("0");
            emit_indent(cg); sb_printf(cg->out, "exit((int)(%s));\n", vc);
            free(vc);
            break;
        }

        case STMT_RESET:
            emit_indent(cg); sb_puts(cg->out, "printf(\"🔄 [换个主题] 我们换个主题重新开始吧！\\n\");\n");
            break;

        case STMT_BLOCK:
            emit_indent(cg); sb_puts(cg->out, "{\n");
            cg->indent++; cg->scope_depth++;
            emit_stmts(cg, s->u.block_s);
            pop_scope(cg); cg->scope_depth--; cg->indent--;
            emit_indent(cg); sb_puts(cg->out, "}\n");
            break;

        case STMT_EXPR: {
            ExprRes r = emit_expr(cg, s->u.expr_s.value);
            emit_indent(cg);
            if (r.ct == CT_VOID) sb_printf(cg->out, "%s;\n", r.code);
            else sb_printf(cg->out, "(void)(%s);\n", r.code);
            free(r.code);
            break;
        }

        case STMT_FN:
        case STMT_CLASS:
        case STMT_IMPORT_MOD:
        case STMT_IMPORT_NAMED:
            break;
    }
}

static void emit_stmts(CG *cg, HkmStmtList list) {
    for (size_t i = 0; i < list.count; i++) emit_stmt(cg, list.items[i]);
}

/* ---- Top-Level Codegen Entrypoint ---- */

bool hkm_codegen_c(HkmProgram *prog, const char *out_c_path) {
    CG cg;
    memset(&cg, 0, sizeof(cg));
    cg.prog = prog;

    int max_id = 0;
    for (size_t i = 0; i < prog->mod_count; i++) {
        if (prog->mods[i]->id > max_id) max_id = prog->mods[i]->id;
    }
    cg.max_mod_id = max_id;
    cg.mod_tables = (ModSymTable *)calloc((size_t)(max_id + 1), sizeof(ModSymTable));
    for (int i = 0; i <= max_id; i++) cg.mod_tables[i].mod_id = i;

    /* Pass 1: Register all top-level declarations, classes, and lambdas */
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        collect_lambdas_stmts(&cg, mod->id, mod->stmts);

        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind == STMT_VAR) {
                CType fallback = CT_VAL;
                if (s->u.var_s.type.kind == HKM_TY_AUTO && s->u.var_s.init &&
                    s->u.var_s.init->kind == EXPR_CALL && s->u.var_s.init->u.call.callee->kind == EXPR_IDENT) {
                    const char *cn = s->u.var_s.init->u.call.callee->u.ident;
                    if (strcmp(cn, "闭源内存") == 0 || strcmp(cn, "取地址") == 0) fallback = CT_PTR;
                }
                CType vct = hkm_type_to_ct(s->u.var_s.type, fallback);
                ModSym sym = {s->u.var_s.name, SYM_VAR, vct, mod->id, s->u.var_s.name, NULL, NULL, false, CT_VAL, {0}, 0};
                add_mod_sym(&cg.mod_tables[mod->id], sym);
            } else if (s->kind == STMT_FN) {
                HkmFnDecl *fn = &s->u.fn_s;
                bool pure = !fn_has_any_annotation(fn) && stmts_are_pure_int(fn->body, fn->name);
                ModSym sym;
                memset(&sym, 0, sizeof(sym));
                sym.name = fn->name;
                sym.orig_name = fn->name;
                sym.kind = SYM_FN;
                sym.mod_id = mod->id;
                sym.fn_decl = fn;
                sym.is_pure_int = pure;
                sym.param_count = fn->param_count;
                if (pure) {
                    sym.ret_ct = CT_I64;
                    for (size_t p = 0; p < fn->param_count; p++) sym.param_cts[p] = CT_I64;
                } else {
                    sym.ret_ct = hkm_type_to_ct(fn->ret_type, CT_VAL);
                    for (size_t p = 0; p < fn->param_count; p++) {
                        sym.param_cts[p] = hkm_type_to_ct(fn->params[p].type, CT_VAL);
                    }
                }
                add_mod_sym(&cg.mod_tables[mod->id], sym);
            } else if (s->kind == STMT_CLASS) {
                if (cg.class_count >= cg.class_cap) {
                    cg.class_cap = cg.class_cap ? cg.class_cap * 2 : 16;
                    cg.classes = (ClassReg *)realloc(cg.classes, cg.class_cap * sizeof(ClassReg));
                }
                cg.classes[cg.class_count++] = (ClassReg){mod->id, s};
                ModSym sym = {s->u.class_s.name, SYM_CLASS, CT_VAL, mod->id, s->u.class_s.name, NULL, s, false, CT_VAL, {0}, 0};
                add_mod_sym(&cg.mod_tables[mod->id], sym);
            } else if (s->kind == STMT_IMPORT_MOD) {
                if (s->u.import_mod.is_file && s->u.import_mod.resolved_mod_id >= 0) {
                    ModSym sym = {s->u.import_mod.alias, SYM_MOD_ALIAS, CT_VAL, s->u.import_mod.resolved_mod_id, NULL, NULL, NULL, false, CT_VAL, {0}, 0};
                    add_mod_sym(&cg.mod_tables[mod->id], sym);
                } else if (!s->u.import_mod.is_file) {
                    ModSym sym = {s->u.import_mod.alias, SYM_STDLIB_MOD, CT_VAL, mod->id, s->u.import_mod.alias, NULL, NULL, false, CT_VAL, {0}, 0};
                    add_mod_sym(&cg.mod_tables[mod->id], sym);
                }
            }
        }
    }

    /* Pass 2: Resolve named imports (白嫖) across modules (deps already registered!) */
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind == STMT_IMPORT_NAMED && s->u.import_named.resolved_mod_id >= 0) {
                int dep_id = s->u.import_named.resolved_mod_id;
                for (size_t k = 0; k < s->u.import_named.sym_count; k++) {
                    ModSym *orig = find_mod_sym(&cg, dep_id, s->u.import_named.syms[k].orig_name);
                    if (orig) {
                        ModSym alias = *orig;
                        alias.name = s->u.import_named.syms[k].local_name;
                        add_mod_sym(&cg.mod_tables[mod->id], alias);
                    }
                }
            }
        }
    }

    /* Begin C output */
    SB out = {0};
    cg.out = &out;

    for (size_t i = 0; HKM_RUNTIME_CHUNKS[i] != NULL; i++) {
        sb_puts(&out, HKM_RUNTIME_CHUNKS[i]);
    }

    /* Forward declarations for module globals */
    sb_puts(&out, "/* ---- Module Globals ---- */\n");
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind == STMT_VAR) {
                ModSym *ms = find_mod_sym(&cg, mod->id, s->u.var_s.name);
                char m[128]; mangle_ident(m, sizeof(m), s->u.var_s.name);
                sb_printf(&out, "static %s hv_%d_%s;\n", ct_c_name(ms->ct), mod->id, m);
            } else if (s->kind == STMT_IMPORT_MOD && !s->u.import_mod.is_file) {
                char m[128]; mangle_ident(m, sizeof(m), s->u.import_mod.alias);
                sb_printf(&out, "static HkmVal hv_%d_%s;\n", mod->id, m);
            }
        }
    }

    /* Forward declarations for functions, wrappers, classes, lambdas */
    sb_puts(&out, "\n/* ---- Forward Declarations ---- */\n");
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind == STMT_FN) {
                ModSym *ms = find_mod_sym(&cg, mod->id, s->u.fn_s.name);
                char m[128]; mangle_ident(m, sizeof(m), ms->name);
                sb_printf(&out, "static %s hf_%d_%s(", ct_c_name(ms->ret_ct), mod->id, m);
                if (ms->param_count == 0) sb_puts(&out, "void");
                else {
                    for (size_t p = 0; p < ms->param_count; p++) {
                        if (p > 0) sb_puts(&out, ", ");
                        sb_printf(&out, "%s p%zu", ct_c_name(ms->param_cts[p]), p);
                    }
                }
                sb_puts(&out, ");\n");
                sb_printf(&out, "static HkmVal hw_%d_%s(HkmVal self, int argc, HkmVal *argv);\n", mod->id, m);
            }
        }
    }
    for (size_t ci = 0; ci < cg.class_count; ci++) {
        ClassReg *cr = &cg.classes[ci];
        char mc[128]; mangle_ident(mc, sizeof(mc), cr->stmt->u.class_s.name);
        sb_printf(&out, "static HkmVal hnew_%d_%s(int argc, HkmVal *argv);\n", cr->mod_id, mc);
        for (size_t m = 0; m < cr->stmt->u.class_s.method_count; m++) {
            char mm[128]; mangle_ident(mm, sizeof(mm), cr->stmt->u.class_s.methods[m].name);
            sb_printf(&out, "static HkmVal hcw_%d_%s_%s(HkmVal hkm_this, int argc, HkmVal *argv);\n", cr->mod_id, mc, mm);
        }
    }
    for (size_t li = 0; li < cg.lambda_count; li++) {
        sb_printf(&out, "static HkmVal hlam_%d(HkmVal hkm_this, int argc, HkmVal *argv);\n", cg.lambdas[li].expr->u.lambda.lambda_id);
    }

    /* Emit class hierarchy & method dispatch tables */
    sb_puts(&out, "\n/* ---- Class Hierarchy & Dispatch ---- */\n");
    sb_puts(&out, "static bool hkm_class_is_sub(const char *cls, const char *target) {\n");
    sb_puts(&out, "    while (cls) {\n");
    sb_puts(&out, "        if (strcmp(cls, target) == 0) return true;\n");
    for (size_t ci = 0; ci < cg.class_count; ci++) {
        HkmStmt *cs = cg.classes[ci].stmt;
        if (cs->u.class_s.base_name) {
            sb_puts(&out, "        if (strcmp(cls, "); sb_c_str(&out, cs->u.class_s.name, strlen(cs->u.class_s.name));
            sb_puts(&out, ") == 0) { cls = "); sb_c_str(&out, cs->u.class_s.base_name, strlen(cs->u.class_s.base_name));
            sb_puts(&out, "; continue; }\n");
        }
    }
    sb_puts(&out, "        break;\n    }\n    return false;\n}\n\n");

    sb_puts(&out, "static bool hkm_dispatch_class_method(HkmVal self, const char *mname, int argc, HkmVal *argv, HkmVal *out) {\n");
    sb_puts(&out, "    HkmObj *o = (HkmObj *)(uintptr_t)self;\n");
    sb_puts(&out, "    if (o->class_name == HKM_NULL) return false;\n");
    sb_puts(&out, "    const char *cls = ((HkmStr *)(uintptr_t)o->class_name)->data;\n");
    sb_puts(&out, "    while (cls) {\n");
    for (size_t ci = 0; ci < cg.class_count; ci++) {
        ClassReg *cr = &cg.classes[ci];
        HkmStmt *cs = cr->stmt;
        char mc[128]; mangle_ident(mc, sizeof(mc), cs->u.class_s.name);
        sb_puts(&out, "        if (strcmp(cls, "); sb_c_str(&out, cs->u.class_s.name, strlen(cs->u.class_s.name)); sb_puts(&out, ") == 0) {\n");
        for (size_t m = 0; m < cs->u.class_s.method_count; m++) {
            const char *mname = cs->u.class_s.methods[m].name;
            char mm[128]; mangle_ident(mm, sizeof(mm), mname);
            sb_puts(&out, "            if (strcmp(mname, "); sb_c_str(&out, mname, strlen(mname));
            sb_printf(&out, ") == 0) { *out = hcw_%d_%s_%s(self, argc, argv); return true; }\n", cr->mod_id, mc, mm);
        }
        if (cs->u.class_s.base_name) {
            sb_puts(&out, "            cls = "); sb_c_str(&out, cs->u.class_s.base_name, strlen(cs->u.class_s.base_name)); sb_puts(&out, "; continue;\n");
        } else {
            sb_puts(&out, "            break;\n");
        }
        sb_puts(&out, "        }\n");
    }
    sb_puts(&out, "        break;\n    }\n    (void)mname;(void)argc;(void)argv;(void)out;\n    return false;\n}\n\n");

    /* Emit Lambdas */
    sb_puts(&out, "/* ---- Lambdas ---- */\n");
    for (size_t li = 0; li < cg.lambda_count; li++) {
        HkmExpr *le = cg.lambdas[li].expr;
        cg.cur_mod_id = cg.lambdas[li].mod_id;
        cg.cur_ret_ct = CT_VAL;
        cg.cur_class_name = NULL; cg.cur_base_class = NULL;
        cg.local_count = 0; cg.scope_depth = 1; cg.indent = 1; cg.try_depth = 0;
        sb_printf(&out, "static HkmVal hlam_%d(HkmVal hkm_this, int argc, HkmVal *argv) {\n", le->u.lambda.lambda_id);
        sb_puts(&out, "    (void)hkm_this; (void)argc; (void)argv;\n");
        for (size_t p = 0; p < le->u.lambda.param_count; p++) {
            CType pct = hkm_type_to_ct(le->u.lambda.params[p].type, CT_VAL);
            LocalVar *lv = push_local(&cg, le->u.lambda.params[p].name, pct);
            char argbuf[64]; snprintf(argbuf, sizeof(argbuf), "(%d < argc ? argv[%d] : HKM_NULL)", (int)p, (int)p);
            char *cc = coerce_code(argbuf, CT_VAL, pct);
            sb_printf(&out, "    %s %s = %s;\n", ct_c_name(pct), lv->c_name, cc);
            free(cc);
        }
        if (le->u.lambda.is_block) {
            emit_stmts(&cg, le->u.lambda.body_stmts);
            sb_puts(&out, "    return HKM_NULL;\n");
        } else {
            char *rc = emit_expr_as(&cg, le->u.lambda.body_expr, CT_VAL);
            sb_printf(&out, "    return %s;\n", rc);
            free(rc);
        }
        sb_puts(&out, "}\n\n");
    }

    /* Emit Class Constructors & Methods */
    sb_puts(&out, "/* ---- Classes ---- */\n");
    for (size_t ci = 0; ci < cg.class_count; ci++) {
        ClassReg *cr = &cg.classes[ci];
        HkmStmt *cs = cr->stmt;
        char mc[128]; mangle_ident(mc, sizeof(mc), cs->u.class_s.name);
        cg.cur_mod_id = cr->mod_id;

        /* Constructor */
        sb_printf(&out, "static HkmVal hnew_%d_%s(int argc, HkmVal *argv) {\n", cr->mod_id, mc);
        sb_puts(&out, "    (void)argc; (void)argv;\n    HkmVal hkm_this = hkm_obj_new(");
        sb_c_str(&out, cs->u.class_s.name, strlen(cs->u.class_s.name));
        sb_puts(&out, ");\n");
        cg.local_count = 0; cg.scope_depth = 1; cg.indent = 1; cg.cur_ret_ct = CT_VAL;
        cg.cur_class_name = cs->u.class_s.name; cg.cur_base_class = cs->u.class_s.base_name;
        for (size_t f = 0; f < cs->u.class_s.field_count; f++) {
            HkmClassField *fld = &cs->u.class_s.fields[f];
            char *vc = NULL;
            if (fld->init && fld->type.kind == HKM_TY_U8) {
                char *u = emit_expr_as(&cg, fld->init, CT_U8);
                vc = coerce_code(u, CT_U8, CT_VAL);
                free(u);
            } else {
                vc = fld->init ? emit_expr_as(&cg, fld->init, CT_VAL) : strdup("HKM_NULL");
            }
            sb_puts(&out, "    hkm_set_prop(hkm_this, ");
            sb_c_str(&out, fld->name, strlen(fld->name));
            sb_printf(&out, ", %s);\n", vc);
            free(vc);
        }
        sb_puts(&out, "    HkmVal _init_res = HKM_NULL;\n");
        sb_puts(&out, "    hkm_dispatch_class_method(hkm_this, \"初始化\", argc, argv, &_init_res);\n");
        sb_puts(&out, "    return hkm_this;\n}\n\n");

        /* Methods */
        for (size_t m = 0; m < cs->u.class_s.method_count; m++) {
            HkmFnDecl *md = &cs->u.class_s.methods[m];
            char mm[128]; mangle_ident(mm, sizeof(mm), md->name);
            cg.local_count = 0; cg.scope_depth = 1; cg.indent = 1; cg.try_depth = 0;
            cg.cur_ret_ct = CT_VAL;
            cg.cur_class_name = cs->u.class_s.name;
            cg.cur_base_class = cs->u.class_s.base_name;
            sb_printf(&out, "static HkmVal hcw_%d_%s_%s(HkmVal hkm_this, int argc, HkmVal *argv) {\n", cr->mod_id, mc, mm);
            sb_puts(&out, "    (void)hkm_this; (void)argc; (void)argv;\n");
            for (size_t p = 0; p < md->param_count; p++) {
                CType pct = hkm_type_to_ct(md->params[p].type, CT_VAL);
                LocalVar *lv = push_local(&cg, md->params[p].name, pct);
                char argbuf[64]; snprintf(argbuf, sizeof(argbuf), "(%d < argc ? argv[%d] : HKM_NULL)", (int)p, (int)p);
                char *cc = coerce_code(argbuf, CT_VAL, pct);
                sb_printf(&out, "    %s %s = %s;\n", ct_c_name(pct), lv->c_name, cc);
                free(cc);
            }
            emit_stmts(&cg, md->body);
            sb_puts(&out, "    return HKM_NULL;\n}\n\n");
        }
    }

    /* Emit Module Functions & Wrappers */
    sb_puts(&out, "/* ---- Functions ---- */\n");
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        cg.cur_mod_id = mod->id;
        cg.cur_class_name = NULL; cg.cur_base_class = NULL;
        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind != STMT_FN) continue;
            HkmFnDecl *fn = &s->u.fn_s;
            ModSym *ms = find_mod_sym(&cg, mod->id, fn->name);
            char m[128]; mangle_ident(m, sizeof(m), fn->name);

            cg.local_count = 0; cg.scope_depth = 1; cg.indent = 1; cg.try_depth = 0;
            cg.cur_ret_ct = ms->ret_ct;

            sb_printf(&out, "static %s hf_%d_%s(", ct_c_name(ms->ret_ct), mod->id, m);
            if (ms->param_count == 0) {
                sb_puts(&out, "void");
            } else {
                for (size_t p = 0; p < ms->param_count; p++) {
                    if (p > 0) sb_puts(&out, ", ");
                    LocalVar *lv = push_local(&cg, fn->params[p].name, ms->param_cts[p]);
                    sb_printf(&out, "%s %s", ct_c_name(ms->param_cts[p]), lv->c_name);
                }
            }
            sb_puts(&out, ") {\n");
            emit_stmts(&cg, fn->body);
            if (ms->ret_ct != CT_VOID) {
                const char *z = (ms->ret_ct == CT_VAL || ms->ret_ct == CT_STR) ? "HKM_NULL" :
                                (ms->ret_ct == CT_BOOL ? "false" : "0");
                sb_printf(&out, "    return %s;\n", z);
            }
            sb_puts(&out, "}\n");

            /* Variadic wrapper */
            sb_printf(&out, "static HkmVal hw_%d_%s(HkmVal self, int argc, HkmVal *argv) {\n", mod->id, m);
            sb_puts(&out, "    (void)self; (void)argc; (void)argv;\n");
            SB call_sb = {0};
            sb_printf(&call_sb, "hf_%d_%s(", mod->id, m);
            for (size_t p = 0; p < ms->param_count; p++) {
                if (p > 0) sb_puts(&call_sb, ", ");
                char ab[64]; snprintf(ab, sizeof(ab), "(%d < argc ? argv[%d] : HKM_NULL)", (int)p, (int)p);
                char *cc = coerce_code(ab, CT_VAL, ms->param_cts[p]);
                sb_puts(&call_sb, cc); free(cc);
            }
            sb_puts(&call_sb, ")");
            if (ms->ret_ct == CT_VOID) {
                sb_printf(&out, "    %s;\n    return HKM_NULL;\n}\n\n", call_sb.data);
            } else {
                char *retc = coerce_code(call_sb.data, ms->ret_ct, CT_VAL);
                sb_printf(&out, "    return %s;\n}\n\n", retc);
                free(retc);
            }
            free(call_sb.data);
        }
    }

    /* Emit Module Initializers (in DFS post-order) */
    sb_puts(&out, "/* ---- Module Initializers ---- */\n");
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        HkmModule *mod = prog->mods[mi];
        cg.cur_mod_id = mod->id;
        cg.cur_class_name = NULL; cg.cur_base_class = NULL;
        cg.local_count = 0; cg.scope_depth = 1; cg.indent = 1; cg.try_depth = 0;
        cg.cur_ret_ct = CT_VOID;
        sb_printf(&out, "static void hkm_init_mod_%d(void) {\n", mod->id);
        for (size_t i = 0; i < mod->stmts.count; i++) {
            HkmStmt *s = mod->stmts.items[i];
            if (s->kind == STMT_FN || s->kind == STMT_CLASS || s->kind == STMT_IMPORT_NAMED) continue;
            if (s->kind == STMT_IMPORT_MOD) {
                if (!s->u.import_mod.is_file) {
                    char m[128]; mangle_ident(m, sizeof(m), s->u.import_mod.alias);
                    sb_printf(&out, "    hv_%d_%s = hkm_import_stdlib(", mod->id, m);
                    sb_c_str(&out, s->u.import_mod.spec, strlen(s->u.import_mod.spec));
                    sb_puts(&out, ");\n");
                }
                continue;
            }
            if (s->kind == STMT_VAR) {
                ModSym *ms = find_mod_sym(&cg, mod->id, s->u.var_s.name);
                char m[128]; mangle_ident(m, sizeof(m), s->u.var_s.name);
                if (s->u.var_s.init) {
                    char *ic = emit_expr_as(&cg, s->u.var_s.init, ms->ct);
                    sb_printf(&out, "    hv_%d_%s = %s;\n", mod->id, m, ic);
                    free(ic);
                } else {
                    const char *z = (ms->ct == CT_VAL || ms->ct == CT_STR) ? "HKM_NULL" : (ms->ct == CT_BOOL ? "false" : "0");
                    sb_printf(&out, "    hv_%d_%s = %s;\n", mod->id, m, z);
                }
                continue;
            }
            emit_stmt(&cg, s);
        }
        sb_puts(&out, "}\n\n");
    }

    /* Emit main() */
    sb_puts(&out, "int main(int argc, char **argv) {\n");
    sb_puts(&out, "    _hkm_argc = argc;\n    _hkm_argv = argv;\n");
    for (size_t mi = 0; mi < prog->mod_count; mi++) {
        sb_printf(&out, "    hkm_init_mod_%d();\n", prog->mods[mi]->id);
    }
    sb_puts(&out, "    return 0;\n}\n");

    FILE *f = fopen(out_c_path, "wb");
    if (!f) {
        fprintf(stderr, "🐟 [大肥鱼赛博幻觉] 无法写入临时 C 文件：%s\n", out_c_path);
        free(out.data);
        return false;
    }
    fwrite(out.data, 1, out.len, f);
    fclose(f);
    free(out.data);

    for (int i = 0; i <= cg.max_mod_id; i++) free(cg.mod_tables[i].syms);
    free(cg.mod_tables);
    free(cg.classes);
    free(cg.lambdas);
    return true;
}

bool hkm_compile_c_to_bin(const char *c_path, const char *out_bin_path) {
    const char *cc = getenv("CC");
    if (!cc || !cc[0]) cc = "gcc";

    pid_t pid = fork();
    if (pid < 0) {
        perror("fork");
        return false;
    }
    if (pid == 0) {
        const char *argv[] = {
            cc, "-std=c11", "-O2", "-w",
            c_path, "-o", out_bin_path, "-lm", NULL
        };
        execvp(cc, (char *const *)argv);
        perror("execvp(cc)");
        _exit(127);
    }
    int status = 0;
    if (waitpid(pid, &status, 0) < 0) return false;
    if (!WIFEXITED(status) || WEXITSTATUS(status) != 0) {
        fprintf(stderr, "🔥 [炼丹炸炉] Stage-0 C11 后端编译失败（exit=%d）喵！\n",
                WIFEXITED(status) ? WEXITSTATUS(status) : -1);
        return false;
    }
    return true;
}
