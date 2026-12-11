---
order: 28
difficulty: hard
lesson: 03-geometric-probability
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{7}{10}$","$\\frac{3}{4}$"]
answer: E
mistakes:
  A: "That is about where the smallest of two numbers sits on average."
  B: "That is the average of one number. The largest of three tends to be higher."
  C: "That is the average of the larger of two numbers. With three numbers, the largest is higher still."
  D: "Use the pieces: three points cut the segment into four pieces of equal average length."
verify: "toFraction(Math.round(sum(range(0, 99999).map((i) => 1 - ((i + 0.5) / 100000) ** 3)) / 100000 * 1e8) / 1e8)"
---

Three numbers are chosen at random between 0 and 1. What is the expected value of the largest of the three?

## Hint

Three random points cut the segment from 0 to 1 into four pieces.

## Hint 2

By symmetry, each of the four pieces has an average length of $\frac{1}{4}$.

## Solution

**Step 1.** Three random points cut the segment into four pieces. None of the pieces is favored, so each has an average length of $\frac{1}{4}$.

**Step 2.** The largest point sits after three pieces, so its average position is $3 \times \frac{1}{4} = \frac{3}{4}$.

**Answer: (E) $\frac{3}{4}$**
