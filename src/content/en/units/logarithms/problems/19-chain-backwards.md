---
order: 19
difficulty: hard
lesson: 02-log-rules
choices: ["$\\frac{1}{6}$","$\\frac{1}{5}$","$\\frac{5}{6}$","5","6"]
answer: A
mistakes:
  B: "The logs multiply along a chain, they don’t add: log_a c = 2 × 3."
  C: "Check the chain: log_a c = log_a b × log_b c = 6."
  D: "That adds the logs. Along a chain, logs multiply."
  E: "That is $\\log_a c$. The question asks for $\\log_c a$, its reciprocal."
verify: "toFraction(Math.log(2) / Math.log(64))"
---

If $\log_a b = 2$ and $\log_b c = 3$, what is $\log_c a$?

## Hint

First find $\log_a c$ by chaining: $\log_a c = \log_a b \times \log_b c$.

## Hint 2

$\log_c a$ is the reciprocal of $\log_a c$.

## Solution

**Step 1.** $\log_a c = \log_a b \times \log_b c = 2 \times 3 = 6$.

**Step 2.** Flipping base and number gives the reciprocal: $\log_c a = \frac{1}{6}$.

**Check with numbers:** take $a = 2$, $b = 4$, $c = 64$. Then $\log_{64} 2 = \frac{1}{6}$.

**Answer: (A) $\frac{1}{6}$**
