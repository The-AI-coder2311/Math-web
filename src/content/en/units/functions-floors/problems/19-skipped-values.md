---
order: 19
difficulty: hard
lesson: 02-the-floor-function
choices: ["33", "34", "50", "66", "67"]
answer: E
mistakes:
  A: "That counts only the multiples of 3. Another kind of number works too."
  B: "That counts only the numbers that are 1 more than a multiple of 3."
  C: "List the first few values: 1, 3, 4, 6, 7. More than half of the integers appear."
  D: "Don't forget 100, which is $33 + 67$, from $x = 33.5$."
verify: "[...new Set(range(-40, 400).map((k) => Math.floor(k / 4) + Math.floor(k / 2)))].filter((n) => n >= 1 && n <= 100).length"
---

How many integers from 1 to 100, inclusive, equal $\lfloor x \rfloor + \lfloor 2x \rfloor$ for some real number $x$?

## Hint

Write $x = k + f$, where $k$ is an integer and $0 \le f < 1$.

## Hint 2

Treat $f < \frac{1}{2}$ and $f \ge \frac{1}{2}$ separately.

## Solution

Let $x = k + f$ with $0 \le f < 1$. If $f < \frac{1}{2}$, the value is $k + 2k = 3k$. If $f \ge \frac{1}{2}$, it's $k + 2k + 1 = 3k + 1$. So numbers of the form $3k + 2$ never appear, and all the others do. From 1 to 100, there are 33 multiples of 3 and 34 numbers of the form $3k + 1$, so the count is $33 + 34 = 67$.

**Answer: (E) 67**
