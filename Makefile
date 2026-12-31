CC      ?= gcc
CFLAGS  ?= -std=c11 -O2 -Wall -Wextra
BUILD   := build
STAGE0  := $(BUILD)/hakimi-stage0
STAGE1  := $(BUILD)/hakimi-stage1
STAGE2  := $(BUILD)/hakimi-stage2
STAGE3  := $(BUILD)/hakimi-stage3

SRCS := stage0/lexer.c \
        stage0/parser.c \
        stage0/codegen.c \
        stage0/main.c

OBJS := $(patsubst stage0/%.c,$(BUILD)/s0_%.o,$(SRCS))
HDRS := stage0/hakimi.h stage0/runtime_c.h

.PHONY: all stage0 stage1 selfhost test bench clean

all: $(STAGE0)

stage0: $(STAGE0)

$(BUILD):
	@mkdir -p $(BUILD)

$(BUILD)/s0_%.o: stage0/%.c $(HDRS) | $(BUILD)
	$(CC) $(CFLAGS) -c $< -o $@

$(STAGE0): $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o $@

stage1: $(STAGE0)
	./$(STAGE0) 编译 compiler/命令行.hkm -o $(STAGE1)

selfhost: $(STAGE0)
	@bash bootstrap/verify_selfhost.sh selfhost

test: $(STAGE0)
	@bash bootstrap/verify_selfhost.sh all

bench: $(STAGE0)
	@bash bench/run_native_bench.sh

clean:
	rm -rf $(BUILD) a.out
