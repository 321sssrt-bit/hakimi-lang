import Foundation

func fib(_ n: Int) -> Int {
    if n <= 1 {
        return n
    }
    return fib(n - 1) + fib(n - 2)
}

func countPrimes(_ limit: Int) -> Int {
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
            d += 1
        }
        if isPrime {
            count += 1
        }
        n += 1
    }
    return count
}

print(fib(20), countPrimes(200))
