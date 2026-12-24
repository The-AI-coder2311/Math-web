---
order: 22
difficulty: medium
from: functions-floors/02-the-floor-function
choices: ["4", "5", "6", "12", "13"]
answer: B
mistakes:
  A: "Check both ends. 36 and 48 are both allowed."
  C: "51 is too big. Its square root is more than 7."
  D: "There are 13 integers from 36 to 48, and only some are multiples of 3."
  E: "That counts every $n$ with the right floor. Keep only the multiples of 3."
verify: "range(1, 1000).filter((n) => Math.floor(Math.sqrt(n)) === 6 && n % 3 === 0).length"
---

How many positive multiples of 3, $n$, satisfy $\lfloor \sqrt{n} \rfloor = 6$?

## Hint

Rewrite the floor as $6 \le \sqrt{n} < 7$.

## Hint 2

Square everything: $36 \le n < 49$.

## Solution

$6 \le \sqrt{n} < 7$ means $36 \le n < 49$. The multiples of 3 in that range are 36, 39, 42, 45 and 48, so there are 5.

**Answer: (B) 5**
