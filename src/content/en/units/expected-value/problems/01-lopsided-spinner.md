---
order: 1
difficulty: easy
lesson: 01-expected-value-tools
choices: ["3","$\\frac{7}{2}$","4","$\\frac{13}{3}$","$\\frac{9}{2}$"]
answer: B
mistakes:
  A: "That treats the three numbers as equally likely. The 1 takes up half the spinner."
  C: "Check your weights. The 1 has probability $\\frac{1}{2}$, not $\\frac{1}{4}$."
  D: "That's $\\frac{1 + 4 + 8}{3}$, the plain average. Weight each number by its probability."
  E: "Check the weight on the 8. It lands there one quarter of the time."
verify: "fraction(sum([1, 1, 4, 8]), 4)"
---

A spinner lands on 1 with probability $\frac{1}{2}$, on 4 with probability $\frac{1}{4}$, and on 8 with probability $\frac{1}{4}$. What is the expected value of one spin?

## Hint

Multiply each number by its probability.

## Hint 2

Add $\frac{1}{2} \times 1$, $\frac{1}{4} \times 4$ and $\frac{1}{4} \times 8$.

## Solution

**Step 1.** Weight each outcome by its probability:

$$\frac{1}{2} \times 1 + \frac{1}{4} \times 4 + \frac{1}{4} \times 8 = \frac{1}{2} + 1 + 2 = \frac{7}{2}$$

**Step 2.** Check: $\frac{7}{2}$ is between the smallest outcome, 1, and the largest, 8.

**Answer: (B) $\frac{7}{2}$**

## Another way

Think of the spinner as 4 equal slices labeled 1, 1, 4 and 8. The average of those is $\frac{14}{4} = \frac{7}{2}$.
