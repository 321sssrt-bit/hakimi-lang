#!/usr/bin/env ruby
require 'json'

def fib(n)
  return n if n <= 1
  fib(n - 1) + fib(n - 2)
end

def collatz(limit)
  total_steps = 0
  current = 1
  while current <= limit
    n = current
    while n != 1
      if n % 2 == 0
        n = n / 2
      else
        n = n * 3 + 1
      end
      total_steps = total_steps + 1
    end
    current = current + 1
  end
  total_steps
end

def primes(limit)
  count = 0
  n = 2
  while n <= limit
    is_prime = true
    d = 2
    while d * d <= n
      if n % d == 0
        is_prime = false
        break
      end
      d = d + 1
    end
    if is_prime
      count = count + 1
    end
    n = n + 1
  end
  count
end

def loop_sum(limit)
  total = 0
  i = 1
  while i <= limit
    total = total + i
    i = i + 1
  end
  total
end

def run_case(method_sym, arg, runs)
  # 1 warmup
  send(method_sym, arg)
  times = []
  checksum = 0
  runs.times do
    t0 = Process.clock_gettime(Process::CLOCK_MONOTONIC)
    checksum = send(method_sym, arg)
    t1 = Process.clock_gettime(Process::CLOCK_MONOTONIC)
    times << ((t1 - t0) * 1000.0).round(6)
  end
  med = times.sort[runs / 2]
  {
    'checksum' => checksum,
    'median_ms' => med.round(6),
    'runs_ms' => times
  }
end

fib_n = (ARGV[0] || 30).to_i
collatz_n = (ARGV[1] || 50000).to_i
primes_n = (ARGV[2] || 30000).to_i
loop_n = (ARGV[3] || 500000).to_i
runs = (ARGV[4] || 3).to_i

out = {
  'fib' => run_case(:fib, fib_n, runs),
  'collatz' => run_case(:collatz, collatz_n, runs),
  'primes' => run_case(:primes, primes_n, runs),
  'loop_sum' => run_case(:loop_sum, loop_n, runs)
}

puts JSON.pretty_generate(out)
