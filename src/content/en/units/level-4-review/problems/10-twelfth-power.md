---
order: 10
difficulty: medium
from: complex-numbers/02-complex-plane
choices: ["-64","-4","16","64","4096"]
answer: A
mistakes:
  B: "That's $(1 - i)^4$. Keep going to the 12th power."
  C: "That's $(1 - i)^8$. Keep going to the 12th power."
  D: "Check the sign: $(-2i)^6 = 64i^6$, and $i^6 = -1$."
  E: "That's $2^{12}$. The length of $1 - i$ is $\\sqrt{2}$, not 2."
verify: "Math.round(cprod(Array(12).fill([1, -1]))[0])"
---

What is $(1 - i)^{12}$?

## Hint

Square first: what is $(1 - i)^2$?

## Hint 2

$(1 - i)^2 = 1 - 2i + i^2 = -2i$. Then raise that to the 6th power.

## Solution

**Step 1.** $(1 - i)^2 = 1 - 2i + i^2 = -2i$.

**Step 2.** $(1 - i)^{12} = (-2i)^6 = 64 \cdot i^6$.

**Step 3.** $i^6 = i^4 \cdot i^2 = -1$, so the answer is $-64$.

**Answer: (A) -64**

## Another way

$1 - i$ has length $\sqrt{2}$ and angle $-45^\circ$. Its 12th power has length $\sqrt{2}^{12} = 64$ and angle $-540^\circ$, which points the same way as $180^\circ$. So the answer is $-64$.
