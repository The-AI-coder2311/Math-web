---
order: 29
difficulty: hard
lesson: 03-functions-as-machines
choices: ["-1", "1", "$\\frac{3}{2}$", "$\\frac{7}{2}$", "6"]
answer: A
mistakes:
  B: "Check the sign when you solve the two equations."
  C: "That's the right side of the second equation, not $f(2)$."
  D: "That's $f\\left(\\frac{1}{2}\\right)$. The question asks for $f(2)$."
  E: "That's the right side of the first equation, not $f(2)$."
verify: "range(-40, 40).map((k) => k / 2).find((a) => (6 - a) / 2 + 2 * a === 1.5)"
---

A function satisfies $f(x) + 2f\left(\frac{1}{x}\right) = 3x$ for every nonzero real number $x$. What is $f(2)$?

## Hint

Put in $x = 2$. Which other value of $f$ shows up?

## Hint 2

Now put in $x = \frac{1}{2}$, and you'll have two equations with two unknowns.

## Solution

Let $a = f(2)$ and $b = f\left(\frac{1}{2}\right)$. Putting in $x = 2$ gives $a + 2b = 6$. Putting in $x = \frac{1}{2}$ gives $b + 2a = \frac{3}{2}$. Double the second equation: $4a + 2b = 3$. Subtract the first: $3a = -3$, so $a = -1$.

**Answer: (A) -1**
