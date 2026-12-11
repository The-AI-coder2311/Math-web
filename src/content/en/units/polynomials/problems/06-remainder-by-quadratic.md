---
order: 6
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["$3x + 1$","$3x - 1$","$x + 3$","$x - 3$","$4x - 2$"]
answer: A
mistakes:
  B: "Check the constant: at x = 1 the remainder must be 4, and 3 − 1 = 2."
  C: "You may have swapped a and b. At x = −1, this gives 2 instead of −2."
  D: "At x = 1, this gives −2. The remainder there must be 4."
  E: "At x = −1, this gives −6. It must give −2."
verify: "(() => { const b = (4 + -2) / 2, a = (4 - -2) / 2; return a + \"x + \" + b; })()"
---

A polynomial $P(x)$ has $P(1) = 4$ and $P(-1) = -2$. What is the remainder when $P(x)$ is divided by $x^2 - 1$?

## Hint

Dividing by a quadratic leaves a remainder of the form $ax + b$.

## Hint 2

Plug in $x = 1$ and $x = -1$: $a + b = 4$ and $-a + b = -2$.

## Solution

**Step 1.** Write $P(x) = (x^2 - 1)Q(x) + ax + b$. The roots of $x^2 - 1$ are 1 and $-1$.

**Step 2.** At $x = 1$: $a + b = 4$. At $x = -1$: $-a + b = -2$.

**Step 3.** Adding gives $2b = 2$, so $b = 1$, and then $a = 3$. The remainder is $3x + 1$.

**Answer: (A) $3x + 1$**
