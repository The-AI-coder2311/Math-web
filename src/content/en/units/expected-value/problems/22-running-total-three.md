---
order: 22
difficulty: hard
lesson: 02-states-and-recursion
choices: ["$\\frac{7}{6}$","$\\frac{49}{36}$","$\\frac{3}{2}$","2","3"]
answer: B
mistakes:
  A: "That is the expected number of rolls starting from a total of 1. You start from 0."
  C: "Check the state for a total of 0. Only rolls of 1 and 2 leave you short of 3."
  D: "Most first rolls reach 3 right away, so the average is well under 2."
  E: "That is the most rolls you could need, with three 1s."
verify: "toFraction((function E(t) { return t >= 3 ? 0 : 1 + sum(range(1, 6).map((x) => E(t + x))) / 6; })(0))"
---

You roll a fair die again and again, keeping a running total, and stop as soon as the total is 3 or more. What is the expected number of rolls?

## Hint

Let $E_t$ be the expected number of rolls still needed when the total is $t$. Start with $t = 2$.

## Hint 2

$E_2 = 1$, since any roll finishes. Then $E_1 = 1 + \frac{1}{6}E_2$, since only a roll of 1 leaves you short.

## Solution

**Step 1.** From a total of 2, one more roll always finishes: $E_2 = 1$.

**Step 2.** From 1, only a roll of 1 leaves you short, at a total of 2: $E_1 = 1 + \frac{1}{6} \times 1 = \frac{7}{6}$.

**Step 3.** From 0, a roll of 1 or 2 leaves you short:

$$E_0 = 1 + \frac{1}{6} \times \frac{7}{6} + \frac{1}{6} \times 1 = 1 + \frac{7}{36} + \frac{6}{36} = \frac{49}{36}$$

**Answer: (B) $\frac{49}{36}$**
