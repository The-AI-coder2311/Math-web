---
order: 8
difficulty: medium
lesson: 01-what-is-a-log
choices: ["$11^{10}$","$7^{20}$","$2^{60}$","$3^{40}$","$5^{30}$"]
answer: E
mistakes:
  A: "Rewrite each one as something to the 10th power: this is the smallest base, 11."
  B: "$7^{20} = 49^{10}$, which is small compared with the others."
  C: "$2^{60} = 64^{10}$. Compare its base with the others."
  D: "$3^{40} = 81^{10}$, but another choice has a bigger base."
verify: "[\"11^{10}\", \"7^{20}\", \"2^{60}\", \"3^{40}\", \"5^{30}\"][[10 * Math.log(11), 20 * Math.log(7), 60 * Math.log(2), 40 * Math.log(3), 30 * Math.log(5)].reduce((best, x, i, all) => (x > all[best] ? i : best), 0)]"
---

Which of these numbers is the largest?

## Hint

All the exponents are multiples of 10. Write each number as something to the 10th power.

## Hint 2

For example, $2^{60} = (2^6)^{10} = 64^{10}$.

## Solution

**Step 1.** Rewrite each with exponent 10: $11^{10}$, $7^{20} = 49^{10}$, $2^{60} = 64^{10}$, $3^{40} = 81^{10}$, and $5^{30} = 125^{10}$.

**Step 2.** The biggest base is 125, so $5^{30}$ is the largest.

**Answer: (E) $5^{30}$**
