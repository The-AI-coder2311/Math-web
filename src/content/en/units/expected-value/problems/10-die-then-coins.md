---
order: 10
difficulty: medium
lesson: 01-expected-value-tools
choices: ["1","$\\frac{3}{2}$","$\\frac{7}{4}$","3","$\\frac{7}{2}$"]
answer: C
mistakes:
  A: "Each flip gives heads half the time, but you flip 3.5 times on average, not 2."
  B: "You may have used 3 as the average roll. A die averages 3.5."
  D: "That is half of 6, the largest roll. Use the average roll."
  E: "That is the expected number of flips. Only about half of them are heads."
verify: "toFraction(sum(range(1, 6).map((n) => n / 2)) / 6)"
---

You roll a fair die, and then flip a fair coin as many times as the number you rolled. What is the expected number of heads?

## Hint

If you roll $n$, you expect $\frac{n}{2}$ heads.

## Hint 2

Average $\frac{n}{2}$ over the six possible rolls.

## Solution

**Step 1.** For a roll of $n$, the expected number of heads is $\frac{n}{2}$.

**Step 2.** Average over the six rolls: $\frac{1}{6} \times \frac{1 + 2 + 3 + 4 + 5 + 6}{2} = \frac{1}{6} \times \frac{21}{2} = \frac{7}{4}$.

**Step 3.** In words: you expect 3.5 flips, and half of them are heads.

**Answer: (C) $\frac{7}{4}$**
