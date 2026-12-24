---
order: 9
difficulty: hard
lesson: 01-absolute-value
choices: ["3", "4", "6", "12", "16"]
answer: D
mistakes:
  A: "That's the center of the solutions. There are four of them to add."
  B: "That's how many solutions there are, not their sum."
  C: "That's the sum of one pair. There are two pairs."
  E: "That leaves out the negative solution."
verify: "sum(range(-100, 100).filter((x) => Math.abs(Math.abs(x - 3) - 5) === 2))"
---

What is the sum of all real solutions to $\big||x - 3| - 5\big| = 2$?

## Hint

Work from the outside in.

## Hint 2

The outer bars say that $|x - 3|$ is 2 away from 5.

## Solution

$|x - 3|$ is 2 away from 5, so it's 7 or 3. If $|x - 3| = 7$, then $x$ is 10 or $-4$. If $|x - 3| = 3$, then $x$ is 6 or 0. The sum is $10 - 4 + 6 + 0 = 12$. (Each pair is centered at 3, so each pair adds to 6.)

**Answer: (D) 12**
