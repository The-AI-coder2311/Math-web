---
order: 17
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-9","-3","-2","2","3"]
answer: B
mistakes:
  A: "Divide by the leading coefficient, 3."
  C: "That is the sum of the roots, −6 ÷ 3."
  D: "That is minus the sum of the roots."
  E: "Check the sign. The pairwise sum is c ÷ a with no minus sign."
verify: "Math.round(((z) => cprod([z[0], z[1]])[0] + cprod([z[1], z[2]])[0] + cprod([z[2], z[0]])[0])(roots([3, 6, -9, 1])))"
---

Let $r$, $s$ and $t$ be the roots of $3x^3 + 6x^2 - 9x + 1$. What is $rs + st + tr$?

## Hint

The pairwise sum is $\frac{c}{a}$, with a plus sign.

## Hint 2

Here $c = -9$ and $a = 3$.

## Solution

**Step 1.** The pairwise sum is $\frac{c}{a} = \frac{-9}{3}$.

**Step 2.** That is $-3$.

**Answer: (B) -3**
