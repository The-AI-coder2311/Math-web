---
order: 16
difficulty: medium
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{5}{9}$","$\\frac{3}{5}$","$\\frac{2}{3}$"]
answer: D
mistakes:
  A: "That is the chance of winning on the very first roll. Later rounds add more."
  B: "The first player has an advantage, so the chance is more than one half."
  C: "That is the chance that someone wins in the first round. Use the state equation for the first player."
  E: "That is the answer for a coin. Here each roll wins with chance one third, not one half."
verify: "toFraction(sum(range(0, 300).map((k) => (4 / 9) ** k / 3)))"
---

Two players take turns rolling a fair die. The first player to roll a 5 or a 6 wins. What is the probability that the player who rolls first wins?

## Hint

Let $P$ be the chance that the player about to roll wins.

## Hint 2

$P = \frac{1}{3} + \frac{2}{3} \times \frac{2}{3} \times P$.

## Solution

**Step 1.** The first player wins now with chance $\frac{1}{3}$. Otherwise both players miss, with chance $\frac{2}{3} \times \frac{2}{3} = \frac{4}{9}$, and the first player is about to roll again:

$$P = \frac{1}{3} + \frac{4}{9}P$$

**Step 2.** So $\frac{5}{9}P = \frac{1}{3}$ and $P = \frac{3}{5}$.

**Answer: (D) $\frac{3}{5}$**
