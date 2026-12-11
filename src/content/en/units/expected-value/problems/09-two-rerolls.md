---
order: 9
difficulty: hard
lesson: 01-expected-value-tools
choices: ["3","$\\frac{13}{4}$","$\\frac{7}{2}$","$\\frac{15}{4}$","4"]
answer: B
mistakes:
  A: "That is the value with one reroll. A second reroll is worth something too."
  C: "Check the keeping rule for the first roll. It must beat 3, the value of continuing, so only a 4 is kept."
  D: "You may have kept a 3 on the first roll. Continuing is worth exactly 3, so keeping a 3 is no better."
  E: "That is the best possible prize, not the average."
verify: "toFraction(((v) => sum(range(1, 4).map((x) => Math.max(x, v))) / 4)(sum(range(1, 4).map((x) => Math.max(x, 2.5))) / 4))"
---

You roll a fair 4-sided die numbered 1 to 4. You may reroll it up to two times, and you win whatever number you stop on. With the best plan, what is your expected prize?

## Hint

Work backward. With one reroll left, what is continuing worth?

## Hint 2

With one reroll left, the best plan is worth 3. So on the first roll, keep only rolls above 3.

## Solution

**Step 1.** With one reroll left, keep a 3 or 4 and reroll otherwise. That plan is worth $\frac{3 + 4}{4} + \frac{2}{4} \times \frac{5}{2} = 3$.

**Step 2.** On the first roll, keep only a 4, since continuing is worth 3:

$$\frac{4}{4} + \frac{3}{4} \times 3 = 1 + \frac{9}{4} = \frac{13}{4}$$

**Answer: (B) $\frac{13}{4}$**
