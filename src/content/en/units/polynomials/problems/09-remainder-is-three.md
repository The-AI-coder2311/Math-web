---
order: 9
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["-3","$\\frac{5}{2}$","3","$\\frac{9}{2}$","5"]
answer: C
mistakes:
  A: "Check the sign: plugging in 2 gives −2k, not +2k."
  B: "You may have dropped the constant term, 1."
  D: "That makes the remainder 0. The remainder is supposed to be 3."
  E: "That plugs in x = −2. Dividing by x − 2 means plugging in 2."
verify: "range(-20, 20).find((k) => [1, 0, -k, 1].reduce((acc, c) => acc * 2 + c, 0) === 3)"
---

When $x^3 - kx + 1$ is divided by $x - 2$, the remainder is 3. What is $k$?

## Hint

The remainder is $P(2)$.

## Hint 2

Set $8 - 2k + 1 = 3$.

## Solution

**Step 1.** By the Remainder Theorem, $P(2) = 3$: $8 - 2k + 1 = 3$.

**Step 2.** So $2k = 6$ and $k = 3$.

**Answer: (C) 3**
