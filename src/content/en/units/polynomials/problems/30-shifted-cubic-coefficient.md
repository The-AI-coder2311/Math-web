---
order: 30
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["-6","-3","0","3","6"]
answer: C
mistakes:
  A: "Check the substitution direction. New roots r + 1 come from replacing x with x − 1."
  B: "That is the old x coefficient. It changes when you substitute."
  D: "That is the coefficient from (x − 1)³ alone. The −3(x − 1) part cancels it."
  E: "You may have substituted x + 1. For roots that go up by 1, use x − 1."
verify: "(() => { const cube = [[-1, 1], [-1, 1], [-1, 1]].reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]); return cube[1] - 3; })()"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 3x + 1$. A cubic with leading coefficient 1 has roots $r + 1$, $s + 1$ and $t + 1$. What is its $x$ coefficient?

## Hint

New roots that are 1 bigger come from substituting $x - 1$ for $x$.

## Hint 2

Expand $(x - 1)^3 - 3(x - 1) + 1$.

## Solution

**Step 1.** The new cubic is $(x - 1)^3 - 3(x - 1) + 1$.

**Step 2.** Expand: $x^3 - 3x^2 + 3x - 1 - 3x + 3 + 1 = x^3 - 3x^2 + 3$.

**Step 3.** The $x$ terms cancel, so the coefficient is 0.

**Answer: (C) 0**

## Another way

The new pairwise sum is $(r + 1)(s + 1) + \dots = (rs + st + tr) + 2(r + s + t) + 3 = -3 + 0 + 3 = 0$.
