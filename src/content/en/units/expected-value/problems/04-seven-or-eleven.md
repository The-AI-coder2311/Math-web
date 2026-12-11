---
order: 4
difficulty: medium
lesson: 01-expected-value-tools
choices: ["4","$\\frac{9}{2}$","6","9","18"]
answer: B
mistakes:
  A: "Count the winning rolls again. There are 8 of them, not 9."
  C: "That is the wait for a 7 alone. An 11 also wins."
  D: "A sum of 7 can be made in 6 ways, not 2. Recount the winning rolls."
  E: "That is the wait for an 11 alone, which has 2 winning rolls out of 36."
verify: "toFraction(36 / product(range(1, 6), range(1, 6)).filter(([a, b]) => a + b === 7 || a + b === 11).length)"
---

You roll two fair dice over and over until their sum is 7 or 11. What is the expected number of rolls?

## Hint

Count the ways two dice can sum to 7 or to 11.

## Hint 2

There are 6 ways to make 7 and 2 ways to make 11, out of 36.

## Solution

**Step 1.** The chance of success on one roll is $\frac{6 + 2}{36} = \frac{8}{36} = \frac{2}{9}$.

**Step 2.** The waiting-time rule gives $\frac{1}{p} = \frac{9}{2}$ rolls.

**Answer: (B) $\frac{9}{2}$**
