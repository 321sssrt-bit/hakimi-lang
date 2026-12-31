#include <stdint.h>
#include <stdio.h>

__attribute__((noinline))
static int64_t primes(int64_t limit) {
    int64_t count = 0;
    for (int64_t n = 2; n <= limit; n++) {
        int is_prime = 1;
        for (int64_t d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                is_prime = 0;
                break;
            }
        }
        if (is_prime) count++;
    }
    return count;
}

int main(void) {
    printf("%lld\n", (long long)primes(30000));
    return 0;
}
