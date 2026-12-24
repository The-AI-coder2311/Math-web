---
order: 14
difficulty: medium
lesson: 02-the-floor-function
choices: ["34", "60", "70", "75", "96"]
answer: C
mistakes:
  A: "That stops at $\\sqrt{15}$. There are nine more terms."
  B: "That leaves out the terms equal to 2, which add to 10."
  D: "That includes $\\lfloor \\sqrt{25} \\rfloor = 5$. The sum stops at 24."
  E: "That treats all 24 terms as 4. Most of them are smaller."
verify: "sum(range(1, 24).map((n) => Math.floor(Math.sqrt(n))))"
---

What is $\lfloor \sqrt{1} \rfloor + \lfloor \sqrt{2} \rfloor + \lfloor \sqrt{3} \rfloor + \cdots + \lfloor \sqrt{24} \rfloor$?

## Hint

Many terms are equal. Group them.

## Hint 2

The floor is 1 for $n = 1, 2, 3$, and 2 for $n = 4$ through 8.

## Solution

The floor is 1 for 3 values (1 to 3), 2 for 5 values (4 to 8), 3 for 7 values (9 to 15), and 4 for 9 values (16 to 24). The sum is $3 \times 1 + 5 \times 2 + 7 \times 3 + 9 \times 4 = 70$.

**Answer: (C) 70**
