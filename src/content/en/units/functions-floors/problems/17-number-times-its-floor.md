---
order: 17
difficulty: medium
lesson: 02-the-floor-function
choices: ["5", "5.3", "5.6", "6.2", "7"]
answer: C
mistakes:
  A: "That's the floor of $x$, not $x$ itself."
  B: "That's close to $\\sqrt{28}$, but you need $x$ times its floor, not $x$ times $x$."
  D: "The floor of 6.2 is 6, and $6 \\times 6.2 = 37.2$."
  E: "The floor of 7 is 7, which gives 49."
verify: "range(1, 28).filter((n) => Math.floor(28 / n) === n).map((n) => 28 / n)[0]"
---

The positive real number $x$ satisfies $x \lfloor x \rfloor = 28$. What is $x$?

## Hint

Let $n = \lfloor x \rfloor$. Then $n \le x < n + 1$.

## Hint 2

So $n^2 \le 28 < n(n + 1)$. Which $n$ fits?

## Solution

If $\lfloor x \rfloor = n$, then $28 = nx$ is at least $n^2$ and less than $n(n + 1)$. For $n = 5$, that range is 25 to 30, which contains 28. So $x = \frac{28}{5} = 5.6$. Its floor is 5, so it works.

**Answer: (C) 5.6**
