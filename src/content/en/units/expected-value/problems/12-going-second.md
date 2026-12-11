---
order: 12
difficulty: easy
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: B
mistakes:
  A: "That is the chance Ben wins on his first turn. He can also win on later turns."
  C: "Going first is an advantage, so Ben has less than half."
  D: "That is the chance Ana wins. The question asks about Ben."
  E: "Ben goes second, so his chance is less than Ana’s."
verify: "toFraction(sum(range(1, 200).map((k) => 0.5 ** (2 * k))))"
---

Ana and Ben take turns flipping a fair coin, with Ana going first. The first person to flip heads wins. What is the probability that Ben wins?

## Hint

Let $P$ be the chance that the person about to flip wins. What equation does $P$ satisfy?

## Hint 2

$P = \frac{1}{2} + \frac{1}{4}P$, and Ben's chance is $1 - P$.

## Solution

**Step 1.** Let $P$ be the chance the person about to flip wins. They win now with chance $\frac{1}{2}$, or both miss and the same position comes back: $P = \frac{1}{2} + \frac{1}{4}P$, so $P = \frac{2}{3}$.

**Step 2.** That is Ana's chance, so Ben's is $1 - \frac{2}{3} = \frac{1}{3}$.

**Answer: (B) $\frac{1}{3}$**

## Another way

Ben wins on his first turn with chance $\frac{1}{4}$, his second with chance $\frac{1}{16}$, and so on. The geometric series $\frac{1}{4} + \frac{1}{16} + \dots$ adds to $\frac{1}{3}$.
