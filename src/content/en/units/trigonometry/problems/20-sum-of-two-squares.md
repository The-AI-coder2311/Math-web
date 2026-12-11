---
order: 20
difficulty: easy
lesson: 02-identities
choices: ["$0$","$1$","$4$","$2\\sin 2x$","$2$"]
answer: E
mistakes:
  A: "The two cross terms cancel, but the squares don’t."
  B: "Each square contains $\\sin^2 x + \\cos^2 x = 1$, and there are two squares."
  C: "Check the expansion. The middle terms cancel, leaving two copies of sin² x + cos² x."
  D: "The middle terms have opposite signs, so they cancel."
verify: "Math.round(((x) => (Math.sin(x) + Math.cos(x)) ** 2 + (Math.sin(x) - Math.cos(x)) ** 2)(0.7))"
---

For every angle $x$, the expression $(\sin x + \cos x)^2 + (\sin x - \cos x)^2$ equals which of these?

## Hint

Expand both squares.

## Hint 2

The middle terms are $+2\sin x\cos x$ and $-2\sin x\cos x$.

## Solution

**Step 1.** Expanding: $(\sin^2 x + 2\sin x\cos x + \cos^2 x) + (\sin^2 x - 2\sin x\cos x + \cos^2 x)$.

**Step 2.** The middle terms cancel, leaving $2(\sin^2 x + \cos^2 x) = 2$.

**Answer: (E) $2$**
