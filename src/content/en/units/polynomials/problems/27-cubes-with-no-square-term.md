---
order: 27
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["-15","-5","0","5","15"]
answer: A
mistakes:
  B: "Each root contributes −5, and there are three roots."
  C: "The roots add to 0, but their cubes don’t. Use r³ = 2r − 5."
  D: "Check the sign: r³ = 2r − 5, so each cube contributes −5."
  E: "Check the sign of the constant. Moving +5 to the other side gives −5."
verify: "(() => { const M = [[0, 0, -5], [1, 0, 2], [0, 1, 0]]; const mul = (A, B) => A.map((row) => B[0].map((_, j) => sum(row.map((x, k) => x * B[k][j])))); const C = mul(mul(M, M), M); return C[0][0] + C[1][1] + C[2][2]; })()"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 2x + 5$. What is $r^3 + s^3 + t^3$?

## Hint

Each root satisfies the equation, so $r^3 = 2r - 5$.

## Hint 2

Add the equation for all three roots, and use $r + s + t = 0$.

## Solution

**Step 1.** Each root satisfies $r^3 = 2r - 5$. Adding the three equations:

$$r^3 + s^3 + t^3 = 2(r + s + t) - 15$$

**Step 2.** There's no $x^2$ term, so $r + s + t = 0$, and the sum is $-15$.

**Answer: (A) -15**
