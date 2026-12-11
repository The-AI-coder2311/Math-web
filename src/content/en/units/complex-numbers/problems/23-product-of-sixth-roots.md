---
order: 23
difficulty: medium
lesson: 03-roots-of-unity
choices: ["-6","-1","0","1","6"]
answer: B
mistakes:
  A: "The roots all have length 1, so their product has length 1 too."
  C: "0 isn’t a root, so the product can’t be 0."
  D: "Check the real roots: 1 and −1 multiply to −1, and the other pairs multiply to 1."
  E: "That counts the roots. Multiply them instead."
verify: "Math.round(cprod(roots([1, 0, 0, 0, 0, 0, -1]))[0])"
---

What is the product of all 6 solutions of $z^6 = 1$?

## Hint

Use Vieta on $z^6 - 1$.

## Hint 2

For an even degree, the product of the roots equals the constant term.

## Solution

**Step 1.** For $z^6 - 1$, the product of the roots is $(-1)^6 \times (-1) = -1$.

**Check:** the roots are $1$, $-1$ and two conjugate pairs. Each pair multiplies to 1, and $1 \times (-1) = -1$.

**Answer: (B) -1**
