---
order: 14
difficulty: medium
lesson: 02-identities
choices: ["$-\\frac{8}{9}$","$-\\frac{4}{9}$","$-\\frac{1}{3}$","$\\frac{1}{9}$","$\\frac{4}{9}$"]
answer: B
mistakes:
  A: "That is 2 sin x cos x. Divide by 2."
  C: "Square both sides first: (1/3)² = 1/9."
  D: "That is the square of 1/3. Subtract the 1 from sin² x + cos² x."
  E: "Check the sign: 1 + 2 sin x cos x = 1/9, so the product is negative."
verify: "((t) => { const hits = [[\"-8/9\", -8 / 9], [\"-4/9\", -4 / 9], [\"-1/3\", -1 / 3], [\"1/9\", 1 / 9], [\"4/9\", 4 / 9]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((x) => Math.sin(x) * Math.cos(x))(Math.asin(1 / (3 * Math.SQRT2)) - Math.PI / 4))"
---

If $\sin x + \cos x = \frac{1}{3}$, what is $\sin x\cos x$?

## Hint

Square both sides.

## Hint 2

$\sin^2 x + 2\sin x\cos x + \cos^2 x = \frac{1}{9}$, and $\sin^2 x + \cos^2 x = 1$.

## Solution

**Step 1.** Squaring: $1 + 2\sin x\cos x = \frac{1}{9}$.

**Step 2.** So $2\sin x\cos x = -\frac{8}{9}$, and $\sin x\cos x = -\frac{4}{9}$.

**Answer: (B) $-\frac{4}{9}$**
