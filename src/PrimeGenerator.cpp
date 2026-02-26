#include <cmath>
#include <emscripten/bind.h>
#include <stdexcept>

#include "PrimeGenerator.h"

namespace {
constexpr int kMaxLimit = 50'000'000;
}

void PrimeGenerator::SetLimit(int limit) {
    m_limit = limit < 2 ? 0 : limit;
}

std::vector<int> PrimeGenerator::Generate() const {
    std::vector<int> primes = {};
    if (m_limit < 2) {
        return primes;
    }

    std::vector<bool> is_prime(m_limit + 1, true);
    is_prime[0] = false;
    is_prime[1] = false;

    int sqrt_limit = static_cast<int>(std::sqrt(m_limit));
    for (int i = 2; i <= sqrt_limit; ++i) {
        if (!is_prime[i]) continue;

        for (long long j = 1LL * i * i; j <= m_limit; j += i) {
            is_prime[static_cast<size_t>(j)] = false;
        }
    }

    primes.reserve(static_cast<size_t>(m_limit / std::log(m_limit + 1.0)));
    for (int i = 2; i <= m_limit; ++i) {
        if (is_prime[i]) primes.push_back(i);
    }
    return primes;
}

EMSCRIPTEN_BINDINGS(primeGen) {
    emscripten::register_vector<int>("VectorInt");
    emscripten::class_<PrimeGenerator>("PrimeGenerator")
        .constructor<>()
        .function("SetLimit", &PrimeGenerator::SetLimit)
        .function("Limit", &PrimeGenerator::GetLimit)
        .function("Generate", &PrimeGenerator::Generate);
}
