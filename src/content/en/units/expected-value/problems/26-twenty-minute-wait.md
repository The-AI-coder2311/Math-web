---
order: 26
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{9}$","$\\frac{2}{9}$","$\\frac{1}{3}$","$\\frac{4}{9}$","$\\frac{5}{9}$"]
answer: E
mistakes:
  A: "That is the area of one small triangle. The two miss triangles each have legs 2/3."
  B: "Check the size of the miss triangles. Their legs are 2/3, not 1/3."
  C: "That is the waiting time as a fraction of the hour, not the chance of meeting."
  D: "That is the chance they miss each other."
verify: "toFraction(sum(range(0, 2999).map((i) => { const x = (i + 0.5) / 3000; return Math.min(1, x + 1 / 3) - Math.max(0, x - 1 / 3); })) / 3000)"
---

Two friends each arrive at a park at a random time between 1:00 and 2:00. Each one waits 20 minutes for the other and then leaves. What is the probability that they meet?

## Hint

Measure time in hours after 1:00. They meet when their arrival times differ by less than $\frac{1}{3}$.

## Hint 2

The miss region is two corner triangles, each with legs $\frac{2}{3}$.

## Solution

**Step 1.** Each miss triangle has area $\frac{1}{2} \times \frac{2}{3} \times \frac{2}{3} = \frac{2}{9}$.

**Step 2.** The chance of meeting is $1 - \frac{2}{9} - \frac{2}{9} = \frac{5}{9}$, which matches $1 - (1 - w)^2$ with $w = \frac{1}{3}$.

**Answer: (E) $\frac{5}{9}$**
