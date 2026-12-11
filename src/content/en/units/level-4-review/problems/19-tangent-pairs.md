---
order: 19
difficulty: hard
from: trigonometry/02-identities
choices: ["1","2","4","8","16"]
answer: C
mistakes:
  A: "Every factor is more than 1, so the product is more than 1."
  B: "That's one pair. There are two pairs that add to $45^\\circ$: 5 with 40, and 10 with 35."
  D: "That's $2^3$. There are 4 factors, but they make only 2 pairs."
  E: "That's $2^4$, as if each factor were 2. Each pair of factors multiplies to 2."
verify: "Math.round([5, 10, 35, 40].reduce((p, d) => p * (1 + Math.tan((d * Math.PI) / 180)), 1))"
---

What is $(1 + \tan 5^\circ)(1 + \tan 10^\circ)(1 + \tan 35^\circ)(1 + \tan 40^\circ)$?

## Hint

Pair the angles that add to $45^\circ$. Use the tangent addition formula on each pair.

## Hint 2

If $A + B = 45^\circ$, then $\frac{\tan A + \tan B}{1 - \tan A \tan B} = 1$. Rearrange that, then expand $(1 + \tan A)(1 + \tan B)$.

## Solution

**Step 1.** If $A + B = 45^\circ$, then $\tan(A + B) = 1$, so $\tan A + \tan B = 1 - \tan A \tan B$.

**Step 2.** Then $(1 + \tan A)(1 + \tan B) = 1 + (\tan A + \tan B) + \tan A \tan B = 1 + 1 = 2$.

**Step 3.** Pair $5^\circ$ with $40^\circ$ and $10^\circ$ with $35^\circ$. Each pair gives 2, so the product is $2 \times 2 = 4$.

**Answer: (C) 4**
