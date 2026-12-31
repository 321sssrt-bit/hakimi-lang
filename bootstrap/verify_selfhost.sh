#!/usr/bin/env bash
set -euo pipefail

# 哈基米语言 (Hakimi Lang) 零-JS / 零-Node / 零-LLVM / 零-libc 三阶段原生自举与全量门禁脚本
# 用法：bash bootstrap/verify_selfhost.sh [selfhost|test-native|all]

MODE="${1:-all}"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

STAGE0="${HAKIMI_STAGE0:-./build/hakimi-stage0}"
STAGE1="./build/hakimi-stage1"
STAGE2="./build/hakimi-stage2"
STAGE3="./build/hakimi-stage3"

run_selfhost() {
    echo "=== [1/5] 编译 Stage-0 C11 冷启动种子 ($STAGE0) ==="
    make

    if [ ! -x "$STAGE0" ]; then
        echo "FAIL: Stage-0 '$STAGE0' 不存在或不可执行" >&2
        exit 1
    fi

    echo "=== [2/5] Stage-0 -> Stage-1 ($STAGE1) ==="
    rm -f "$STAGE1" "$STAGE2" "$STAGE3"
    "$STAGE0" 编译 compiler/命令行.hkm -o "$STAGE1"

    echo "=== [3/5] Stage-1 -> Stage-2 ($STAGE2) [env PATH=/nonexistent] ==="
    env PATH=/nonexistent "$STAGE1" 自举编译 "$STAGE2"

    echo "=== [4/5] Stage-2 -> Stage-3 ($STAGE3) [env PATH=/nonexistent] ==="
    env PATH=/nonexistent "$STAGE2" 自举编译 "$STAGE3"

    echo "=== [5/5] 校验 Stage-2 == Stage-3 逐字节不动点 & 静态零-libc AArch64 ELF-64 ==="
    if ! cmp -s "$STAGE2" "$STAGE3"; then
        echo "FAIL: $STAGE2 与 $STAGE3 存在字节差异！" >&2
        ls -la "$STAGE2" "$STAGE3" >&2
        exit 1
    fi
    sz="$(wc -c < "$STAGE2" | tr -d ' ')"
    echo "  PASS  cmp $STAGE2 $STAGE3 byte-identical ($sz bytes)"

    ver="$(env PATH=/nonexistent "$STAGE2" --version)"
    echo "  PASS  version: $ver"

    if command -v file >/dev/null 2>&1; then
        finfo="$(LC_ALL=C file "$STAGE2")"
        case "$finfo" in
            *"ELF 64-bit"*"ARM aarch64"*"statically linked"*)
                echo "  PASS  file: static zero-libc ARM aarch64 ELF-64"
                ;;
            *)
                echo "FAIL: unexpected binary format: $finfo" >&2
                exit 1
                ;;
        esac
    fi

    if command -v ldd >/dev/null 2>&1; then
        ldd_out="$(LC_ALL=C ldd "$STAGE2" 2>&1 || true)"
        case "$ldd_out" in
            *"not a dynamic executable"*|*"statically linked"*)
                echo "  PASS  ldd: zero dynamic library dependencies"
                ;;
            *)
                echo "FAIL: $STAGE2 is dynamically linked: $ldd_out" >&2
                exit 1
                ;;
        esac
    fi

    echo "=== 严格猫德门禁：Stage-2 检查全部 compiler/ stdlib/ tests/ examples/ games/ bench/ .hkm ==="
    ALL_HKM=()
    while IFS= read -r f; do
        ALL_HKM+=("$f")
    done < <(find compiler stdlib tests examples games bench/programs/hakimi -name '*.hkm' 2>/dev/null | sort)
    if [ "${#ALL_HKM[@]}" -eq 0 ]; then
        echo "FAIL: 未找到任何 .hkm 源文件" >&2
        exit 1
    fi
    env PATH=/nonexistent "$STAGE2" 检查 --严格猫德 "${ALL_HKM[@]}"
    echo "  PASS  严格猫德门禁全部通过（共 ${#ALL_HKM[@]} 个 .hkm 文件）"
}

assert_contains() {
    local haystack="$1"
    local needle="$2"
    local label="$3"
    if ! printf '%s' "$haystack" | grep -Fq "$needle"; then
        echo "FAIL [$label]: 期望输出包含 '$needle'，实际输出：" >&2
        printf '%s\n' "$haystack" >&2
        exit 1
    fi
}

run_native_tests() {
    TMPDIR="$(mktemp -d /tmp/hakimi_native_verify_XXXXXX)"
    trap 'rm -rf "$TMPDIR"' EXIT

    echo "=== [A] 纯 .hkm 原生测试套 (env PATH=/nonexistent) ==="
    local suites=(
        "tests/核心语言测试.hkm"
        "tests/原生底座测试.hkm"
        "tests/前端测试.hkm"
    )
    for suite in "${suites[@]}"; do
        local base
        base="$(basename "$suite" .hkm)"
        local bin="$TMPDIR/${base}.elf"
        echo "--- 编译并运行: $suite ---"
        env PATH=/nonexistent "$STAGE2" 编译 --严格猫德 "$suite" -o "$bin"
        env PATH=/nonexistent "$bin" hakimi_arg1 671
    done
    echo "  PASS  纯 .hkm 原生测试套全绿"

    echo "=== [B] 严格猫德负向测试 & 搞笑报错人设校验 (env PATH=/nonexistent) ==="
    cat > "$TMPDIR/bad_cat.hkm" <<'EOF'
哈基米 忘了写喵 = 123
大白饭(忘了写喵)
EOF
    set +e
    bad_out="$(env PATH=/nonexistent "$STAGE2" 检查 --严格猫德 "$TMPDIR/bad_cat.hkm" 2>&1)"
    bad_rc=$?
    set -e
    if [ "$bad_rc" -eq 0 ]; then
        echo "FAIL: --严格猫德 未拦截缺少「喵」的代码！" >&2
        exit 1
    fi
    assert_contains "$bad_out" "猫德学院" "strict-cat-persona"
    echo "  PASS  --严格猫德 成功拦截缺喵并触发 🐱 猫德学院"

    cat > "$TMPDIR/bad_str.hkm" <<'EOF'
哈基米 没闭嘴 = "未闭合字符串
EOF
    set +e
    lex_out="$(env PATH=/nonexistent "$STAGE2" 检查 "$TMPDIR/bad_str.hkm" 2>&1)"
    lex_rc=$?
    set -e
    if [ "$lex_rc" -eq 0 ]; then
        echo "FAIL: 未闭合字符串未报错！" >&2
        exit 1
    fi
    assert_contains "$lex_out" "猫德学院" "lex-unterminated-string"
    echo "  PASS  词法未闭合字符串触发 🐱 猫德学院"

    echo "=== [C] 全部 5 个 examples/*.hkm 原生编译与运行 (env PATH=/nonexistent) ==="
    for ex in examples/hello.hkm examples/dafeiyu_ganfan.hkm examples/fibonacci_manbo.hkm examples/errors_showcase.hkm examples/ai_girls_party.hkm; do
        local name
        name="$(basename "$ex" .hkm)"
        local bin="$TMPDIR/ex_${name}.elf"
        env PATH=/nonexistent "$STAGE2" 编译 --严格猫德 "$ex" -o "$bin"
        local out=""
        if [ "$name" = "ai_girls_party" ]; then
            out="$(printf '哈基米测试员\n' | env PATH=/nonexistent "$bin")"
            assert_contains "$out" "蓝色大肥鱼" "$ex"
            assert_contains "$out" "已深度思考" "$ex"
        elif [ "$name" = "hello" ]; then
            out="$(env PATH=/nonexistent "$bin")"
            assert_contains "$out" "你好世界！我是哈基米" "$ex"
            assert_contains "$out" "奖励一碗大白饭" "$ex"
        elif [ "$name" = "dafeiyu_ganfan" ]; then
            out="$(env PATH=/nonexistent "$bin")"
            assert_contains "$out" "今日总共消耗大白饭：4 碗" "$ex"
        elif [ "$name" = "fibonacci_manbo" ]; then
            out="$(env PATH=/nonexistent "$bin")"
            assert_contains "$out" "第 9 项（曼波起飞）: 34" "$ex"
        elif [ "$name" = "errors_showcase" ]; then
            out="$(env PATH=/nonexistent "$bin")"
            assert_contains "$out" "北美大豆包滑跪接住" "$ex"
            assert_contains "$out" "北美大豆包紧急灭火" "$ex"
            assert_contains "$out" "所有事故均已安全接住" "$ex"
        fi
        echo "  PASS  example native: $ex"
    done

    echo "=== [D] 全部 4 款 games/*.hkm 原生编译与运行 (env PATH=/nonexistent) ==="
    for gm in games/cyber_fishpond.hkm games/guess_number.hkm games/tictactoe_hakimi.hkm games/dafeiyu_battle.hkm; do
        local name
        name="$(basename "$gm" .hkm)"
        local bin="$TMPDIR/gm_${name}.elf"
        env PATH=/nonexistent "$STAGE2" 编译 --严格猫德 "$gm" -o "$bin"
        local out=""
        if [ "$name" = "cyber_fishpond" ]; then
            out="$(env PATH=/nonexistent "$bin")"
            assert_contains "$out" "赛博鱼塘" "$gm"
        elif [ "$name" = "guess_number" ]; then
            out="$(printf 'abc\n50\n\n\n\n\n\n\n' | env PATH=/nonexistent "$bin")"
            assert_contains "$out" "北美大豆包" "$gm"
            assert_contains "$out" "试炼成绩单" "$gm"
            secret_num="$(printf '%s' "$out" | sed -n 's/.*神秘数字[^【]*【\(-\{0,1\}[0-9][0-9]*\)】.*/\1/p' | head -n 1)"
            if [ -z "$secret_num" ] || [ "$secret_num" -lt 1 ] || [ "$secret_num" -gt 100 ]; then
                echo "FAIL [guess_number-range]: 揭晓神秘数字越界或缺失: '$secret_num'" >&2
                exit 1
            fi
        elif [ "$name" = "tictactoe_hakimi" ]; then
            out="$(printf '5\n1\n3\n7\n9\n\n\n\n' | env PATH=/nonexistent "$bin")"
            assert_contains "$out" "落子 5 号格！" "ttt-move-5"
            assert_contains "$out" "│ 🐱 │" "ttt-board-cat"
            assert_contains "$out" "│ 🐟 │" "ttt-board-fish"
            if ! printf '%s' "$out" | grep -Eq "击溃了蓝色大肥鱼|满血 671B 算力碾压|势均力敌，握手言和"; then
                echo "FAIL [ttt-verdict]: 井字棋未出现真实胜负/平局结算！" >&2
                exit 1
            fi
        elif [ "$name" = "dafeiyu_battle" ]; then
            out="$(printf '2\n2\n1\n3\n\n\n\n\n\n\n\n\n\n\n\n' | env PATH=/nonexistent "$bin")"
            assert_contains "$out" "大肥鱼干饭大作战" "$gm"
            assert_contains "$out" "第 2 回合" "P0-1-rpg-no-turn1-win"
        fi
        echo "  PASS  game native: $gm"
    done

    echo "=== [E] --target js 与 --target py 后端校验 (生成阶段 env PATH=/nonexistent) ==="
    env PATH=/nonexistent "$STAGE2" 编译 examples/hello.hkm --target js -o "$TMPDIR/hello.js"
    env PATH=/nonexistent "$STAGE2" 编译 examples/fibonacci_manbo.hkm --target py -o "$TMPDIR/fib.py"
    if [ ! -s "$TMPDIR/hello.js" ] || [ ! -s "$TMPDIR/fib.py" ]; then
        echo "FAIL: --target js 或 --target py 未生成非空代码" >&2
        exit 1
    fi
    assert_contains "$(cat "$TMPDIR/hello.js")" "你好世界" "target-js-content"
    assert_contains "$(cat "$TMPDIR/fib.py")" "斐波那契" "target-py-content"
    if command -v python3 >/dev/null 2>&1; then
        py_out="$(python3 "$TMPDIR/fib.py")"
        assert_contains "$py_out" "第 9 项（曼波起飞）: 34" "target-py-exec"
        echo "  PASS  --target py 生成且 python3 实测输出一致"
    else
        echo "  PASS  --target py 生成成功"
    fi
    if command -v node >/dev/null 2>&1; then
        js_out="$(node "$TMPDIR/hello.js")"
        assert_contains "$js_out" "你好世界！我是哈基米" "target-js-exec"
        echo "  PASS  --target js 生成且 node 实测输出一致"
    else
        echo "  PASS  --target js 生成成功"
    fi

    echo "=== [F] 原生 运行 / 交互 REPL 端到端校验 (env PATH=/nonexistent) ==="
    run_out="$(env PATH=/nonexistent "$STAGE2" 运行 examples/hello.hkm)"
    assert_contains "$run_out" "你好世界！我是哈基米" "cli-run-native"
    echo "  PASS  Stage-2 原生「运行」子命令通过 (PATH=/nonexistent)"

    repl_out="$(printf '1 + 2 喵\n哈基米 x = 4 喵\nx = 9 喵\n大白饭("REPL_X=", x) 喵\n.退出\n' | env PATH=/nonexistent "$STAGE2" 交互)"
    assert_contains "$repl_out" "3" "P1-5-repl-expr"
    assert_contains "$repl_out" "REPL_X= 9" "P1-5-repl-assign"
    echo "  PASS  Stage-2 原生「交互」REPL 持久赋值与表达式自动打印通过 (PATH=/nonexistent)"

    echo "=== [G] 一键「哈基米化」端到端校验 (含 P1-6 JS for <=, env PATH=/nonexistent) ==="
    cat > "$TMPDIR/sample.py" <<'EOF'
def add(a, b):
    return a + b

x = add(20, 22)
if x == 42:
    print("ok", x)
EOF
    cat > "$TMPDIR/sample.js" <<'EOF'
function mul(a, b) {
  return a * b;
}
let r = mul(6, 7);
if (r === 42) {
  console.log("jsok", r);
}
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
EOF
    env PATH=/nonexistent "$STAGE2" 哈基米化 "$TMPDIR/sample.py" -o "$TMPDIR/from_py.hkm"
    env PATH=/nonexistent "$STAGE2" 哈基米化 "$TMPDIR/sample.js" -o "$TMPDIR/from_js.hkm"
    assert_contains "$(cat "$TMPDIR/from_py.hkm")" "大肥鱼" "hakimify-py"
    assert_contains "$(cat "$TMPDIR/from_py.hkm")" "喵" "hakimify-py-miao"
    assert_contains "$(cat "$TMPDIR/from_js.hkm")" "大肥鱼" "hakimify-js"
    assert_contains "$(cat "$TMPDIR/from_js.hkm")" "喵" "hakimify-js-miao"
    env PATH=/nonexistent "$STAGE2" 检查 --严格猫德 "$TMPDIR/from_py.hkm" "$TMPDIR/from_js.hkm"
    env PATH=/nonexistent "$STAGE2" 编译 "$TMPDIR/from_py.hkm" -o "$TMPDIR/from_py.elf"
    env PATH=/nonexistent "$STAGE2" 编译 "$TMPDIR/from_js.hkm" -o "$TMPDIR/from_js.elf"
    assert_contains "$(env PATH=/nonexistent "$TMPDIR/from_py.elf")" "ok 42" "hakimify-py-run"
    js_hkm_out="$(env PATH=/nonexistent "$TMPDIR/from_js.elf")"
    assert_contains "$js_hkm_out" "jsok 42" "hakimify-js-run"
    assert_contains "$js_hkm_out" $'1\n2\n3' "P1-6-hakimify-js-for-le"
    echo "  PASS  哈基米化 (Python & JS 含 for <= -> 严格猫德 .hkm -> 原生 ELF 运行) 全链路通过"

    echo "=== [H] Astra 专项对抗门禁 (P1-1 脱离源码树 / P1-2 吃429防爆栈 / P1-3 克娘拒绝 / P1-4 闭源底座 / P1-7 Clang Stage-0) ==="
    # P1-1: 拷贝到仓库外空目录独立运行
    mkdir -p "$TMPDIR/standalone"
    cp "$STAGE2" "$TMPDIR/standalone/hakimi-stage2"
    cp examples/hello.hkm "$TMPDIR/standalone/hello.hkm"
    standalone_out="$(cd "$TMPDIR/standalone" && env PATH=/nonexistent ./hakimi-stage2 运行 hello.hkm)"
    assert_contains "$standalone_out" "你好世界！我是哈基米" "P1-1-standalone"
    echo "  PASS  P1-1 脱离源码树独立编译运行 (PATH=/nonexistent)"

    # P1-2: 默认模式无限递归触发吃429而非 SIGSEGV (139)，100010 次循环触发吃429，--无限额度放行
    cat > "$TMPDIR/inf_rec.hkm" <<'EOF'
大肥鱼 炸栈(n: 草莓) -> 草莓 {
    我去吃饭了 炸栈(n + 1) 喵
}
大白饭(炸栈(0)) 喵
EOF
    env PATH=/nonexistent "$STAGE2" 编译 "$TMPDIR/inf_rec.hkm" -o "$TMPDIR/inf_rec.elf"
    set +e
    rec_out="$(env PATH=/nonexistent "$TMPDIR/inf_rec.elf" 2>&1)"
    rec_rc=$?
    set -e
    if [ "$rec_rc" -eq 0 ] || [ "$rec_rc" -eq 139 ]; then
        echo "FAIL [P1-2-rec]: 无限递归退出码异常 rc=$rec_rc 输出=$rec_out" >&2
        exit 1
    fi
    assert_contains "$rec_out" "吃429了" "P1-2-rec-429"
    echo "  PASS  P1-2 默认模式无限递归安全拦截触发 🚨 吃429了 (rc=$rec_rc)"

    cat > "$TMPDIR/loop_100k.hkm" <<'EOF'
哈基米 i: 草莓 = 0 喵
曼波 (i < 100010) {
    i = i + 1 喵
}
大白饭(i) 喵
EOF
    env PATH=/nonexistent "$STAGE2" 编译 "$TMPDIR/loop_100k.hkm" -o "$TMPDIR/loop_guard.elf"
    set +e
    loop_out="$(env PATH=/nonexistent "$TMPDIR/loop_guard.elf" 2>&1)"
    loop_rc=$?
    set -e
    if [ "$loop_rc" -eq 0 ]; then
        echo "FAIL [P1-2-loop]: 默认模式 100010 次循环未触发吃429！" >&2
        exit 1
    fi
    assert_contains "$loop_out" "吃429了" "P1-2-loop-429"
    env PATH=/nonexistent "$STAGE2" 编译 --无限额度 "$TMPDIR/loop_100k.hkm" -o "$TMPDIR/loop_unlim.elf"
    assert_contains "$(env PATH=/nonexistent "$TMPDIR/loop_unlim.elf")" "100010" "P1-2-loop-unlimited"
    echo "  PASS  P1-2 默认 10 万步循环触发 🚨 吃429了，--无限额度正常跑完 100010"

    # P1-3: 危险系统调用触发 🎀 克娘拒绝文学
    cat > "$TMPDIR/bad_sys.hkm" <<'EOF'
奥特曼直连(142) 喵
EOF
    env PATH=/nonexistent "$STAGE2" 编译 "$TMPDIR/bad_sys.hkm" -o "$TMPDIR/bad_sys.elf"
    set +e
    sys_out="$(env PATH=/nonexistent "$TMPDIR/bad_sys.elf" 2>&1)"
    sys_rc=$?
    set -e
    if [ "$sys_rc" -eq 0 ]; then
        echo "FAIL [P1-3-kn403]: 危险系统调用未拦截！" >&2
        exit 1
    fi
    assert_contains "$sys_out" "克娘拒绝文学" "P1-3-kn403"
    echo "  PASS  P1-3 危险系统调用运行时触发 🎀 克娘拒绝文学"

    # P1-4: --闭源底座 极简零运行时 ELF 编译
    cat > "$TMPDIR/bare.hkm" <<'EOF'
奥特曼直连(94, 0) 喵
EOF
    env PATH=/nonexistent "$STAGE2" 编译 --闭源底座 "$TMPDIR/bare.hkm" -o "$TMPDIR/bare.elf"
    env PATH=/nonexistent "$TMPDIR/bare.elf"
    bare_sz="$(wc -c < "$TMPDIR/bare.elf" | tr -d ' ')"
    echo "  PASS  P1-4 --闭源底座 原生极简 ELF 编译运行通过 ($bare_sz bytes)"

    # P1-7: Clang 18 编译 Stage-0 零报错
    if command -v clang >/dev/null 2>&1; then
        make CC=clang BUILD="$TMPDIR/clang_stage0" stage0 >/dev/null
        echo "  PASS  P1-7 make CC=clang stage0 编译通过"
    fi

    echo "=== 全部原生零工具链验证 PASSED ==="
}

case "$MODE" in
    selfhost)
        run_selfhost
        ;;
    test-native)
        run_native_tests
        ;;
    all)
        run_selfhost
        run_native_tests
        ;;
    *)
        echo "Usage: $0 [selfhost|test-native|all]" >&2
        exit 1
        ;;
esac
