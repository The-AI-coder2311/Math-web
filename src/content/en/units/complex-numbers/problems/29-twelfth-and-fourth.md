---
order: 29
difficulty: medium
lesson: 03-roots-of-unity
choices: ["1","2","3","4","12"]
answer: D
mistakes:
  A: "The root 1 works, but so do others."
  B: "Both $1$ and $-1$ work, but so do $i$ and $-i$."
  C: "That is 12 ÷ 4. Count the roots whose 4th power is 1."
  E: "Not every 12th root of unity has 4th power 1."
verify: "range(0, 11).filter((k) => (4 * k) % 12 === 0).length"
---

How many of the solutions of $z^{12} = 1$ are also solutions of $z^4 = 1$?

## Hint

The 12th roots of unity are at angles $30° \times k$.

## Hint 2

A 12th root satisfies $z^4 = 1$ when $4 \times 30° \times k$ is a multiple of $360°$.

## Solution

**Step 1.** The 12th roots have angles $30k°$ for $k = 0, 1, \dots, 11$.

**Step 2.** $z^4 = 1$ needs $120k$ to be a multiple of 360, so $k = 0, 3, 6, 9$.

**Step 3.** That is 4 roots: $1, i, -1, -i$. Every 4th root of unity is also a 12th root.

**Answer: (D) 4**
