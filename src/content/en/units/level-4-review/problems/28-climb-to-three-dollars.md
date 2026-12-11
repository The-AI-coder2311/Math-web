---
order: 28
difficulty: hard
from: expected-value/02-states-and-recursion
choices: ["$\\frac{1}{3}$","$\\frac{4}{9}$","$\\frac{4}{7}$","$\\frac{2}{3}$","$\\frac{8}{9}$"]
answer: C
mistakes:
  A: "That's the answer for a fair game. Here she wins each round with probability $\\frac{2}{3}$."
  B: "That's the chance she wins the first two rounds. She can also lose a round from 2 dollars and climb back."
  D: "That's the chance she wins one round. She needs two more wins than losses before she goes broke."
  E: "That's $1 - \\frac{1}{9}$, as if she went broke only after two losses in a row. From 1 dollar, one loss ends the game."
verify: "(() => { let p1 = 0, p2 = 0; for (let i = 0; i < 500; i++) { p1 = (2 / 3) * p2; p2 = 2 / 3 + p1 / 3; } return toFraction(p1); })()"
---

Mia has \$1. She plays rounds of a game. Each round, she wins \$1 with probability $\frac{2}{3}$ or loses \$1 with probability $\frac{1}{3}$. She stops when she has \$0 or \$3. What is the probability that she ends with \$3?

## Hint

Let $p_1$ and $p_2$ be her chances of reaching \$3 starting from \$1 and from \$2.

## Hint 2

From \$1, one round takes her to \$2 or to \$0. From \$2, one round takes her to \$3 or back to \$1.

## Solution

**Step 1.** From \$1: $p_1 = \frac{2}{3}p_2 + \frac{1}{3} \cdot 0 = \frac{2}{3}p_2$.

**Step 2.** From \$2: $p_2 = \frac{2}{3} \cdot 1 + \frac{1}{3}p_1$.

**Step 3.** Put the first equation into the second: $p_2 = \frac{2}{3} + \frac{2}{9}p_2$, so $\frac{7}{9}p_2 = \frac{2}{3}$ and $p_2 = \frac{6}{7}$.

**Step 4.** Then $p_1 = \frac{2}{3} \cdot \frac{6}{7} = \frac{4}{7}$.

**Answer: (C) $\frac{4}{7}$**
