---
order: 28
difficulty: hard
lesson: 03-roots-of-unity
choices: ["168","170","171","172","512"]
answer: B
mistakes:
  A: "Check the two ω terms: each is −1, so the top is 512 − 2 = 510."
  C: "That divides 513 by 3. The ω terms subtract 1 each."
  D: "That divides 516 by 3. Check the signs of the ω terms."
  E: "That adds every coefficient. The filter keeps only every third one."
verify: "sum([0, 3, 6, 9].map((k) => choose(9, k)))"
---

What is $\binom{9}{0} + \binom{9}{3} + \binom{9}{6} + \binom{9}{9}$?

## Hint

Use a roots of unity filter: add $(1 + x)^9$ at $x = 1$, $\omega$ and $\omega^2$, then divide by 3.

## Hint 2

$1 + \omega = -\omega^2$, so $(1 + \omega)^9 = -\omega^{18} = -1$.

## Solution

**Step 1.** $\frac{(1 + 1)^9 + (1 + \omega)^9 + (1 + \omega^2)^9}{3}$ keeps exactly the coefficients with $k$ a multiple of 3.

**Step 2.** $(1 + \omega)^9 = (-\omega^2)^9 = -1$, and likewise $(1 + \omega^2)^9 = -1$.

**Step 3.** The sum is $\frac{512 - 1 - 1}{3} = 170$. Check: $1 + 84 + 84 + 1 = 170$.

**Answer: (B) 170**
