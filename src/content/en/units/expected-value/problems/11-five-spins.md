---
order: 11
difficulty: easy
lesson: 01-expected-value-tools
choices: ["5","10","15","20","25"]
answer: E
mistakes:
  A: "That is the expected value of one spin. You spin 5 times."
  B: "Check the average of one spin: (2 + 4 + 9) ÷ 3."
  C: "That is 5 spins times 3, the number of slices. Multiply by the average spin instead."
  D: "Check the average of one spin. It is 5, not 4."
verify: "sum(product(...Array(5).fill([2, 4, 9])).map(sum)) / 243"
---

A spinner has three equal slices labeled 2, 4 and 9. You spin it 5 times and add the results. What is the expected total?

## Hint

Find the expected value of one spin first.

## Hint 2

Linearity: the expected total of 5 spins is 5 times the expected value of one spin.

## Solution

**Step 1.** One spin averages $\frac{2 + 4 + 9}{3} = 5$.

**Step 2.** Five spins average $5 \times 5 = 25$.

**Answer: (E) 25**
