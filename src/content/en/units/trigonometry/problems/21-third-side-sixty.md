---
order: 21
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["$\\sqrt{21}$","$\\sqrt{41}$","$7$","$\\sqrt{61}$","$9$"]
answer: A
mistakes:
  B: "That ignores the angle, as if it were 90°. Subtract 2ab cos C."
  C: "That is the answer for sides 5 and 8. Here the sides are 4 and 5."
  D: "That adds 2ab cos C. For an acute angle, subtract it."
  E: "That is 4 + 5. The third side must be shorter than that."
verify: "((t) => { const hits = [[\"\\\\sqrt{21}\", Math.sqrt(21)], [\"\\\\sqrt{41}\", Math.sqrt(41)], [\"7\", 7], [\"\\\\sqrt{61}\", Math.sqrt(61)], [\"9\", 9]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(5 * Math.cos(60 * Math.PI / 180) - 4, 5 * Math.sin(60 * Math.PI / 180)))"
---

A triangle has sides 4 and 5 with a $60°$ angle between them. How long is the third side?

## Hint

Use $c^2 = a^2 + b^2 - 2ab\cos C$.

## Hint 2

$\cos 60° = \frac{1}{2}$.

## Solution

**Step 1.** $c^2 = 16 + 25 - 2 \times 4 \times 5 \times \frac{1}{2} = 41 - 20 = 21$.

**Step 2.** So $c = \sqrt{21}$.

**Answer: (A) $\sqrt{21}$**
