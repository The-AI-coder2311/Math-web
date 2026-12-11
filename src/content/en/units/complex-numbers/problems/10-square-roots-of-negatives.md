---
order: 10
difficulty: medium
lesson: 01-imaginary-unit
choices: ["-36","-6","6","36"]
answer: B
mistakes:
  A: "That multiplies −4 by −9 inside one root without taking the root, and with a sign slip."
  C: "That multiplies under one square root: $\\sqrt{36}$. With negatives, rewrite each root with $i$ first."
  D: "That is (−4)(−9). Take square roots, and rewrite them with i first."
verify: "cprod([[0, Math.sqrt(4)], [0, Math.sqrt(9)]])[0]"
---

What is $\sqrt{-4} \cdot \sqrt{-9}$?

## Hint

Rewrite each square root using $i$: $\sqrt{-4} = 2i$.

## Hint 2

$\sqrt{-9} = 3i$, and $i^2 = -1$.

## Solution

**Step 1.** $\sqrt{-4} = 2i$ and $\sqrt{-9} = 3i$.

**Step 2.** $2i \cdot 3i = 6i^2 = -6$.

The rule $\sqrt{a}\sqrt{b} = \sqrt{ab}$ only works when $a$ and $b$ aren't both negative.

**Answer: (B) -6**
