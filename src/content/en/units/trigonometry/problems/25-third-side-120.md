---
order: 25
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$2\\sqrt{19}$","$2\\sqrt{34}$","$12$","$14$","$16$"]
answer: D
mistakes:
  A: "That uses cos 120° = +1/2. It is −1/2, so the term adds."
  B: "That ignores the angle. The −2ab cos C term adds 60 here."
  C: "Check the arithmetic: 36 + 100 + 60 = 196."
  E: "That is 6 + 10. The third side must be shorter than the other two together."
verify: "((t) => { const hits = [[\"2\\\\sqrt{19}\", 2 * Math.sqrt(19)], [\"2\\\\sqrt{34}\", 2 * Math.sqrt(34)], [\"12\", 12], [\"14\", 14], [\"16\", 16]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(10 * Math.cos(120 * Math.PI / 180) - 6, 10 * Math.sin(120 * Math.PI / 180)))"
---

A triangle has sides 6 and 10 with a $120°$ angle between them. How long is the third side?

## Hint

Use $c^2 = a^2 + b^2 - 2ab\cos C$ with $\cos 120° = -\frac{1}{2}$.

## Hint 2

$-2 \times 6 \times 10 \times \left(-\frac{1}{2}\right) = +60$.

## Solution

**Step 1.** $c^2 = 36 + 100 + 60 = 196$.

**Step 2.** So $c = 14$.

**Answer: (D) $14$**
