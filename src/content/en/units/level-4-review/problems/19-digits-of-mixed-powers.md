---
order: 19
difficulty: hard
from: logarithms/01-what-is-a-log
choices: ["25","26","27","30","55"]
answer: C
mistakes:
  A: "That counts only the zeros. The 32 in front adds two digits."
  B: "The leftover factor is 2⁵ = 32, which has two digits, not one."
  D: "Pair the 2s with the 5s first: only 25 pairs make 10s."
  E: "Adding the exponents doesn’t count digits. Pair each 2 with a 5."
verify: "String(2n ** 30n * 5n ** 25n).length"
---

How many digits does $2^{30} \times 5^{25}$ have?

## Hint

Pair 25 of the 2s with the 5s to make $10^{25}$.

## Hint 2

$2^{30} \times 5^{25} = 2^5 \times 10^{25}$.

## Solution

$2^{30} \times 5^{25} = 2^5 \times 10^{25} = 32 \times 10^{25}$. That is 32 followed by 25 zeros, which has 27 digits.

**Answer: (C) 27**
