---
order: 16
difficulty: medium
lesson: 02-the-floor-function
choices: ["15", "17", "33", "48", "66"]
answer: D
mistakes:
  A: "That's only the smallest solution."
  B: "That's only the largest solution."
  C: "That leaves out 15. Since $15 \\div 3 = 5$ exactly, it counts."
  E: "That includes 18, but its floor is 6."
verify: "sum(range(-100, 100).filter((n) => Math.floor(n / 3) === 5))"
---

What is the sum of all integers $n$ for which $\left\lfloor \frac{n}{3} \right\rfloor = 5$?

## Hint

$\lfloor y \rfloor = 5$ means $5 \le y < 6$.

## Hint 2

Multiply $5 \le \frac{n}{3} < 6$ by 3.

## Solution

$5 \le \frac{n}{3} < 6$ gives $15 \le n < 18$, so $n$ is 15, 16 or 17. The sum is $15 + 16 + 17 = 48$.

**Answer: (D) 48**
