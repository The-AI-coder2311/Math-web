---
order: 7
difficulty: medium
lesson: 01-what-is-a-log
choices: ["$\\frac{2}{3}$","$\\frac{3}{4}$","$\\frac{3}{2}$","2","3"]
answer: A
mistakes:
  B: "Write both numbers as powers of 2: 8 is 2³ and 4 is 2²."
  C: "That is $\\log_4 8$. Here the base is 8."
  D: "That is $\\log_2 4$. The base here is 8."
  E: "That is $\\log_2 8$. The base here is 8."
verify: "toFraction(Math.log(4) / Math.log(8))"
---

What is $\log_8 4$?

## Hint

Write 8 and 4 as powers of 2.

## Hint 2

$8^y = 4$ becomes $2^{3y} = 2^2$.

## Solution

**Step 1.** $8 = 2^3$ and $4 = 2^2$, so $8^y = 4$ means $2^{3y} = 2^2$.

**Step 2.** So $3y = 2$ and $y = \frac{2}{3}$.

**Check:** the cube root of 8 is 2, and squaring gives 4.

**Answer: (A) $\frac{2}{3}$**
