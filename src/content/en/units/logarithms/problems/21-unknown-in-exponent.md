---
order: 21
difficulty: easy
lesson: 03-log-equations
choices: ["-1","0","2","5","29"]
answer: C
mistakes:
  A: "Check: 2 to the 2nd power is 4, not 32."
  B: "$2^3 = 8$, not 32."
  D: "That makes the exponent x + 3 = 8. The exponent must be 5."
  E: "That treats the equation as x + 3 = 32. Match the exponents instead."
verify: "range(-10, 10).find((x) => 2 ** (x + 3) === 32)"
---

Solve $2^{x + 3} = 32$.

## Hint

Write 32 as a power of 2.

## Hint 2

$2^{x + 3} = 2^5$.

## Solution

**Step 1.** $32 = 2^5$, so $x + 3 = 5$.

**Step 2.** So $x = 2$.

**Answer: (C) 2**
