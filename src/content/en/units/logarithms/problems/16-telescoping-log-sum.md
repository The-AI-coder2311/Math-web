---
order: 16
difficulty: medium
lesson: 02-log-rules
choices: ["1","2","3","1000"]
answer: C
mistakes:
  A: "Combine the terms into one log first. The product of the fractions telescopes."
  B: "Check the last fraction. The product ends at 1000/999, which leaves 1000."
  D: "That is the product inside the log. Take its log."
verify: "Math.round(sum(range(1, 999).map((k) => Math.log10(1 + 1 / k))))"
---

What is $\log \frac{2}{1} + \log \frac{3}{2} + \log \frac{4}{3} + \cdots + \log \frac{1000}{999}$? (The base is 10.)

## Hint

The product rule turns the sum into the log of one big product.

## Hint 2

In the product, each top cancels the next bottom.

## Solution

**Step 1.** The sum is $\log\left(\frac{2}{1} \times \frac{3}{2} \times \cdots \times \frac{1000}{999}\right)$.

**Step 2.** The product telescopes to $\frac{1000}{1} = 1000$, and $\log 1000 = 3$.

**Answer: (C) 3**
