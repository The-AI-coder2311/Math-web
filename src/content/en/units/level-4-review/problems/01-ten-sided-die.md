---
order: 1
difficulty: easy
from: expected-value/01-expected-value-tools
choices: ["5","$\\frac{11}{2}$","6","$\\frac{13}{2}$","10"]
answer: B
mistakes:
  A: "That is half of the largest face. Average all ten faces."
  C: "Check the sum: 1 + 2 + ... + 10 = 55, and 55 ÷ 10 = 5.5."
  D: "That averages 3 through 10. Include 1 and 2."
  E: "That is the largest face, not the average."
verify: "fraction(sum(range(1, 10)), 10)"
---

A fair 10-sided die has faces numbered 1 through 10. What is the expected value of one roll?

## Hint

Each face is equally likely, so the expected value is the plain average.

## Hint 2

$1 + 2 + \cdots + 10 = 55$.

## Solution

The faces add to 55, so the average is $\frac{55}{10} = \frac{11}{2}$.

**Answer: (B) $\frac{11}{2}$**
