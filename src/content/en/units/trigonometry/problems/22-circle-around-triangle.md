---
order: 22
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["$6$","$6\\sqrt{2}$","$12$","$12\\sqrt{2}$","$24$"]
answer: B
mistakes:
  A: "That is half of 12. Use 12 ÷ sin 45° = 2R."
  C: "That treats sin 45° as 1/2. It is √2/2."
  D: "That is $2R$. The radius is half of it."
  E: "Check sin 45°. It is about 0.707, not 1/4."
verify: "((t) => { const hits = [[\"6\", 6], [\"6\\\\sqrt{2}\", 6 * Math.SQRT2], [\"12\", 12], [\"12\\\\sqrt{2}\", 12 * Math.SQRT2], [\"24\", 24]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(12 / Math.sin(45 * Math.PI / 180) / 2)"
---

In a triangle, the side across from a $45°$ angle has length 12. What is the radius of the circle that passes through all three corners?

## Hint

Use the Law of Sines: $\frac{a}{\sin A} = 2R$.

## Hint 2

$\frac{12}{\sin 45°} = \frac{12}{\sqrt{2}/2} = 12\sqrt{2}$.

## Solution

**Step 1.** $2R = \frac{12}{\sin 45°} = 12\sqrt{2}$.

**Step 2.** So $R = 6\sqrt{2}$.

**Answer: (B) $6\sqrt{2}$**
