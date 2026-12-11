---
order: 2
difficulty: easy
lesson: 01-expected-value-tools
choices: ["0","$\\frac{1}{2}$","1","$\\frac{3}{2}$","2"]
answer: A
mistakes:
  B: "Recheck the expected prize. Add the even prizes, 2 + 4 + 6, and divide by all 6 rolls."
  C: "You may have divided the prizes by 4 instead of 6. All six rolls count, including the ones that pay nothing."
  D: "You may have averaged only the even prizes and the cost. The odd rolls pay nothing but still count."
  E: "That is the expected prize. The question asks for the expected gain, so subtract the $2 cost."
verify: "sum(range(1, 6).map((n) => (n % 2 === 0 ? n : 0))) / 6 - 2"
---

A game costs \$2 to play. You roll a fair die. If the roll is even, you win that many dollars. If it is odd, you win nothing. What is your expected gain per game, in dollars?

## Hint

First find the expected prize. Then subtract the cost.

## Hint 2

The prize is 2, 4 or 6 dollars, each with probability $\frac{1}{6}$, and 0 otherwise.

## Solution

**Step 1.** Expected prize:

$$\frac{2 + 4 + 6}{6} = \frac{12}{6} = 2$$

**Step 2.** Expected gain: $2 - 2 = 0$. The game is fair.

**Answer: (A) 0**
