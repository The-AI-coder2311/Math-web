---
order: 26
difficulty: medium
from: expected-value/01-expected-value-tools
choices: ["7","10","12","14","$\\frac{147}{10}$"]
answer: E
mistakes:
  A: "That is 6 + 1. The later toys take much longer to find."
  B: "Add all six stages: 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1."
  C: "That is 6 × 2. Each stage waits 6/k boxes when k toys are missing."
  D: "Check the last stages: waiting for the last toy alone takes 6 boxes."
verify: "toFraction(sum(range(1, 6).map((k) => 6 / k)))"
---

Each cereal box holds one of 6 toys, each equally likely. What is the expected number of boxes you must open to collect all 6 toys?

## Hint

When $k$ toys are still missing, a new toy comes with chance $\frac{k}{6}$.

## Hint 2

Add $\frac{6}{6} + \frac{6}{5} + \frac{6}{4} + \frac{6}{3} + \frac{6}{2} + \frac{6}{1}$.

## Solution

Add the stage waits: $6\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} + \frac{1}{6}\right) = 6 \times \frac{49}{20} = \frac{147}{10}$, about 14.7 boxes.

**Answer: (E) $\frac{147}{10}$**
