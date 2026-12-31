#define _XOPEN_SOURCE 700
#include "hakimi.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

static void print_help(void) {
    printf(
        "\n"
        "🐱 哈基米语言 (Hakimi Lang) Stage-0 C11 种子编译器 v%s 🐟🍚\n"
        "\n"
        "用法：\n"
        "  hakimi-stage0 编译|build <文件.hkm> [-o <输出>] [--严格猫德] [--emit-c <c路径>]\n"
        "  hakimi-stage0 运行|run <文件.hkm> [--严格猫德] [-- ...参数]\n"
        "  hakimi-stage0 检查|check <文件.hkm...> [--严格猫德]\n"
        "  hakimi-stage0 自举编译 [输出路径]\n"
        "  hakimi-stage0 <文件.hkm> [--严格猫德]\n"
        "  hakimi-stage0 --help | -h | --version | -v\n"
        "\n",
        HKM_STAGE0_VERSION
    );
}

static int run_compiled_binary(const char *bin_path, int prog_argc, char **prog_argv) {
    pid_t pid = fork();
    if (pid < 0) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {
        char **av = (char **)malloc((size_t)(prog_argc + 2) * sizeof(char *));
        av[0] = (char *)bin_path;
        for (int i = 0; i < prog_argc; i++) av[i + 1] = prog_argv[i];
        av[prog_argc + 1] = NULL;
        execv(bin_path, av);
        perror("execv");
        _exit(127);
    }
    int status = 0;
    if (waitpid(pid, &status, 0) < 0) return 1;
    if (WIFEXITED(status)) return WEXITSTATUS(status);
    return 1;
}

static int cmd_build(int argc, char **argv, bool is_selfhost) {
    const char *input = is_selfhost ? "compiler/命令行.hkm" : NULL;
    const char *output = is_selfhost ? "build/hakimi-stage1" : "a.out";
    const char *emit_c = NULL;
    bool strict_cat = false;

    for (int i = 0; i < argc; i++) {
        if (strcmp(argv[i], "-o") == 0 || strcmp(argv[i], "--out") == 0 || strcmp(argv[i], "--输出") == 0) {
            if (i + 1 < argc) output = argv[++i];
        } else if (strcmp(argv[i], "--emit-c") == 0) {
            if (i + 1 < argc) emit_c = argv[++i];
        } else if (strcmp(argv[i], "--严格猫德") == 0 || strcmp(argv[i], "--strict-cat") == 0) {
            strict_cat = true;
        } else if (strcmp(argv[i], "--target") == 0 || strcmp(argv[i], "-t") == 0 || strcmp(argv[i], "--目标") == 0) {
            if (i + 1 < argc) i++; /* Stage-0 always compiles native */
        } else if (argv[i][0] != '-') {
            if (is_selfhost) output = argv[i];
            else if (!input) input = argv[i];
        }
    }

    if (!input) {
        fprintf(stderr, "🐱 请指定要编译的 .hkm 文件路径喵！\n");
        return 1;
    }

    HkmProgram *prog = hkm_program_new(strict_cat);
    hkm_load_module(prog, input);
    if (prog->error_count > 0) {
        hkm_program_free(prog);
        return 1;
    }

    char tmp_c[256];
    const char *c_path = emit_c;
    bool remove_c = false;
    if (!c_path) {
        snprintf(tmp_c, sizeof(tmp_c), "/tmp/hakimi_stage0_%d.c", (int)getpid());
        c_path = tmp_c;
        remove_c = true;
    }

    bool ok = hkm_codegen_c(prog, c_path);
    hkm_program_free(prog);
    if (!ok) {
        if (remove_c) unlink(c_path);
        return 1;
    }

    ok = hkm_compile_c_to_bin(c_path, output);
    if (remove_c) unlink(c_path);
    if (!ok) return 1;
    return 0;
}

static int cmd_run(int argc, char **argv) {
    const char *input = NULL;
    bool strict_cat = false;
    int prog_arg_start = argc;

    for (int i = 0; i < argc; i++) {
        if (strcmp(argv[i], "--") == 0) {
            prog_arg_start = i + 1;
            break;
        } else if (strcmp(argv[i], "--严格猫德") == 0 || strcmp(argv[i], "--strict-cat") == 0) {
            strict_cat = true;
        } else if (strcmp(argv[i], "--无限额度") == 0 || strcmp(argv[i], "--unlimited") == 0) {
            /* native has no artificial loop quota */
        } else if (argv[i][0] != '-' && !input) {
            input = argv[i];
        }
    }

    if (!input) {
        fprintf(stderr, "🐱 请指定要运行的 .hkm 文件路径喵！\n");
        return 1;
    }

    HkmProgram *prog = hkm_program_new(strict_cat);
    hkm_load_module(prog, input);
    if (prog->error_count > 0) {
        hkm_program_free(prog);
        return 1;
    }

    char tmp_c[256], tmp_bin[256];
    snprintf(tmp_c, sizeof(tmp_c), "/tmp/hakimi_s0_run_%d.c", (int)getpid());
    snprintf(tmp_bin, sizeof(tmp_bin), "/tmp/hakimi_s0_run_%d.bin", (int)getpid());

    bool ok = hkm_codegen_c(prog, tmp_c);
    hkm_program_free(prog);
    if (!ok) { unlink(tmp_c); return 1; }

    ok = hkm_compile_c_to_bin(tmp_c, tmp_bin);
    unlink(tmp_c);
    if (!ok) { unlink(tmp_bin); return 1; }

    int rc = run_compiled_binary(tmp_bin, argc - prog_arg_start, argv + prog_arg_start);
    unlink(tmp_bin);
    return rc;
}

static int cmd_check(int argc, char **argv) {
    bool strict_cat = false;
    int file_count = 0;
    int total_errors = 0;

    for (int i = 0; i < argc; i++) {
        if (strcmp(argv[i], "--严格猫德") == 0 || strcmp(argv[i], "--strict-cat") == 0) {
            strict_cat = true;
        }
    }
    for (int i = 0; i < argc; i++) {
        if (argv[i][0] == '-') continue;
        file_count++;
        HkmProgram *prog = hkm_program_new(strict_cat);
        hkm_load_module(prog, argv[i]);
        total_errors += prog->error_count;
        hkm_program_free(prog);
    }
    if (file_count == 0) {
        fprintf(stderr, "🐱 请指定要检查的 .hkm 文件路径喵！\n");
        return 1;
    }
    if (total_errors == 0) {
        printf("🐱 猫德检查全部通过（共 %d 个文件）喵！\n", file_count);
        return 0;
    }
    return 1;
}

int main(int argc, char **argv) {
    if (argc < 2) {
        print_help();
        return 0;
    }
    const char *cmd = argv[1];
    if (strcmp(cmd, "--help") == 0 || strcmp(cmd, "-h") == 0) {
        print_help();
        return 0;
    }
    if (strcmp(cmd, "--version") == 0 || strcmp(cmd, "-v") == 0) {
        printf("hakimi %s\n", HKM_STAGE0_VERSION);
        return 0;
    }
    if (strcmp(cmd, "编译") == 0 || strcmp(cmd, "build") == 0) {
        return cmd_build(argc - 2, argv + 2, false);
    }
    if (strcmp(cmd, "自举编译") == 0) {
        return cmd_build(argc - 2, argv + 2, true);
    }
    if (strcmp(cmd, "运行") == 0 || strcmp(cmd, "run") == 0) {
        return cmd_run(argc - 2, argv + 2);
    }
    if (strcmp(cmd, "检查") == 0 || strcmp(cmd, "check") == 0) {
        return cmd_check(argc - 2, argv + 2);
    }
    /* Default: run .hkm file directly */
    return cmd_run(argc - 1, argv + 1);
}
