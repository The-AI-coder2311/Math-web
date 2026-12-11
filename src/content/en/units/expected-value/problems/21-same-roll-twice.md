---
order: 21
difficulty: medium
lesson: 02-states-and-recursion
choices: ["5","6","7","12","36"]
answer: C
mistakes:
  A: "You need at least 2 rolls, and a match is not likely on the second one."
  B: "That counts only the rolls after the first one. Add the first roll."
  D: "That doubles 6. After the first roll you wait 6 more rolls, not 12."
  E: "That is the number of ordered pairs of rolls, not a waiting time."
verify: "Math.round(1 + sum(range(1, 500).map((k) => k * (5 / 6) ** (k - 1) / 6)))"
---

You roll a fair die until you roll the same number twice in a row. What is the expected number of rolls?

## Hint

The first roll can’t end the game. What is the chance each later roll ends it?

## Hint 2

Each roll after the first matches the one before it with chance one sixth.

## Solution

**Step 1.** After the first roll, each roll matches the previous one with chance $\frac{1}{6}$, whatever came before.

**Step 2.** So after the first roll you wait 6 more rolls on average, for a total of $1 + 6 = 7$.

**Answer: (C) 7**
