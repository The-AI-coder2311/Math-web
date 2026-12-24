---
order: 27
difficulty: medium
lesson: 03-functions-as-machines
choices: ["-1", "0", "$\\frac{1}{2}$", "1", "2"]
answer: A
mistakes:
  B: "The values that appear are $-1$, $\\frac{1}{2}$ and 2. Zero never does."
  C: "That's the value after 2 steps. 100 leaves a remainder of 1 when divided by 3."
  D: "The values that appear are $-1$, $\\frac{1}{2}$ and 2. One never does."
  E: "That's the value after 99 steps. Take one more."
verify: "range(1, 100).reduce((x) => 1 / (1 - x), 2)"
---

Let $f(x) = \frac{1}{1 - x}$. Start with 2, and apply $f$ a total of 100 times. What is the result?

## Hint

Do the first few steps by hand and look for a cycle.

## Hint 2

$f(2) = -1$ and $f(-1) = \frac{1}{2}$. What comes next?

## Solution

$f(2) = \frac{1}{1 - 2} = -1$. Then $f(-1) = \frac{1}{2}$, and $f\left(\frac{1}{2}\right) = 2$, which is back to the start. The values repeat every 3 steps. Since $100 = 3 \times 33 + 1$, the result matches 1 step, which is $-1$.

**Answer: (A) -1**
