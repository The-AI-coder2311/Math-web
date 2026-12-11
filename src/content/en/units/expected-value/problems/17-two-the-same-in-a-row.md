---
order: 17
difficulty: medium
lesson: 02-states-and-recursion
choices: ["2","3","$\\frac{7}{2}$","4","6"]
answer: B
mistakes:
  A: "Two flips is the fewest you could need. On average you need more."
  C: "After the first flip, each new flip matches the one before it with chance one half."
  D: "That is the wait for heads then tails. Here either matching pair ends the game."
  E: "That is the wait for two heads in a row. Two tails in a row also ends this game."
verify: "Math.round(((s) => { for (let t = 0; t < 4000; t++) s = [1 + s[1], 1 + s[1] / 2]; return s[0]; })([0, 0]))"
---

You flip a fair coin until two flips in a row match, either two heads or two tails. What is the expected number of flips?

## Hint

The first flip never ends the game. What is the chance that each later flip ends it?

## Hint 2

Each flip after the first matches the flip before it with chance one half.

## Solution

**Step 1.** The first flip starts the game. After that, every flip matches the one before it with chance $\frac{1}{2}$, no matter what came before.

**Step 2.** So after the first flip you wait $\frac{1}{1/2} = 2$ more flips on average, for a total of $1 + 2 = 3$.

**Answer: (B) 3**
