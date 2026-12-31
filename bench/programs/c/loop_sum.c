#include <stdint.h>
#include <stdio.h>

__attribute__((noinline))
static int64_t loop_sum(int64_t limit) {
    int64_t total = 0;
    for (int64_t i = 1; i <= limit; i++) {
        total += i;
    }
    return total;
}

int main(void) {
    printf("%lld\n", (long long)loop_sum(500000));
    return 0;
}
