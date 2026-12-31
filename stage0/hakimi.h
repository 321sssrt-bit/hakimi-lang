#ifndef HAKIMI_STAGE0_H
#define HAKIMI_STAGE0_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define HKM_STAGE0_VERSION "1.0.0-stage0"

/* ---- Arena Allocator ---- */

typedef struct HkmArenaChunk {
    struct HkmArenaChunk *next;
    size_t used;
    size_t cap;
    unsigned char data[];
} HkmArenaChunk;

typedef struct {
    HkmArenaChunk *head;
} HkmArena;

void  hkm_arena_init(HkmArena *a);
void *hkm_arena_alloc(HkmArena *a, size_t size);
char *hkm_arena_strndup(HkmArena *a, const char *s, size_t len);
char *hkm_arena_strdup(HkmArena *a, const char *s);
void  hkm_arena_free(HkmArena *a);

/* ---- Tokens ---- */

typedef enum {
    TOK_EOF = 0,
    TOK_NEWLINE,
    TOK_INT,
    TOK_FLOAT,
    TOK_STR,
    TOK_IDENT,

    /* Hakimi Core & Extended Keywords */
    TOK_KW_HAKIMI,       /* 哈基米 (let/var) */
    TOK_KW_DAFEIYU,      /* 大肥鱼 (fn) */
    TOK_KW_MANBO,        /* 曼波 (while / for-in) */
    TOK_KW_JIQI,         /* 极其 (==) */
    TOK_KW_MIAO,         /* 喵 (;) */
    TOK_KW_RETURN,       /* 我去吃饭了 */
    TOK_KW_IF,           /* 如果 */
    TOK_KW_ELSE,         /* 阿西噶 / 否则 */
    TOK_KW_IN,           /* 在 */
    TOK_KW_CONTINUE,     /* 摸鱼 */
    TOK_KW_BREAK,        /* 吃饱了 */
    TOK_KW_TRUE,         /* 满血 */
    TOK_KW_FALSE,        /* 幻觉 */
    TOK_KW_NULL,         /* 空碗 / 中间迷失 */
    TOK_KW_AND,          /* 并且 / 又极其 */
    TOK_KW_OR,           /* 或者 */
    TOK_KW_GANFAN,       /* 干饭 */
    TOK_KW_THIS,         /* 本鲸 / 本喵 */
    TOK_KW_NEW,          /* 新建 */
    TOK_KW_IMPORT,       /* 南北绿豆 */
    TOK_KW_FROM,         /* 白嫖 */
    TOK_KW_OF,           /* 的 */
    TOK_KW_AS,           /* 叫 */
    TOK_KW_ANTIGRAVITY,  /* 反重力 */
    TOK_KW_AWAIT,        /* 压库乃鲁 */
    TOK_KW_CLASS,        /* 哦鲸鲸 */
    TOK_KW_EXTENDS,      /* 继承 */
    TOK_KW_TRY,          /* 嗯用户 */
    TOK_KW_CATCH,        /* 北美大豆包 */
    TOK_KW_FINALLY,      /* 已深度思考 */
    TOK_KW_THROW,        /* 哈气 */
    TOK_KW_PANIC,        /* 彻底怒了 */
    TOK_KW_EXPORT,       /* 开源菩萨 */
    TOK_KW_PRIVATE,      /* 闭源 */
    TOK_KW_TODO,         /* 画大饼 */
    TOK_KW_EXIT,         /* 拔网线 */
    TOK_KW_SPAWN,        /* 外包 */
    TOK_KW_RESET,        /* 换个主题 */

    /* OpenAI-meme self-hosting keywords */
    TOK_KW_TYPEOF,       /* 查成分 */
    TOK_KW_INSTANCEOF,   /* 套壳 */
    TOK_KW_SUPER,        /* 超类 */

    /* Operators */
    TOK_PLUS,            /* + */
    TOK_MINUS,           /* - */
    TOK_STAR,            /* * */
    TOK_SLASH,           /* / */
    TOK_PERCENT,         /* % */
    TOK_EQ,              /* = */
    TOK_PLUSEQ,          /* += */
    TOK_MINUSEQ,         /* -= */
    TOK_STAREQ,          /* *= */
    TOK_SLASHEQ,         /* /= */
    TOK_PERCENTEQ,       /* %= */
    TOK_EQEQ,            /* == */
    TOK_NE,              /* != */
    TOK_LT,              /* < */
    TOK_LE,              /* <= */
    TOK_GT,              /* > */
    TOK_GE,              /* >= */
    TOK_BANG,            /* ! */
    TOK_AMP,             /* & */
    TOK_PIPE,            /* | */
    TOK_CARET,           /* ^ */
    TOK_TILDE,           /* ~ */
    TOK_SHL,             /* << */
    TOK_SHR,             /* >> */
    TOK_USHR,            /* >>> */
    TOK_ANDAND,          /* && */
    TOK_OROR,            /* || */
    TOK_ARROW,           /* -> */
    TOK_FATARROW,        /* => */

    /* Punctuation */
    TOK_LPAREN,
    TOK_RPAREN,
    TOK_LBRACE,
    TOK_RBRACE,
    TOK_LBRACKET,
    TOK_RBRACKET,
    TOK_COMMA,
    TOK_DOT,
    TOK_COLON,
    TOK_SEMI
} HkmTokKind;

typedef struct {
    HkmTokKind  kind;
    const char *text;     /* decoded string or raw token text (arena-owned) */
    size_t      len;
    int64_t     int_val;
    double      float_val;
    int         line;
    int         col;
} HkmTok;

typedef struct {
    HkmTok *items;
    size_t  count;
    size_t  cap;
    int     error_count;
} HkmTokList;

bool hkm_lex(HkmArena *arena, const char *filename, const char *src, size_t len, HkmTokList *out);

/* ---- Static Types (OpenAI-meme annotations) ---- */

typedef enum {
    HKM_TY_AUTO = 0,     /* unannotated -> inferred */
    HKM_TY_VAL,          /* 任意 (boxed HkmVal) */
    HKM_TY_I64,          /* 草莓 */
    HKM_TY_F64,          /* 浮点 */
    HKM_TY_U8,           /* 字节 */
    HKM_TY_BOOL,         /* 布尔 */
    HKM_TY_STR,          /* 文字 */
    HKM_TY_PTR,          /* 闭源指针 */
    HKM_TY_VOID,         /* 空 */
    HKM_TY_CLASS         /* user class name */
} HkmTypeKind;

typedef struct {
    HkmTypeKind kind;
    const char *class_name;
} HkmType;

/* ---- AST ---- */

typedef struct HkmExpr HkmExpr;
typedef struct HkmStmt HkmStmt;

typedef struct {
    HkmStmt **items;
    size_t    count;
} HkmStmtList;

typedef struct {
    const char *name;
    HkmType     type;
} HkmParam;

typedef struct {
    const char *key;
    HkmExpr    *value;
} HkmObjEntry;

typedef enum {
    EXPR_INT,
    EXPR_FLOAT,
    EXPR_STR,
    EXPR_BOOL,
    EXPR_NULL,
    EXPR_THIS,
    EXPR_SUPER,
    EXPR_IDENT,
    EXPR_UNARY,
    EXPR_BINARY,
    EXPR_ASSIGN,
    EXPR_CALL,
    EXPR_NEW,
    EXPR_MEMBER,
    EXPR_INDEX,
    EXPR_LIST,
    EXPR_OBJECT,
    EXPR_LAMBDA,
    EXPR_TYPEOF,
    EXPR_INSTANCEOF
} HkmExprKind;

struct HkmExpr {
    HkmExprKind kind;
    int         line;
    int         col;
    union {
        int64_t     int_val;
        double      float_val;
        struct { const char *data; size_t len; } str_val;
        bool        bool_val;
        const char *ident;
        struct { HkmTokKind op; HkmExpr *operand; } unary;
        struct { HkmTokKind op; HkmExpr *left; HkmExpr *right; } binary;
        struct { HkmTokKind op; HkmExpr *target; HkmExpr *value; } assign;
        struct { HkmExpr *callee; HkmExpr **args; size_t arg_count; } call;
        struct { const char *mod_alias; const char *class_name; HkmExpr **args; size_t arg_count; } new_e;
        struct { HkmExpr *object; const char *prop; } member;
        struct { HkmExpr *object; HkmExpr *index; } index;
        struct { HkmExpr **elems; size_t count; } list;
        struct { HkmObjEntry *entries; size_t count; } obj;
        struct {
            HkmParam   *params;
            size_t      param_count;
            HkmType     ret_type;
            bool        is_block;
            HkmExpr    *body_expr;
            HkmStmtList body_stmts;
            int         lambda_id;
        } lambda;
        struct { HkmExpr *operand; } typeof_e;
        struct { HkmExpr *left; const char *class_name; } instanceof_e;
    } u;
};

typedef struct {
    const char *orig_name;
    const char *local_name;
} HkmImportSym;

typedef struct {
    const char *name;
    HkmType     type;
    HkmExpr    *init;
} HkmClassField;

typedef struct {
    const char *name;
    HkmParam   *params;
    size_t      param_count;
    HkmType     ret_type;
    HkmStmtList body;
    bool        is_async;
    int         line;
} HkmFnDecl;

typedef enum {
    STMT_VAR,
    STMT_FN,
    STMT_CLASS,
    STMT_IMPORT_MOD,   /* 南北绿豆 "path" [叫 alias] or 南北绿豆 Stdlib [叫 alias] */
    STMT_IMPORT_NAMED, /* 白嫖 "path" 的 s1 [叫 a1], ... */
    STMT_IF,
    STMT_WHILE,
    STMT_FOR_IN,
    STMT_RETURN,
    STMT_BREAK,
    STMT_CONTINUE,
    STMT_TRY,
    STMT_THROW,
    STMT_PANIC,
    STMT_TODO,
    STMT_EXIT,
    STMT_RESET,
    STMT_BLOCK,
    STMT_EXPR
} HkmStmtKind;

struct HkmStmt {
    HkmStmtKind kind;
    int         line;
    int         col;
    bool        is_export;
    bool        has_miao;
    union {
        struct {
            const char *name;
            HkmType     type;
            HkmExpr    *init;
        } var_s;
        HkmFnDecl fn_s;
        struct {
            const char    *name;
            const char    *base_name; /* NULL if none */
            HkmClassField *fields;
            size_t         field_count;
            HkmFnDecl     *methods;
            size_t         method_count;
        } class_s;
        struct {
            bool        is_file;
            const char *spec;   /* file path or stdlib module name */
            const char *alias;  /* local binding name */
            int         resolved_mod_id;
        } import_mod;
        struct {
            const char   *path;
            HkmImportSym *syms;
            size_t        sym_count;
            int           resolved_mod_id;
        } import_named;
        struct {
            HkmExpr    *cond;
            HkmStmtList then_b;
            bool        has_else;
            HkmStmtList else_b;
        } if_s;
        struct {
            HkmExpr    *cond;
            HkmStmtList body;
        } while_s;
        struct {
            const char *var_name;
            HkmExpr    *iter;
            HkmStmtList body;
        } for_in_s;
        struct {
            HkmExpr *value; /* NULL if bare return */
        } return_s;
        struct {
            HkmStmtList try_b;
            bool        has_catch;
            const char *catch_var;
            HkmStmtList catch_b;
            bool        has_finally;
            HkmStmtList finally_b;
        } try_s;
        struct {
            HkmExpr *value;
        } expr_s;
        HkmStmtList block_s;
    } u;
};

/* ---- Multi-File Module & Program ---- */

typedef struct {
    int         id;
    const char *path;       /* canonical or normalized path */
    const char *dir;        /* directory of file */
    HkmStmtList stmts;
    int         error_count;
} HkmModule;

typedef struct {
    HkmArena    arena;
    HkmModule **mods;       /* ordered in DFS post-order (deps first, entry last) */
    size_t      mod_count;
    size_t      mod_cap;
    bool        strict_cat; /* --严格猫德 */
    int         error_count;
    int         next_lambda_id;
} HkmProgram;

HkmProgram *hkm_program_new(bool strict_cat);
void        hkm_program_free(HkmProgram *prog);
int         hkm_load_module(HkmProgram *prog, const char *filepath);

/* ---- Codegen & Driver ---- */

bool hkm_codegen_c(HkmProgram *prog, const char *out_c_path);
bool hkm_compile_c_to_bin(const char *c_path, const char *out_bin_path);
char *hkm_read_entire_file(const char *path, size_t *out_len);

#endif /* HAKIMI_STAGE0_H */
