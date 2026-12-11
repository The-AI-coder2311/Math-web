---
order: 6
difficulty: medium
lesson: 01-what-is-a-log
choices: ["12","19","20","21","40"]
answer: C
mistakes:
  A: "Check the log of 3. It is about 0.477, not 0.3."
  B: "That is the whole-number part of the log. Add 1."
  D: "Check the multiplication: 40 × 0.477 is about 19.08."
  E: "Multiplying by 3 doesn’t add a digit every time."
verify: "String(3n ** 40n).length"
---

How many digits does $3^{40}$ have? Use $\log 3 \approx 0.477$.

## Hint

Find $\log 3^{40} = 40 \log 3$.

## Hint 2

Take the whole-number part of the log and add 1.

## Solution

**Step 1.** $\log 3^{40} = 40 \times 0.477 = 19.08$.

**Step 2.** The whole-number part is 19, so $3^{40}$ has 20 digits.

**Answer: (C) 20**
