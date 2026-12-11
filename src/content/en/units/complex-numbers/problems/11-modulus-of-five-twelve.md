---
order: 11
difficulty: easy
lesson: 02-complex-plane
choices: ["7","$\\sqrt{119}$","13","17","169"]
answer: C
mistakes:
  A: "That is 12 − 5. The modulus uses the Pythagorean Theorem."
  B: "That subtracts the squares. Add them: 25 + 144."
  D: "That is 5 + 12. Use the Pythagorean Theorem."
  E: "That is the modulus squared. Take the square root."
verify: "Math.hypot(5, -12)"
---

What is $|5 - 12i|$?

## Hint

$|a + bi| = \sqrt{a^2 + b^2}$.

## Hint 2

$\sqrt{25 + 144}$.

## Solution

**Step 1.** $|5 - 12i| = \sqrt{25 + 144} = \sqrt{169}$.

**Step 2.** That is 13.

**Answer: (C) 13**
