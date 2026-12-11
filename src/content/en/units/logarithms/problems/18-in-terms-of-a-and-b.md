---
order: 18
difficulty: hard
lesson: 02-log-rules
choices: ["$\\frac{a + 2b}{2a + b}$","$\\frac{2a + b}{a + 2b}$","$\\frac{a + 2b}{a + b}$","$a + 2b - 2a - b$","$\\frac{2b}{a}$"]
answer: A
mistakes:
  B: "That is log₁₈ 12, upside down from what you want."
  C: "Check the bottom: 12 = 2² × 3, so log 12 = 2a + b."
  D: "That is log(18/12), a difference. Change of base divides."
  E: "Factor both numbers fully: 18 = 2 × 3² and 12 = 2² × 3."
verify: "((a, b) => [[\"\\\\frac{a + 2b}{2a + b}\", (a + 2 * b) / (2 * a + b)], [\"\\\\frac{2a + b}{a + 2b}\", (2 * a + b) / (a + 2 * b)], [\"\\\\frac{a + 2b}{a + b}\", (a + 2 * b) / (a + b)], [\"a + 2b - 2a - b\", a + 2 * b - 2 * a - b], [\"\\\\frac{2b}{a}\", (2 * b) / a]].find(([, x]) => Math.abs(x - Math.log(18) / Math.log(12)) < 1e-12)[0])(Math.log10(2), Math.log10(3))"
---

Let $a = \log 2$ and $b = \log 3$. Which expression equals $\log_{12} 18$?

## Hint

Change to base 10, then factor 18 and 12 into 2s and 3s.

## Hint 2

$18 = 2 \times 3^2$ and $12 = 2^2 \times 3$.

## Solution

**Step 1.** $\log_{12} 18 = \frac{\log 18}{\log 12}$.

**Step 2.** $\log 18 = \log 2 + 2\log 3 = a + 2b$ and $\log 12 = 2\log 2 + \log 3 = 2a + b$.

**Step 3.** So $\log_{12} 18 = \frac{a + 2b}{2a + b}$.

**Answer: (A) $\frac{a + 2b}{2a + b}$**
