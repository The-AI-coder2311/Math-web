---
order: 20
difficulty: hard
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$","$\\frac{4}{5}$","$\\frac{8}{9}$"]
answer: D
mistakes:
  A: "That is the answer for a fair coin. Here the token moves right more often."
  B: "That is the chance of one move to the right, not of reaching 4."
  C: "Check your equations. Each spot’s chance is two thirds of the spot to its right plus one third of the spot to its left."
  E: "That is the chance of two rights in a row. The token can also wander left and come back."
verify: "toFraction(((p) => { for (let t = 0; t < 4000; t++) p = p.map((x, i) => (i === 0 ? 0 : i === 4 ? 1 : (2 * p[i + 1] + p[i - 1]) / 3)); return p[2]; })([0, 0, 0, 0, 1]))"
---

A token sits on spot 2 of a path with spots 0, 1, 2, 3, 4. Each turn it moves one spot right with probability $\frac{2}{3}$ or one spot left with probability $\frac{1}{3}$. It stops at 0 or 4. What is the probability that it reaches 4?

## Hint

Write one equation for each of the spots 1, 2 and 3.

## Hint 2

$p_1 = \frac{2}{3}p_2$, $p_2 = \frac{2}{3}p_3 + \frac{1}{3}p_1$, $p_3 = \frac{2}{3} + \frac{1}{3}p_2$.

## Solution

**Step 1.** Use the middle equation and the symmetry of the steps. From $p_1 = \frac{2}{3}p_2$ and $p_3 = \frac{2}{3} + \frac{1}{3}p_2$:

$$p_2 = \frac{2}{3}\left(\frac{2}{3} + \frac{1}{3}p_2\right) + \frac{1}{3} \times \frac{2}{3}p_2 = \frac{4}{9} + \frac{4}{9}p_2$$

**Step 2.** So $\frac{5}{9}p_2 = \frac{4}{9}$ and $p_2 = \frac{4}{5}$.

**Answer: (D) $\frac{4}{5}$**

## Another way

Gambler's ruin formula: with $r = \frac{1/3}{2/3} = \frac{1}{2}$, the chance is $\frac{1 - r^2}{1 - r^4} = \frac{3/4}{15/16} = \frac{4}{5}$.
