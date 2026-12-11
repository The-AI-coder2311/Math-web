---
order: 15
difficulty: medium
lesson: 02-states-and-recursion
choices: ["6","8","10","12","14"]
answer: E
mistakes:
  A: "That is the wait for two heads in a row. Three takes longer."
  B: "That is 2 cubed. A miss throws away your progress, so it takes longer."
  C: "Check the equation for the state with two heads in a row: a tails sends you all the way back."
  D: "Check your algebra. Each state adds 1 for the flip you make."
verify: "Math.round(((s) => { for (let t = 0; t < 5000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[2] / 2 + s[0] / 2, 1 + s[0] / 2]; return s[0]; })([0, 0, 0]))"
---

You flip a fair coin until you get three heads in a row. What is the expected number of flips?

## Hint

Use three states: the current run of heads is 0, 1 or 2 long.

## Hint 2

With $a$, $b$, $c$ for runs of 0, 1, 2: $a = 1 + \frac{1}{2}b + \frac{1}{2}a$, $b = 1 + \frac{1}{2}c + \frac{1}{2}a$, $c = 1 + \frac{1}{2}a$.

## Solution

**Step 1.** Let $a$, $b$, $c$ be the expected flips still needed with a current run of 0, 1 or 2 heads. Any tails sends you back to $a$:

$$a = 1 + \tfrac{1}{2}b + \tfrac{1}{2}a, \quad b = 1 + \tfrac{1}{2}c + \tfrac{1}{2}a, \quad c = 1 + \tfrac{1}{2}a$$

**Step 2.** The first equation gives $a = 2 + b$. Substitute $c$ into the second: $b = \frac{3}{2} + \frac{3}{4}a$.

**Step 3.** Then $a = \frac{7}{2} + \frac{3}{4}a$, so $\frac{1}{4}a = \frac{7}{2}$ and $a = 14$.

**Answer: (E) 14**
