#!/usr/bin/env bash
set -euo pipefail

# 哈基米语言 (Hakimi Lang) 三阶段自举与全量门禁验证脚本（对标 tas/bootstrap/verify_selfhost.sh）
# 用法：bash bootstrap/verify_selfhost.sh [selfhost|all]

MODE="${1:-selfhost}"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

STAGE0_BUILD="build/stage0"
STAGE1="build/stage1"
STAGE2="build/stage2"
STAGE3="build/stage3"

echo "=== [1/5] 编译 Stage-0 TypeScript 冷启动种子 ==="
./node_modules/.bin/tsc

echo "=== [2/5] Stage-0 -> Stage-1（严格猫德编译全部 14 个纯 .hkm 模块） ==="
rm -rf "$STAGE1" "$STAGE2" "$STAGE3"
node "$STAGE0_BUILD/bootstrap-build.js" "$STAGE1"

echo "=== [3/5] Stage-1 -> Stage-2（脱离 Stage-0，纯 .hkm 自举编译） ==="
node "$STAGE1/compiler/命令行.mjs" 自举编译 "$STAGE2"

echo "=== [4/5] Stage-2 -> Stage-3（二次自举，准备不动点比对） ==="
node "$STAGE2/compiler/命令行.mjs" 自举编译 "$STAGE3"

echo "=== [5/5] 逐字节核对 Stage-2 == Stage-3 不动点 ==="
if ! diff -ru "$STAGE2" "$STAGE3"; then
    echo "FAIL: Stage-2 与 Stage-3 存在差异！" >&2
    exit 1
fi
FILE_COUNT="$(find "$STAGE2" -type f | wc -l | tr -d ' ')"
echo "  PASS  Stage-2 == Stage-3 逐字节完全一致（共 $FILE_COUNT 个文件）"

echo "=== 门禁：Stage-2 对全部自举 .hkm 源码执行 --严格猫德 检查 ==="
ALL_HKM=()
while IFS= read -r f; do
    ALL_HKM+=("$f")
done < <(find stdlib compiler -name '*.hkm' | sort)
if [ -d tests ]; then
    while IFS= read -r f; do
        ALL_HKM+=("$f")
    done < <(find tests -name '*.hkm' | sort)
fi
node "$STAGE2/compiler/命令行.mjs" 检查 --严格猫德 "${ALL_HKM[@]}"

# 同步 Stage-2 到 dist/ 供 CLI / Playground / bench 直接使用
rm -rf dist
cp -r "$STAGE2" dist
echo "  PASS  已同步 Stage-2 自举产物到 dist/"

if [ "$MODE" = "all" ]; then
    echo "=== 运行纯 .hkm 全量测试套（由 Stage-2 编译并执行） ==="
    node "$STAGE2/compiler/命令行.mjs" 运行模块 tests/编译器测试.hkm "$STAGE2"
fi
