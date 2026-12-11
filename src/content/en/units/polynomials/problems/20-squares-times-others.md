---
order: 20
difficulty: hard
lesson: 02-vieta-any-degree
choices: ["1","10","13","19","25"]
answer: D
mistakes:
  A: "Check the sign of the product of the roots. For this cubic it is −3."
  B: "That is (sum) × (pairwise). Subtract three times the product of the roots."
  C: "You subtracted the product once. The identity subtracts it three times."
  E: "That subtracts 3 × (−5). The product of the roots is −3."
verify: "Math.round(((f) => { const roots = []; for (let x = -10; x < 10; x += 0.01) { if (f(x) * f(x + 0.01) < 0) { let lo = x, hi = x + 0.01; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid; } roots.push(lo); } } const [a, b, c] = roots; return a * a * (b + c) + b * b * (c + a) + c * c * (a + b); })((x) => x ** 3 - 5 * x ** 2 + 2 * x + 3))"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 5x^2 + 2x + 3$. What is $r^2(s + t) + s^2(t + r) + t^2(r + s)$?

## Hint

Multiply $(r + s + t)(rs + st + tr)$ and see which terms appear.

## Hint 2

$(r + s + t)(rs + st + tr)$ gives every term like $r^2 s$ once, plus $3rst$.

## Solution

**Step 1.** Expanding, $(r + s + t)(rs + st + tr) = [r^2(s + t) + s^2(t + r) + t^2(r + s)] + 3rst$.

**Step 2.** By Vieta, the sum is 5, the pairwise sum is 2 and the product is $-3$.

**Step 3.** So the target is $5 \times 2 - 3 \times (-3) = 10 + 9 = 19$.

**Answer: (D) 19**
