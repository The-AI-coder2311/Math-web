---
order: 10
difficulty: hard
lesson: 01-what-is-a-log
choices: ["48","49","50","73","98"]
answer: B
mistakes:
  A: "Count again: $4 \\times 10^{48}$ is a 4 followed by 48 zeros."
  C: "Check the leftover factor. After pairing 48 twos with 48 fives, two 2s remain, which make 4, a single digit."
  D: "Combine the powers before counting. 4²⁵ is 2⁵⁰."
  E: "Adding the exponents 50 and 48 doesn’t count digits. Pair each 2 with a 5 to make a 10."
verify: "String(4n ** 25n * 5n ** 48n).length"
---

How many digits does $4^{25} \times 5^{48}$ have?

## Hint

Write $4^{25}$ as a power of 2, then pair 2s with 5s to make 10s.

## Hint 2

$4^{25} = 2^{50} = 2^2 \times 2^{48}$.

## Solution

**Step 1.** $4^{25} = 2^{50}$, so the number is $2^{50} \times 5^{48} = 2^2 \times (2 \times 5)^{48} = 4 \times 10^{48}$.

**Step 2.** That is a 4 followed by 48 zeros, so it has 49 digits.

**Answer: (B) 49**
