---
order: 13
difficulty: easy
lesson: 02-the-floor-function
choices: ["3", "7", "9", "10", "12"]
answer: D
mistakes:
  A: "That's only the second floor. Add the first one."
  B: "That's only the first floor. Add the second one."
  C: "Check the second one: $3^2 = 9$ is less than 10, so $\\sqrt{10}$ is more than 3."
  E: "That rounds both roots up. The floor rounds down."
verify: "range(0, 50).filter((n) => n * n <= 50).length - 1 + range(0, 50).filter((n) => n * n <= 10).length - 1"
---

What is $\lfloor \sqrt{50} \rfloor + \lfloor \sqrt{10} \rfloor$?

## Hint

Trap each root between two whole numbers.

## Hint 2

50 is between $7^2$ and $8^2$.

## Solution

$7^2 = 49$ and $8^2 = 64$, so $\sqrt{50}$ is between 7 and 8, and its floor is 7. $3^2 = 9$ and $4^2 = 16$, so the floor of $\sqrt{10}$ is 3. The sum is $7 + 3 = 10$.

**Answer: (D) 10**
