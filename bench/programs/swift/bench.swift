import Dispatch
import Foundation

@inline(never)
func fib(_ n: Int) -> Int {
    if n <= 1 {
        return n
    }
    return fib(n - 1) + fib(n - 2)
}

@inline(never)
func collatz(_ limit: Int) -> Int {
    var totalSteps = 0
    var current = 1
    while current <= limit {
        var n = current
        while n != 1 {
            if n % 2 == 0 {
                n = n / 2
            } else {
                n = n * 3 + 1
            }
            totalSteps = totalSteps + 1
        }
        current = current + 1
    }
    return totalSteps
}

@inline(never)
func primes(_ limit: Int) -> Int {
    var count = 0
    var n = 2
    while n <= limit {
        var isPrime = true
        var d = 2
        while d * d <= n {
            if n % d == 0 {
                isPrime = false
                break
            }
            d = d + 1
        }
        if isPrime {
            count = count + 1
        }
        n = n + 1
    }
    return count
}

@inline(never)
func loopSum(_ limit: Int) -> Int {
    var total = 0
    var i = 1
    while i <= limit {
        total = total + i
        i = i + 1
    }
    return total
}

var gSink: Int = 0

@_optimize(none)
func opaqueArg(_ x: Int) -> Int {
    return x
}

@_optimize(none)
func blackhole(_ value: Int) {
    gSink ^= value
}

func runCase(_ name: String, _ fn: (Int) -> Int, _ arg: Int, _ runs: Int, _ isLast: Bool) {
    // 2 warmups
    blackhole(fn(opaqueArg(arg)))
    blackhole(fn(opaqueArg(arg)))

    var times: [Double] = []
    var checksum = 0
    for _ in 0..<runs {
        let n = opaqueArg(arg)
        let t0 = DispatchTime.now().uptimeNanoseconds
        checksum = fn(n)
        let t1 = DispatchTime.now().uptimeNanoseconds
        blackhole(checksum)
        times.append(Double(t1 - t0) / 1_000_000.0)
    }

    let sorted = times.sorted()
    let median = sorted[runs / 2]
    let runsStr = times.map { String(format: "%.6f", $0) }.joined(separator: ", ")
    let comma = isLast ? "" : ","
    print("  \"\(name)\": {\"checksum\": \(checksum), \"median_ms\": \(String(format: "%.6f", median)), \"runs_ms\": [\(runsStr)]}\(comma)")
}

let args = CommandLine.arguments
let fibN = args.count > 1 ? (Int(args[1]) ?? 30) : 30
let collatzN = args.count > 2 ? (Int(args[2]) ?? 50000) : 50000
let primesN = args.count > 3 ? (Int(args[3]) ?? 30000) : 30000
let loopN = args.count > 4 ? (Int(args[4]) ?? 500000) : 500000
let runs = args.count > 5 ? max(1, Int(args[5]) ?? 3) : 3

print("{")
runCase("fib", fib, fibN, runs, false)
runCase("collatz", collatz, collatzN, runs, false)
runCase("primes", primes, primesN, runs, false)
runCase("loop_sum", loopSum, loopN, runs, true)
print("}")
