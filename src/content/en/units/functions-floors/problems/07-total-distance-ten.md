---
order: 7
difficulty: medium
lesson: 01-absolute-value
choices: ["5", "9", "10", "11", "13"]
answer: D
mistakes:
  A: "Those are the integers from 1 to 5, where the total is only 4. You can go farther out."
  B: "That leaves out the two ends, where the total is exactly 10."
  C: "That's $8 - (-2)$. Counting both ends gives one more."
  E: "That's the count for a total of at most 12."
verify: "range(-100, 100).filter((x) => Math.abs(x - 1) + Math.abs(x - 5) <= 10).length"
---

How many integers $x$ satisfy $|x - 1| + |x - 5| \le 10$?

## Hint

Between 1 and 5, the total is always 4.

## Hint 2

Each step beyond 5 (or below 1) adds 2 to the total.

## Solution

Between 1 and 5 the total is 4. Each step outside adds 2, so you can go $6 \div 2 = 3$ steps past each end. That gives $-2 \le x \le 8$, which is $8 + 2 + 1 = 11$ integers.

**Answer: (D) 11**
