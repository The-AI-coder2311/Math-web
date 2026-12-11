---
order: 6
difficulty: medium
lesson: 01-expected-value-tools
choices: ["$\\frac{5}{2}$","$\\frac{11}{4}$","3","$\\frac{13}{4}$","$\\frac{7}{2}$"]
answer: C
mistakes:
  A: "That is the value of one roll with no reroll. Rerolling the low numbers helps."
  B: "That comes from rerolling only a 1, or from rerolling 1, 2 and 3. Keep anything above the reroll value of 2.5."
  D: "Check the weights. Each first roll has probability one quarter, and a reroll is worth 2.5."
  E: "That would need the second roll to be worth more than 2.5. It is worth exactly 2.5."
verify: "toFraction(Math.max(...range(0, 4).map((t) => sum(range(1, 4).map((x) => (x > t ? x : 2.5))) / 4)))"
---

You roll a fair 4-sided die numbered 1 to 4. You may reroll it once, and if you do, you must keep the second roll. You win the number you keep. With the best plan, what is your expected prize?

## Hint

A reroll is worth the average of one roll. Which first rolls beat that?

## Hint 2

One roll averages 2.5, so keep a 3 or a 4 and reroll a 1 or a 2.

## Solution

**Step 1.** A reroll is worth $\frac{1 + 2 + 3 + 4}{4} = \frac{5}{2}$. Keep a first roll of 3 or 4.

**Step 2.** The expected prize is

$$\frac{3 + 4}{4} + \frac{2}{4} \times \frac{5}{2} = \frac{7}{4} + \frac{5}{4} = 3$$

**Answer: (C) 3**
