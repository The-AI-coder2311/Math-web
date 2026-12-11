---
order: 26
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["$2x^2 + 7x + 3$","$3x^2 + 7x + 2$","$2x^2 - 7x + 3$","$x^2 - 7x + 6$","$3x^2 - 7x + 2$"]
answer: E
mistakes:
  A: "The signs don’t change when you flip the roots. Reverse the coefficients."
  B: "Check the middle sign. Reversing keeps the −7."
  C: "That is the original polynomial. Reverse its coefficients."
  D: "The new roots multiply to 2/3, but this one’s roots multiply to 6."
verify: "(() => { const a = 2, b = -7, c = 3; return c + \"x^2 - \" + -b + \"x + \" + a; })()"
---

Which polynomial has roots that are the reciprocals of the roots of $2x^2 - 7x + 3$?

## Hint

Substitute $\frac{1}{x}$ and multiply through by $x^2$.

## Hint 2

The coefficients come out in reverse order.

## Solution

**Step 1.** $2\left(\frac{1}{x}\right)^2 - 7 \times \frac{1}{x} + 3 = 0$. Multiply by $x^2$: $2 - 7x + 3x^2 = 0$.

**Step 2.** So the polynomial is $3x^2 - 7x + 2$.

**Check:** the old roots are 3 and $\frac{1}{2}$, and the new polynomial has roots $\frac{1}{3}$ and 2.

**Answer: (E) $3x^2 - 7x + 2$**
