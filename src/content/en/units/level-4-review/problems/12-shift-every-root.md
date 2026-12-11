---
order: 12
difficulty: medium
from: polynomials/02-vieta-any-degree
choices: ["-7","-1","0","1","11"]
answer: D
mistakes:
  A: "That uses $r + s + t = -4$. For $x^3 - 4x^2 + \\cdots$, Vieta gives $r + s + t = 4$."
  B: "That's $P(-1)$. Each factor $(-1 - r)$ is $-(1 + r)$, and three minus signs flip the sign."
  C: "That leaves out the 1 you get from multiplying the three 1s together."
  E: "That uses $rst = 5$. For a monic cubic, $rst$ is minus the constant term, so it's $-5$."
verify: "Math.round(cprod(roots([1, -4, 1, 5]).map((z) => [z[0] + 1, z[1]]))[0])"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 4x^2 + x + 5$. What is $(r + 1)(s + 1)(t + 1)$?

## Hint

Expand the product. It is built from $r + s + t$, $rs + rt + st$ and $rst$.

## Hint 2

Or write $P(x) = (x - r)(x - s)(x - t)$ and plug in $x = -1$.

## Solution

**Step 1.** Vieta's formulas give $r + s + t = 4$, $rs + rt + st = 1$ and $rst = -5$.

**Step 2.** Expanding, $(r + 1)(s + 1)(t + 1) = rst + (rs + rt + st) + (r + s + t) + 1$.

**Step 3.** That is $-5 + 1 + 4 + 1 = 1$.

**Answer: (D) 1**

## Another way

$P(-1) = (-1 - r)(-1 - s)(-1 - t) = -(r + 1)(s + 1)(t + 1)$. Since $P(-1) = -1 - 4 - 1 + 5 = -1$, the product is 1.
