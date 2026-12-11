---
order: 18
difficulty: hard
from: logarithms/03-log-equations
choices: ["9","12","18","28","30"]
answer: B
mistakes:
  A: "That's $y$ alone. Add $x = 3$."
  C: "That's $9 + 9$. From $x^3 = 27$, $x$ is 3."
  D: "That's $1 + 27$. A log can't have base 1."
  E: "That's $3 + 27$, from $y = x^3$. The equation gives $\\log_x y = 2$, so $y = x^2$."
verify: "range(2, 27).filter((x) => 27 % x === 0).map((x) => [x, 27 / x]).filter(([x, y]) => Math.abs(Math.log(y) / Math.log(x) + Math.log(x) / Math.log(y) - 2.5) < 1e-9).map(([x, y]) => x + y)[0]"
---

Positive numbers $x$ and $y$, neither equal to 1, satisfy $\log_x y + \log_y x = \frac{5}{2}$ and $xy = 27$. What is $x + y$?

## Hint

The two logs are reciprocals of each other. Call one of them $L$.

## Hint 2

$L + \frac{1}{L} = \frac{5}{2}$ gives $L = 2$ or $L = \frac{1}{2}$.

## Solution

**Step 1.** Let $L = \log_x y$. Then $\log_y x = \frac{1}{L}$, so $L + \frac{1}{L} = \frac{5}{2}$.

**Step 2.** Multiplying by $2L$: $2L^2 - 5L + 2 = 0$, so $(2L - 1)(L - 2) = 0$ and $L$ is 2 or $\frac{1}{2}$.

**Step 3.** If $L = 2$, then $y = x^2$, so $x^3 = 27$. That gives $x = 3$ and $y = 9$. If $L = \frac{1}{2}$, the two numbers swap: $x = 9$ and $y = 3$.

**Step 4.** Either way, $x + y = 12$.

**Answer: (B) 12**
