---
order: 4
difficulty: easy
lesson: 01-what-is-a-log
choices: ["1 and 2","2 and 3","3 and 4","4 and 5","5 and 6"]
answer: D
mistakes:
  A: "Powers of 3 grow fast, but 3² is only 9."
  B: "$3^3 = 27$, which is still far below 200."
  C: "$3^4 = 81$, which is still below 200."
  E: "$3^5 = 243$, which is already past 200."
verify: "(() => { const y = Math.floor(Math.log(200) / Math.log(3)); return y + \" and \" + (y + 1); })()"
---

The number $\log_3 200$ lies between which two consecutive whole numbers?

## Hint

List powers of 3 until you pass 200.

## Hint 2

3, 9, 27, 81, 243.

## Solution

**Step 1.** $3^4 = 81$ and $3^5 = 243$.

**Step 2.** Since $81 < 200 < 243$, the log is between 4 and 5.

**Answer: (D) 4 and 5**
