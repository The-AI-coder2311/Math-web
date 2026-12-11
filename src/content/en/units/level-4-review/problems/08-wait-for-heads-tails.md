---
order: 8
difficulty: medium
from: expected-value/02-states-and-recursion
choices: ["2","3","4","6","8"]
answer: C
mistakes:
  A: "That's the wait for one heads. After that, you still have to wait for a tails."
  B: "That counts the tails as one flip. After the first heads, you wait 2 flips on average for a tails."
  D: "That's the answer for heads, heads. Here, once you have a heads you never lose it: any tails finishes."
  E: "That's $2^3$. The two waits add: 2 flips for the heads, then 2 for the tails."
verify: "Math.round(sum(range(2, 200).map((n) => (n * (n - 1)) / 2 ** n)))"
---

You flip a fair coin until you get a heads followed right away by a tails. On average, how many flips does this take?

## Hint

Use states: "no heads yet" and "last flip was heads". Write an equation for the expected flips left from each.

## Hint 2

From "last flip was heads", a heads keeps you there, and a tails ends the game.

## Solution

**Step 1.** Let $E$ be the expected flips from the start and $F$ from "last flip was heads".

**Step 2.** From the heads state, $F = 1 + \frac{1}{2}F$, so $F = 2$.

**Step 3.** From the start, a heads moves you to the heads state, and a tails leaves you at the start: $E = 1 + \frac{1}{2}F + \frac{1}{2}E$. With $F = 2$ this gives $\frac{1}{2}E = 2$, so $E = 4$.

The waits add: 2 flips on average for the first heads, then 2 for the first tails after it.

**Answer: (C) 4**
