import { performance } from 'node:perf_hooks';

function fib(n) {
  if (n <= 1) {
    return n;
  }
  return fib(n - 1) + fib(n - 2);
}

function collatz(limit) {
  let totalSteps = 0;
  let current = 1;
  while (current <= limit) {
    let n = current;
    while (n !== 1) {
      if (n % 2 === 0) {
        n = n / 2;
      } else {
        n = n * 3 + 1;
      }
      totalSteps = totalSteps + 1;
    }
    current = current + 1;
  }
  return totalSteps;
}

function primes(limit) {
  let count = 0;
  let n = 2;
  while (n <= limit) {
    let isPrime = true;
    let d = 2;
    while (d * d <= n) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
      d = d + 1;
    }
    if (isPrime) {
      count = count + 1;
    }
    n = n + 1;
  }
  return count;
}

function loopSum(limit) {
  let total = 0;
  let i = 1;
  while (i <= limit) {
    total = total + i;
    i = i + 1;
  }
  return total;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function runCase(fn, arg, runs) {
  // 3 warmups for steady-state V8 TurboFan JIT
  for (let w = 0; w < 3; w++) fn(arg);
  const times = [];
  let checksum = 0;
  for (let r = 0; r < runs; r++) {
    const t0 = performance.now();
    checksum = fn(arg);
    const t1 = performance.now();
    times.push(Number((t1 - t0).toFixed(6)));
  }
  return {
    checksum,
    median_ms: Number(median(times).toFixed(6)),
    runs_ms: times,
  };
}

const args = process.argv.slice(2);
const fibN = Number(args[0] ?? 30);
const collatzN = Number(args[1] ?? 50000);
const primesN = Number(args[2] ?? 30000);
const loopN = Number(args[3] ?? 500000);
const runs = Number(args[4] ?? 3);

const out = {
  fib: runCase(fib, fibN, runs),
  collatz: runCase(collatz, collatzN, runs),
  primes: runCase(primes, primesN, runs),
  loop_sum: runCase(loopSum, loopN, runs),
};

console.log(JSON.stringify(out, null, 2));
