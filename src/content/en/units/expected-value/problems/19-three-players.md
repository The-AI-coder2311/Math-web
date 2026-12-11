---
order: 19
difficulty: medium
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{9}$","$\\frac{1}{8}$","$\\frac{1}{7}$","$\\frac{1}{6}$","$\\frac{1}{3}$"]
answer: C
mistakes:
  A: "Check the chance that a whole round passes with no heads. It is one eighth, not one ninth."
  B: "That is the chance the third player wins on the first round. Later rounds add more."
  D: "Check the chance of a full round with no heads: (1/2) × (1/2) × (1/2)."
  E: "The three players don’t have equal chances. Going last is a disadvantage."
verify: "toFraction(sum(range(0, 300).map((k) => 0.5 ** (3 * k + 3))))"
---

Three friends take turns flipping a fair coin in the same order: first, second, third, first, and so on. The first person to flip heads wins. What is the probability that the third person wins?

## Hint

The third person wins in a round when the first two flips are tails and the third is heads.

## Hint 2

That has chance $\frac{1}{8}$ each round. A round with no heads at all also has chance $\frac{1}{8}$, and then everything starts over.

## Solution

**Step 1.** Let $P$ be the third person's chance. In the first round, they win with chance $\frac{1}{8}$. With chance $\frac{1}{8}$ nobody wins and the game starts over:

$$P = \frac{1}{8} + \frac{1}{8}P$$

**Step 2.** So $\frac{7}{8}P = \frac{1}{8}$ and $P = \frac{1}{7}$.

The three chances are $\frac{4}{7}$, $\frac{2}{7}$ and $\frac{1}{7}$, which add to 1.

**Answer: (C) $\frac{1}{7}$**
