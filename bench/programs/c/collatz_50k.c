#include <stdint.h>
#include <stdio.h>

__attribute__((noinline))
static int64_t collatz(int64_t limit) {
    int64_t total_steps = 0;
    for (int64_t current = 1; current <= limit; current++) {
        int64_t n = current;
        while (n != 1) {
            if (n % 2 == 0) {
                n = n / 2;
            } else {
                n = n * 3 + 1;
            }
            total_steps++;
        }
    }
    return total_steps;
}

int main(void) {
    printf("%lld\n", (long long)collatz(50000));
    return 0;
}
