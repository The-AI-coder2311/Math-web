---
order: 21
difficulty: easy
lesson: 03-roots-of-unity
choices: ["-7","-1","0","1","7"]
answer: C
mistakes:
  A: "The roots are spread evenly around the circle, so they balance."
  B: "That is the sum without the root 1. All seven roots add to 0."
  D: "That is only the root 1. The other six cancel it out."
  E: "That counts the roots. Their sum is 0."
verify: "Math.round(sum(roots([1, 0, 0, 0, 0, 0, 0, -1]).map((z) => z[0])))"
---

What is the sum of all 7 solutions of $z^7 = 1$?

## Hint

The solutions are equally spaced around the unit circle.

## Hint 2

Or use Vieta on $z^7 - 1$: there is no $z^6$ term.

## Solution

**Step 1.** The seventh roots of unity are evenly spaced on the unit circle, so they balance.

**Step 2.** By Vieta, the sum is minus the $z^6$ coefficient of $z^7 - 1$, which is 0.

**Answer: (C) 0**
