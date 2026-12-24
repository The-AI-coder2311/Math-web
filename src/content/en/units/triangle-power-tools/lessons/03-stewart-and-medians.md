---
title: Stewart's Theorem and Medians
summary: Find the exact length of any segment from a corner of a triangle to the opposite side, with shortcuts for medians, isosceles triangles and angle bisectors.
minutes: 13
---

A triangle has sides 13, 14 and 15. A segment runs from the top corner to a point on the bottom side, and you know where that point is. How long is the segment? You could drop a height and use the Pythagorean Theorem twice. That works, but it's four lines of algebra every time. Stewart's Theorem does those four lines once, so you never have to do them again.

> **The big idea:** Point $D$ on side $BC$ splits it into $BD = m$ and $DC = n$. Let $a = BC$, $b = AC$, $c = AB$ and $d = AD$. Then **Stewart's Theorem** says $b^2m + c^2n = a(d^2 + mn)$. Each outer side pairs with the piece it does **not** touch.

## Why it works

Drop a height $h$ from $A$ to line $BC$, and let $x$ be the distance from $D$ to its foot. Suppose that the foot is on the $C$ side of $D$. Use the Pythagorean Theorem in three right triangles:

$$d^2 = h^2 + x^2$$

$$c^2 = h^2 + (m + x)^2$$

$$b^2 = h^2 + (n - x)^2$$

Expand the last two, and replace $h^2 + x^2$ with $d^2$:

$$c^2 = d^2 + m^2 + 2mx$$

$$b^2 = d^2 + n^2 - 2nx$$

Multiply the first by $n$ and the second by $m$. Then the $x$ terms are $+2mnx$ and $-2mnx$, so they cancel when you add:

$$\begin{aligned} &b^2m + c^2n \\ &\quad = d^2(m + n) + mn(m + n) \\ &\quad = a(d^2 + mn) \end{aligned}$$

That's the theorem. The height never appears in the final formula, which is why it saves so much work.

## Example 1: Using the full theorem

In triangle $ABC$, $AB = 5$, $AC = 8$ and $BC = 7$. Point $D$ is on $BC$ with $BD = 5$ and $DC = 2$. Find $AD$.

**Match the letters:** $c = 5$, $b = 8$, $a = 7$, $m = 5$ and $n = 2$.

**Left side:** $8^2 \times 5 + 5^2 \times 2 = 320 + 50 = 370$.

**Right side:** $7(d^2 + 5 \times 2) = 7d^2 + 70$.

So $7d^2 = 300$, and $d^2 = \frac{300}{7}$. An ugly answer is a reason to check your work, so test it: $d$ is about 6.5, which is between the outer sides 5 and 8. That's reasonable for a point on $BC$ that's closer to $C$.

![A triangle with sides 5, 8 and 7, and a segment from A to a point D that slides along the side of length 7.](/diagrams/triangle-power-tools/slide-along-the-base)

## Example 2: The median shortcut

A **median** goes to the midpoint, so $m = n = \frac{a}{2}$. Stewart's Theorem then becomes

$$4d^2 = 2b^2 + 2c^2 - a^2$$

A triangle has sides $AB = 5$, $AC = 7$ and $BC = 6$. How long is the median from $A$?

**Use the shortcut:** $4d^2 = 2 \times 49 + 2 \times 25 - 36 = 112$. So $d^2 = 28$ and $d = 2\sqrt{7}$.

The side that gets subtracted is the one the median lands on.

A right triangle has legs 9 and 12. How long is the median to the hypotenuse?

<details class="check"><summary>Show the answer</summary>

The hypotenuse is 15. The formula gives $4d^2 = 2 \times 144 + 2 \times 81 - 225 = 225$, so $d = \frac{15}{2}$. That's half the hypotenuse, which is true in every right triangle.

</details>

## Example 3: The isosceles shortcut

If $AB = AC$, Stewart's Theorem becomes

$$AD^2 = AB^2 - BD \cdot DC$$

In triangle $ABC$, $AB = AC = 10$. Point $D$ is on $BC$ with $BD = 3$ and $DC = 13$. Find $AD$.

**Substitute:** $AD^2 = 100 - 3 \times 13 = 61$, so $AD = \sqrt{61}$.

**Check with a height.** The foot of the height is the midpoint of $BC$, which is 8 from $B$. So the height squared is $100 - 64 = 36$. The point $D$ is $8 - 3 = 5$ away from the foot, so $AD^2 = 36 + 25 = 61$.

## Example 4: The angle bisector shortcut

If $AD$ bisects angle $A$, there's another short form:

$$AD^2 = AB \cdot AC - BD \cdot DC$$

In triangle $ABC$, $AB = 6$, $AC = 12$ and $BC = 9$. The bisector of angle $A$ meets $BC$ at $D$. Find $AD$.

**Split $BC$ first.** $BD : DC = 6 : 12 = 1 : 2$, so $BD = 3$ and $DC = 6$.

**Use the shortcut:** $AD^2 = 6 \times 12 - 3 \times 6 = 72 - 18 = 54$, so $AD = 3\sqrt{6}$.

<section data-box="deeper">

## Going deeper

The three medians have a surprising total. Write the median formula for each corner:

$$4m_a^2 = 2b^2 + 2c^2 - a^2$$

and the same with the letters rotated. Now add all three. Each side squared appears twice with a 2 and once with a $-1$, which makes 3. So

$$\begin{aligned} &m_a^2 + m_b^2 + m_c^2 \\ &\quad = \tfrac{3}{4}(a^2 + b^2 + c^2) \end{aligned}$$

This also tells you about the **centroid** $G$, the point where the medians meet. It's $\frac{2}{3}$ of the way along each median from the corner, as you can check with [mass points](/pathway/triangle-power-tools/01-mass-points/) by putting a mass of 1 at every corner. So $GA^2 + GB^2 + GC^2$ is $\frac{4}{9}$ of the medians' total, which is $\frac{4}{9} \times \frac{3}{4} = \frac{1}{3}$ of the sides' total.

Try it: a triangle has sides 5, 6 and 7. What is $GA^2 + GB^2 + GC^2$?

<details class="check"><summary>Show the answer</summary>

The squares of the sides add to $25 + 36 + 49 = 110$. A third of that is $\frac{110}{3}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

In triangle $ABC$, $AB = 8$, $AC = 6$, and the median from $A$ to $BC$ has length 5. What is the area of triangle $ABC$?

<details class="check"><summary>Show a hint</summary>

Use the median formula to find $BC$. Then look closely at the three side lengths.

</details>

<details class="check"><summary>Show the solution</summary>

The median formula gives $4 \times 25 = 2 \times 36 + 2 \times 64 - a^2$. So $100 = 200 - a^2$, which gives $a^2 = 100$ and $BC = 10$.

The sides are 6, 8 and 10, so the triangle has a right angle at $A$. Its area is $\frac{6 \times 8}{2} = 24$.

**Answer:** 24

</details>

</section>

<section data-box="traps">

## Common traps

**Pairing the wrong pieces.** In $b^2m + c^2n$, the side $b = AC$ goes with $m = BD$, the piece on the far side. Test your setup on an easy triangle if you aren't sure.

**Forgetting $mn$.** The right side is $a(d^2 + mn)$, not $ad^2$.

**Using a shortcut that doesn't fit.** The short forms need a midpoint, equal sides, or an angle bisector. For any other point $D$, use the full theorem.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** all the side lengths are known, and the problem asks for a segment from a corner, or it gives that segment and hides a side.

**Try the short forms first.** Midpoint, isosceles and bisector cover most contest problems.

**A memory trick:** write the formula as $man + dad = bmb + cnc$, and say "a man and his dad put a bomb in the sink."

**Check the size.** The segment must be shorter than the longer of the two outer sides.

**Time:** one to two minutes. If the numbers get large, check whether dropping a height gives a familiar right triangle.

</section>

<section data-box="connections">

## Connections

The proof is two uses of [the Pythagorean Theorem](/pathway/triangles/02-pythagoras-why/). To split a side with an angle bisector, use [the Angle Bisector Theorem](/pathway/triangles/05-angle-bisector/). In Level 4, [the Law of Cosines](/pathway/trigonometry/03-law-of-sines-cosines/) gives a second proof, and it handles angles too.

</section>

<section data-box="summary">

## Remember this

- Stewart: $b^2m + c^2n = a(d^2 + mn)$, where $m$ touches $B$ and $n$ touches $C$.
- Median: $4d^2 = 2b^2 + 2c^2 - a^2$.
- Isosceles: $AD^2 = AB^2 - BD \cdot DC$.
- Angle bisector: $AD^2 = AB \cdot AC - BD \cdot DC$.
- The medians meet $\frac{2}{3}$ of the way from each corner.

</section>
