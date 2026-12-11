---
order: 22
difficulty: easy
lesson: 03-log-equations
choices: ["5","9","10","13","85"]
answer: D
mistakes:
  A: "That makes x − 4 = 1, which has log 0."
  B: "That is x − 4. Add 4 to get x."
  C: "That makes x − 4 = 6. The inside must be 3² = 9."
  E: "That uses 3⁴. The equation says the log is 2."
verify: "range(5, 200).find((x) => Math.abs(Math.log(x - 4) / Math.log(3) - 2) < 1e-12)"
---

Solve $\log_3(x - 4) = 2$.

## Hint

Rewrite the log equation as an exponent equation.

## Hint 2

$x - 4 = 3^2$.

## Solution

**Step 1.** $\log_3(x - 4) = 2$ means $x - 4 = 3^2 = 9$.

**Step 2.** So $x = 13$.

**Answer: (D) 13**
