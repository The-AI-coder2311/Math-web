---
order: 7
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["$2$","$x$","$2x$","$x - 1$","$x + 1$"]
answer: E
mistakes:
  A: "That is P(1). The remainder must also match P(−1) = 0."
  B: "That accounts for the odd power but forgets the even one."
  C: "Check P(−1): it is −1 + 1 = 0, so the remainder must be 0 at x = −1."
  D: "At x = 1, this gives 0. The remainder there must be P(1) = 2."
verify: "(() => { const p = (x) => x ** 51 + x ** 20; const a = (p(1) - p(-1)) / 2, b = (p(1) + p(-1)) / 2; return (a === 1 ? \"\" : a) + \"x + \" + b; })()"
---

What is the remainder when $x^{51} + x^{20}$ is divided by $x^2 - 1$?

## Hint

The remainder is $ax + b$. Find $P(1)$ and $P(-1)$.

## Hint 2

$P(1) = 2$ and $P(-1) = -1 + 1 = 0$.

## Solution

**Step 1.** Write the remainder as $ax + b$. Then $a + b = P(1) = 2$ and $-a + b = P(-1) = 0$.

**Step 2.** So $a = 1$ and $b = 1$. The remainder is $x + 1$.

**Answer: (E) $x + 1$**

## Another way

Since $x^2$ leaves remainder 1, every even power leaves remainder 1 and every odd power leaves remainder $x$. So $x^{51} + x^{20}$ leaves $x + 1$.
