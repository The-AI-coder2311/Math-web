---
order: 12
difficulty: easy
lesson: 02-complex-plane
choices: ["14","25","48","50","100"]
answer: D
mistakes:
  A: "That adds 4 and 10. Moduli multiply."
  B: "That is 5 × 5. The second number has modulus 10."
  C: "Find each modulus first: 5 and 10."
  E: "That is 10², not 5 × 10."
verify: "Math.round(Math.hypot(...cprod([[3, 4], [8, -6]])))"
---

What is $|(3 + 4i)(8 - 6i)|$?

## Hint

The modulus of a product is the product of the moduli.

## Hint 2

$|3 + 4i| = 5$ and $|8 - 6i| = 10$.

## Solution

**Step 1.** $|3 + 4i| = 5$ and $|8 - 6i| = 10$.

**Step 2.** The modulus of the product is $5 \times 10 = 50$.

**Answer: (D) 50**
