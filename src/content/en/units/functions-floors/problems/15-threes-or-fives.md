---
order: 15
difficulty: medium
lesson: 02-the-floor-function
choices: ["41", "47", "50", "53", "59"]
answer: B
mistakes:
  A: "That subtracts the overlap twice. Subtract it once."
  C: "Check the three floors: they're 33, 20 and 6."
  D: "That counts the multiples of 15 twice."
  E: "That adds the overlap. It was already counted twice, so subtract it."
verify: "range(1, 100).filter((n) => n % 3 === 0 || n % 5 === 0).length"
---

How many integers from 1 to 100, inclusive, are divisible by 3 or by 5 (or by both)?

## Hint

Count each kind with a floor, then fix the overlap.

## Hint 2

A number divisible by both 3 and 5 is divisible by 15.

## Solution

There are $\left\lfloor \frac{100}{3} \right\rfloor = 33$ multiples of 3, $\left\lfloor \frac{100}{5} \right\rfloor = 20$ multiples of 5, and $\left\lfloor \frac{100}{15} \right\rfloor = 6$ multiples of 15, which were counted twice. The count is $33 + 20 - 6 = 47$.

**Answer: (B) 47**
