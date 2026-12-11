---
order: 13
difficulty: medium
from: logarithms/03-log-equations
choices: ["-8","-6","-2","0","2"]
answer: E
mistakes:
  A: "Check it: $\\log_2(-8)$ isn't defined. Throw that root out."
  B: "That's the sum of the roots of $x^2 + 6x - 16 = 0$. Only one of them works."
  C: "That comes from factoring as $(x - 8)(x + 2)$, which has the wrong middle sign. A negative number can't go into a log anyway."
  D: "$\\log_2 0$ isn't defined. Rewrite the equation as $x(x + 6) = 2^4$."
verify: "range(-20, 20).filter((x) => x > 0 && Math.abs(Math.log2(x) + Math.log2(x + 6) - 4) < 1e-9)[0]"
---

What number $x$ satisfies $\log_2 x + \log_2 (x + 6) = 4$?

## Hint

Combine the two logs into one, then undo the log.

## Hint 2

$x(x + 6) = 16$. After you solve, check each answer in the original equation.

## Solution

**Step 1.** Combining gives $\log_2\big(x(x + 6)\big) = 4$, so $x(x + 6) = 16$.

**Step 2.** Then $x^2 + 6x - 16 = 0$, which factors as $(x + 8)(x - 2) = 0$. So $x$ is $-8$ or $2$.

**Step 3.** You can't take the log of a negative number, so $-8$ fails. Check 2: $\log_2 2 + \log_2 8 = 1 + 3 = 4$.

**Answer: (E) 2**
