#include <vector>

class PrimeGenerator
{
public:
    PrimeGenerator() = default;

    void SetLimit(int limit);
    int GetLimit() const { return m_limit; }

    std::vector<int> Generate() const;

private:
    int m_limit = 0;
};
