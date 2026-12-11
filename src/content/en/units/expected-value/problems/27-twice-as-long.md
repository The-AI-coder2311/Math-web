---
order: 27
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{1}{6}$","$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$"]
answer: E
mistakes:
  A: "That counts only one end of the stick. A short piece can be on either end."
  B: "Find exactly where the short piece is one third of the stick."
  C: "That is the chance the break is in the middle third, which makes the pieces too close in length."
  D: "Find where the longer piece is exactly twice the shorter one."
verify: "toFraction(range(0, 2999).filter((i) => { const x = (i + 0.5) / 3000; return Math.max(x, 1 - x) >= 2 * Math.min(x, 1 - x); }).length / 3000)"
---

A stick of length 1 is broken at one random point. What is the probability that the longer piece is at least twice as long as the shorter piece?

## Hint

The longer piece is at least twice the shorter exactly when the shorter piece is at most one third of the stick.

## Hint 2

So the break must be within $\frac{1}{3}$ of an end.

## Solution

**Step 1.** If the shorter piece has length $s$, the longer has $1 - s$, and $1 - s \ge 2s$ means $s \le \frac{1}{3}$.

**Step 2.** The break works from 0 to $\frac{1}{3}$ and from $\frac{2}{3}$ to 1, a total length of $\frac{2}{3}$.

**Answer: (E) $\frac{2}{3}$**
