---
order: 14
difficulty: medium
lesson: 02-log-rules
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: E
mistakes:
  A: "Change to base 2: 16 is 2⁴ and 8 is 2³."
  B: "Check the top: log₂ 8 = 3, not 1."
  C: "That is log₁₆ 4. Here the number is 8."
  D: "Check the bottom: log₂ 16 = 4."
verify: "toFraction(Math.log(8) / Math.log(16))"
---

What is $\log_{16} 8$?

## Hint

Switch to base 2.

## Hint 2

$\log_{16} 8 = \frac{\log_2 8}{\log_2 16}$.

## Solution

**Step 1.** $\log_{16} 8 = \frac{\log_2 8}{\log_2 16} = \frac{3}{4}$.

**Check:** $16^{3/4}$ is the fourth root of 16, cubed, which is $2^3 = 8$.

**Answer: (E) $\frac{3}{4}$**
