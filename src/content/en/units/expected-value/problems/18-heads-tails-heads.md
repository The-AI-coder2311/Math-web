---
order: 18
difficulty: hard
lesson: 02-states-and-recursion
choices: ["8","10","12","14","16"]
answer: B
mistakes:
  A: "That is the answer for HHT. In HTH, a miss after HT sends you all the way back."
  C: "Check the state after H T. A tails there leaves no progress at all, but a heads after H keeps you at H."
  D: "That is the wait for three heads in a row."
  E: "Check the state after H. A heads there keeps your progress, since that new heads starts HTH again."
verify: "Math.round(((s) => { for (let t = 0; t < 5000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[2] / 2 + s[1] / 2, 1 + s[0] / 2]; return s[0]; })([0, 0, 0]))"
---

You flip a fair coin until the pattern heads, tails, heads appears in three flips in a row. What is the expected number of flips?

## Hint

Use three states: no progress, "ends in H", and "ends in H T".

## Hint 2

From "ends in H", a heads keeps you at "ends in H". From "ends in H T", a tails sends you to no progress.

## Solution

**Step 1.** Let $a$, $b$, $c$ be the expected flips still needed from no progress, from "ends in H", and from "ends in H T":

$$a = 1 + \tfrac{1}{2}b + \tfrac{1}{2}a, \quad b = 1 + \tfrac{1}{2}c + \tfrac{1}{2}b, \quad c = 1 + \tfrac{1}{2} \times 0 + \tfrac{1}{2}a$$

**Step 2.** The first two equations give $a = 2 + b$ and $b = 2 + c$, so $a = 4 + c = 5 + \frac{1}{2}a$.

**Step 3.** So $\frac{1}{2}a = 5$ and $a = 10$.

**Answer: (B) 10**
