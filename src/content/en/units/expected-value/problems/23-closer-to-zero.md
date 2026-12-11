---
order: 23
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{5}{8}$","$\\frac{3}{4}$"]
answer: B
mistakes:
  A: "The cutoff is halfway between 0 and 9, at 4.5, not at 3."
  C: "Points past 9 are closer to 9 too, so fewer than half the points work."
  D: "That is the chance of being closer to 9."
  E: "That is 9 out of 12. Find the point halfway between 0 and 9."
verify: "toFraction(range(0, 11999).filter((i) => { const x = (i + 0.5) / 1000; return x < Math.abs(x - 9); }).length / 12000)"
---

A point is chosen at random on a number line between 0 and 12. What is the probability that it is closer to 0 than to 9?

## Hint

Where is the point that is the same distance from 0 and from 9?

## Hint 2

Points closer to 0 than to 9 lie to the left of 4.5.

## Solution

**Step 1.** The halfway point between 0 and 9 is 4.5. Points from 0 to 4.5 are closer to 0.

**Step 2.** That is a length of 4.5 out of 12, so the chance is $\frac{4.5}{12} = \frac{3}{8}$.

**Answer: (B) $\frac{3}{8}$**
