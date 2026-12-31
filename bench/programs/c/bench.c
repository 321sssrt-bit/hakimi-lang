#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

static volatile int64_t g_sink = 0;

static double now_ms(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (double)ts.tv_sec * 1000.0 + (double)ts.tv_nsec / 1e6;
}

__attribute__((noinline))
static int64_t fib(int64_t n) {
    if (n <= 1) {
        return n;
    }
    return fib(n - 1) + fib(n - 2);
}

__attribute__((noinline))
static int64_t collatz(int64_t limit) {
    int64_t total_steps = 0;
    int64_t current = 1;
    while (current <= limit) {
        int64_t n = current;
        while (n != 1) {
            if (n % 2 == 0) {
                n = n / 2;
            } else {
                n = n * 3 + 1;
            }
            total_steps = total_steps + 1;
        }
        current = current + 1;
    }
    return total_steps;
}

__attribute__((noinline))
static int64_t primes(int64_t limit) {
    int64_t count = 0;
    int64_t n = 2;
    while (n <= limit) {
        int is_prime = 1;
        int64_t d = 2;
        while (d * d <= n) {
            if (n % d == 0) {
                is_prime = 0;
                break;
            }
            d = d + 1;
        }
        if (is_prime) {
            count = count + 1;
        }
        n = n + 1;
    }
    return count;
}

__attribute__((noinline))
static int64_t loop_sum(int64_t limit) {
    int64_t total = 0;
    int64_t i = 1;
    while (i <= limit) {
        total = total + i;
        i = i + 1;
    }
    return total;
}

static int cmp_double(const void *a, const void *b) {
    double da = *(const double *)a;
    double db = *(const double *)b;
    return (da > db) - (da < db);
}

typedef int64_t (*bench_fn)(int64_t);

static void run_case(const char *name, bench_fn fn, int64_t arg, int runs, int is_last) {
    /* 1 warmup */
    int64_t warm = fn(arg);
    g_sink ^= warm;

    double times[16];
    double sorted[16];
    int64_t checksum = 0;

    for (int r = 0; r < runs; r++) {
        double t0 = now_ms();
        checksum = fn(arg);
        double t1 = now_ms();
        g_sink ^= checksum;
        times[r] = t1 - t0;
        sorted[r] = times[r];
    }

    qsort(sorted, (size_t)runs, sizeof(double), cmp_double);
    double median = sorted[runs / 2];

    printf("  \"%s\": {\"checksum\": %lld, \"median_ms\": %.6f, \"runs_ms\": [", name, (long long)checksum, median);
    for (int r = 0; r < runs; r++) {
        printf("%.6f%s", times[r], r + 1 < runs ? ", " : "");
    }
    printf("]}%s\n", is_last ? "" : ",");
}

int main(int argc, char **argv) {
    int64_t fib_n = argc > 1 ? atoll(argv[1]) : 30;
    int64_t collatz_n = argc > 2 ? atoll(argv[2]) : 50000;
    int64_t primes_n = argc > 3 ? atoll(argv[3]) : 30000;
    int64_t loop_n = argc > 4 ? atoll(argv[4]) : 500000;
    int runs = argc > 5 ? atoi(argv[5]) : 3;
    if (runs < 1) runs = 1;
    if (runs > 15) runs = 15;

    printf("{\n");
    run_case("fib", fib, fib_n, runs, 0);
    run_case("collatz", collatz, collatz_n, runs, 0);
    run_case("primes", primes, primes_n, runs, 0);
    run_case("loop_sum", loop_sum, loop_n, runs, 1);
    printf("}\n");
    return 0;
}
