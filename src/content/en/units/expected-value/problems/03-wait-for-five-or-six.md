---
order: 3
difficulty: easy
lesson: 01-expected-value-tools
choices: ["$\\frac{3}{2}$","2","$\\frac{5}{2}$","3","6"]
answer: D
mistakes:
  A: "That's $\\frac{1}{p}$ with $p = \\frac{2}{3}$, the chance of missing. Use the chance of success."
  B: "That counts the failures before the first success. Add the roll that succeeds."
  C: "Use the waiting-time rule: one over the chance of success."
  E: "That would be the wait for a 6 alone. A 5 also ends the wait."
verify: "Math.round(sum(range(1, 400).map((k) => k * (2 / 3) ** (k - 1) / 3)))"
---

You roll a fair die until you get a 5 or a 6. How many rolls do you expect to make, including the last one?

## Hint

What is the chance that one roll ends the wait?

## Hint 2

If each try succeeds with chance $p$, the expected number of tries is $\frac{1}{p}$.

## Solution

**Step 1.** Each roll succeeds with chance $\frac{2}{6} = \frac{1}{3}$.

**Step 2.** The waiting-time rule gives $\frac{1}{p} = 3$ rolls.

**Answer: (D) 3**

## Another way

Call the answer $E$. One roll always happens, and with chance $\frac{2}{3}$ you start over: $E = 1 + \frac{2}{3}E$, so $E = 3$.
