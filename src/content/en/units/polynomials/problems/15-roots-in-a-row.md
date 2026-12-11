---
order: 15
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["15","19","23","27","35"]
answer: C
mistakes:
  A: "That is the product of the roots. The answer is the pairwise sum."
  B: "Check the roots. They are 1, 3 and 5."
  D: "That is 3 × 9. Use the roots to find the pairwise sum: 3 + 15 + 5."
  E: "Check the product of 3 and 5. The pairwise sum is 1 × 3 + 3 × 5 + 5 × 1."
verify: "range(-50, 50).find((k) => range(-20, 20).filter((x) => x ** 3 - 9 * x ** 2 + k * x - 15 === 0).length === 3)"
---

The roots of $x^3 - 9x^2 + kx - 15$ form an arithmetic sequence. What is $k$?

## Hint

Call the roots $m - d$, $m$ and $m + d$. Their sum tells you $m$.

## Hint 2

The sum is $3m = 9$, so $m = 3$. Then use the product: $(3 - d) \times 3 \times (3 + d) = 15$.

## Solution

**Step 1.** The roots add to 9, so the middle root is 3.

**Step 2.** The product gives $3(9 - d^2) = 15$, so $d^2 = 4$ and $d = 2$. The roots are 1, 3 and 5.

**Step 3.** $k$ is the pairwise sum: $3 + 15 + 5 = 23$.

**Answer: (C) 23**
