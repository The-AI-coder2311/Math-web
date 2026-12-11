---
order: 29
difficulty: hard
lesson: 03-log-equations
choices: ["$\\log_{3/2} 3$","$\\log_2 3$","$\\log_3 2$","$\\log_{2/3} 3$","$\\log_6 3$"]
answer: A
mistakes:
  B: "Check: with $x = \\log_2 3 \\approx 1.58$, $2^x = 3$ but $3^{x - 1} \\approx 1.8$."
  C: "Take logs of both sides and collect the x terms on one side."
  D: "Check the sign. The x terms give x(log 3 − log 2) = log 3, and 3/2 is the base."
  E: "Moving the logs around, the base is 3 ÷ 2, not 3 × 2."
verify: "[\"\\\\log_{3/2} 3\", \"\\\\log_2 3\", \"\\\\log_3 2\", \"\\\\log_{2/3} 3\", \"\\\\log_6 3\"][[Math.log(3) / Math.log(1.5), Math.log(3) / Math.log(2), Math.log(2) / Math.log(3), Math.log(3) / Math.log(2 / 3), Math.log(3) / Math.log(6)].findIndex((x) => Math.abs(2 ** x - 3 ** (x - 1)) < 1e-9)]"
---

Which number solves $2^x = 3^{x - 1}$?

## Hint

Take a log of both sides and bring the exponents down.

## Hint 2

$x \log 2 = (x - 1)\log 3$. Collect the $x$ terms.

## Solution

**Step 1.** Taking logs: $x \log 2 = x \log 3 - \log 3$, so $x(\log 3 - \log 2) = \log 3$.

**Step 2.** So $x = \frac{\log 3}{\log 3 - \log 2} = \frac{\log 3}{\log \frac{3}{2}} = \log_{3/2} 3$.

**Answer: (A) $\log_{3/2} 3$**
