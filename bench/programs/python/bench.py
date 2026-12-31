#!/usr/bin/env python3
import json
import sys
import time


def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)


def collatz(limit):
    total_steps = 0
    current = 1
    while current <= limit:
        n = current
        while n != 1:
            if n % 2 == 0:
                n = n // 2
            else:
                n = n * 3 + 1
            total_steps = total_steps + 1
        current = current + 1
    return total_steps


def primes(limit):
    count = 0
    n = 2
    while n <= limit:
        is_prime = True
        d = 2
        while d * d <= n:
            if n % d == 0:
                is_prime = False
                break
            d = d + 1
        if is_prime:
            count = count + 1
        n = n + 1
    return count


def loop_sum(limit):
    total = 0
    i = 1
    while i <= limit:
        total = total + i
        i = i + 1
    return total


def run_case(fn, arg, runs):
    # 1 warmup
    fn(arg)
    times = []
    checksum = 0
    for _ in range(runs):
        t0 = time.perf_counter()
        checksum = fn(arg)
        t1 = time.perf_counter()
        times.append(round((t1 - t0) * 1000.0, 6))
    med = sorted(times)[runs // 2]
    return {
        "checksum": checksum,
        "median_ms": round(med, 6),
        "runs_ms": times,
    }


def main():
    args = sys.argv[1:]
    fib_n = int(args[0]) if len(args) > 0 else 30
    collatz_n = int(args[1]) if len(args) > 1 else 50000
    primes_n = int(args[2]) if len(args) > 2 else 30000
    loop_n = int(args[3]) if len(args) > 3 else 500000
    runs = int(args[4]) if len(args) > 4 else 3

    out = {
        "fib": run_case(fib, fib_n, runs),
        "collatz": run_case(collatz, collatz_n, runs),
        "primes": run_case(primes, primes_n, runs),
        "loop_sum": run_case(loop_sum, loop_n, runs),
    }
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
