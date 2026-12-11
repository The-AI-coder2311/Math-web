---
order: 3
difficulty: easy
from: expected-value/01-expected-value-tools
choices: ["3","6","9","12","14"]
answer: B
mistakes:
  A: "That's the average odd face. A die only shows an odd number half the time, and even rolls add 0."
  C: "That's $1 + 3 + 5$, the odd faces on one die. Divide by 6 to get one die's average, then use all four dice."
  D: "That gives each die an average of 3. Even rolls add 0, so each die adds 1.5 on average."
  E: "That's the expected sum of all four dice. Here the even numbers count as 0."
verify: "sum(product([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6]).map((roll) => sum(roll.filter((x) => x % 2 === 1)))) / 1296"
---

Four fair six-sided dice are rolled. What is the expected value of the sum of the numbers that come up **odd**? (A die that comes up even adds 0.)

## Hint

Use linearity of expectation. Find what one die adds on average, then multiply.

## Hint 2

One die adds 1, 3 or 5 with probability $\frac{1}{6}$ each, and 0 otherwise.

## Solution

**Step 1.** One die adds $\frac{1 + 3 + 5}{6} = \frac{9}{6} = \frac{3}{2}$ on average.

**Step 2.** Expected values add, even though the dice are separate. Four dice add $4 \times \frac{3}{2} = 6$.

**Answer: (B) 6**
