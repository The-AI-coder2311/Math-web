---
order: 4
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["1","16","81","256","625"]
answer: B
mistakes:
  A: "That would be the answer for (2x − 1)^4. Here plugging in 1 gives 3 − 1 = 2."
  C: "That is the leading coefficient, 3 to the fourth. Add all the coefficients."
  D: "That is (3 + 1)^4. The constant term is −1, not +1."
  E: "Plug in x = 1, which gives 2 to the fourth."
verify: "sum(Array(4).fill([-1, 3]).reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]))"
---

When $(3x - 1)^4$ is multiplied out, what is the sum of its coefficients?

## Hint

Plugging in $x = 1$ adds up all the coefficients.

## Hint 2

$(3 \times 1 - 1)^4 = 2^4$.

## Solution

**Step 1.** The sum of the coefficients is $P(1)$.

**Step 2.** $P(1) = (3 - 1)^4 = 2^4 = 16$.

**Answer: (B) 16**
