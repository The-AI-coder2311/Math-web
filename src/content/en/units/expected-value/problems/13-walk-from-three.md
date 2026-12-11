---
order: 13
difficulty: easy
lesson: 02-states-and-recursion
choices: ["$\\frac{2}{5}$","$\\frac{1}{2}$","$\\frac{3}{5}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: C
mistakes:
  A: "That is the chance of reaching 0. The question asks about 5."
  B: "The token starts closer to 5 than to 0, so its chance is more than one half."
  D: "Use the rule for a fair walk: start ÷ length."
  E: "Check the length of the path. It goes from 0 to 5."
verify: "toFraction(((p) => { for (let t = 0; t < 4000; t++) p = p.map((x, i) => (i === 0 ? 0 : i === 5 ? 1 : (p[i - 1] + p[i + 1]) / 2)); return p[3]; })([0, 0, 0, 0, 0, 1]))"
---

A token sits on spot 3 of a path with spots 0, 1, 2, 3, 4, 5. Each turn, a fair coin moves it one spot left or right. It stops when it reaches 0 or 5. What is the probability that it reaches 5?

## Hint

For a fair walk, the chance of reaching the far end grows evenly from 0 to 1.

## Hint 2

From spot $k$ on a path from 0 to $n$, the chance of reaching $n$ is $\frac{k}{n}$.

## Solution

**Step 1.** The chances $p_0, p_1, \dots, p_5$ go evenly from 0 to 1, since each one is the average of its neighbors.

**Step 2.** So $p_3 = \frac{3}{5}$.

**Answer: (C) $\frac{3}{5}$**
