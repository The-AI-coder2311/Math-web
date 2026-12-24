---
title: "The Laws of Sines and Cosines"
summary: Find missing sides and angles in any triangle, not only right triangles, and connect a triangle's sides to the circle around it.
minutes: 15
---

Two hikers leave camp along straight trails that are $60°$ apart. One walks 5 miles and the other walks 8 miles. How far apart are they? The Pythagorean Theorem would work if the trails met at $90°$. For any other angle, you need its upgrade: the Law of Cosines.

> **The big idea:** In any triangle with sides $a$, $b$, $c$ opposite angles $A$, $B$, $C$, the **Law of Cosines** says $c^2 = a^2 + b^2 - 2ab\cos C$, and the **Law of Sines** says $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$, where $R$ is the radius of the circle through all three corners. Use cosines when you know an angle between two known sides, or all three sides. Use sines when you know an angle and the side across from it.

## Why the Law of Cosines works

Put corner $C$ at the origin and side $a$ along the $x$-axis, so $B$ is at $(a, 0)$. Side $b$ makes angle $C$ with the axis, so corner $A$ is at $(b\cos C, b\sin C)$. The distance from $A$ to $B$ is side $c$:

$$c^2 = (b\cos C - a)^2 + (b\sin C)^2 = b^2\cos^2 C - 2ab\cos C + a^2 + b^2\sin^2 C$$

Since $\cos^2 C + \sin^2 C = 1$, this is $a^2 + b^2 - 2ab\cos C$.

When $C = 90°$, $\cos C = 0$ and you get the Pythagorean Theorem. When $C$ is obtuse, $\cos C$ is negative, so $c^2$ is bigger than $a^2 + b^2$, which matches the picture: a wider angle pushes the far corners apart.

## Example 1: The hikers

Sides 5 and 8 meet at a $60°$ angle. Find the third side.

$$c^2 = 25 + 64 - 2 \times 5 \times 8 \times \frac{1}{2} = 89 - 40 = 49$$

So $c = 7$. The hikers are 7 miles apart. The 5-7-8 triangle with a $60°$ angle is a favorite on contests.

Find the third side when sides 3 and 5 meet at $120°$.

<details class="check"><summary>Show the answer</summary>

$\cos 120° = -\frac{1}{2}$, so $c^2 = 9 + 25 + 15 = 49$ and $c = 7$.

</details>

![A triangle with sides 5 and 8, where the angle between them opens and closes.](/diagrams/trigonometry/law-of-cosines)

## Example 2: Finding an angle from three sides

A triangle has sides 7, 8 and 13. Find its largest angle.

**The largest angle is across from the longest side,** 13. Solve the Law of Cosines for $\cos C$:

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab} = \frac{49 + 64 - 169}{112} = \frac{-56}{112} = -\frac{1}{2}$$

So $C = 120°$.

**A quick test for the type of triangle:** compare $c^2$ with $a^2 + b^2$. Here $169 > 113$, so the angle is obtuse. If they were equal, the angle would be right, and if $c^2$ were smaller, acute.

## Example 3: The Law of Sines and the circle around a triangle

A triangle has a $30°$ angle across from a side of length 10. What is the radius of the circle through its three corners?

**Use $\frac{a}{\sin A} = 2R$:**

$$2R = \frac{10}{\sin 30°} = \frac{10}{1/2} = 20$$

So $R = 10$.

**Why $2R$?** Draw the diameter from one corner. The inscribed angle theorem says the angle across from side $a$ equals the angle in a right triangle whose hypotenuse is the diameter $2R$. In that right triangle, $a = 2R\sin A$.

## Example 4: Area from two sides and an angle

Sides 6 and 8 meet at a $150°$ angle. Find the area.

**Use $\frac{1}{2}ab\sin C$:** $\sin 150° = \frac{1}{2}$, so the area is $\frac{1}{2} \times 6 \times 8 \times \frac{1}{2} = 12$.

## Example 5: Sines give ratios

In a triangle, $A = 45°$ and $B = 60°$, and the side across from $A$ is $\sqrt{2}$. Find the side across from $B$.

**Set up the ratio:** $\frac{a}{\sin A} = \frac{b}{\sin B}$, so

$$b = \frac{a\sin B}{\sin A} = \frac{\sqrt{2} \times \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = \sqrt{3}$$

**The idea:** sides are proportional to the sines of the angles across from them. Bigger angle, bigger side. That's also a fast way to check an answer: the longest side must sit across from the largest angle.

<section data-box="deeper">

## Going deeper

Combining the laws with the area formula gives a powerful set of tools for one triangle.

**A harder one:** A triangle has sides 13, 14 and 15. Find the cosine of the angle across from 14, the area, and the radius $R$ of the circle through its corners.

**Cosine:** $\cos B = \frac{13^2 + 15^2 - 14^2}{2 \times 13 \times 15} = \frac{169 + 225 - 196}{390} = \frac{198}{390} = \frac{33}{65}$.

**Sine:** $\sin^2 B = 1 - \frac{1089}{4225} = \frac{3136}{4225}$, so $\sin B = \frac{56}{65}$.

**Area:** $\frac{1}{2} \times 13 \times 15 \times \frac{56}{65} = 84$, which matches Heron's formula.

**Radius:** $2R = \frac{14}{56/65} = \frac{65}{4}$, so $R = \frac{65}{8}$.

Try it: a triangle has sides 5, 5 and 6. Find the cosine of the angle between the two sides of length 5.

<details class="check"><summary>Show the answer</summary>

$\cos C = \frac{25 + 25 - 36}{50} = \frac{14}{50} = \frac{7}{25}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

A triangle has sides 5, 6 and 7. Find its area using the Law of Cosines and the formula $\frac{1}{2}ab\sin C$.

<details class="check"><summary>Show a hint</summary>

Find the cosine of the angle across from 7, then its sine.

</details>

<details class="check"><summary>Show the solution</summary>

For the angle $C$ across from 7: $\cos C = \frac{25 + 36 - 49}{60} = \frac{12}{60} = \frac{1}{5}$. Then $\sin C = \sqrt{1 - \frac{1}{25}} = \frac{2\sqrt{6}}{5}$.

The area is $\frac{1}{2} \times 5 \times 6 \times \frac{2\sqrt{6}}{5} = 6\sqrt{6}$, about 14.7. Heron's formula agrees: $\sqrt{9 \times 4 \times 3 \times 2} = \sqrt{216} = 6\sqrt{6}$.

**Answer:** $6\sqrt{6}$

</details>

</section>

<section data-box="traps">

## Common traps

**The wrong angle in the Law of Cosines.** The angle must be the one **between** the two sides you're using, across from the side you're finding.

**Sign of the cosine.** For an obtuse angle, $\cos C$ is negative, so $-2ab\cos C$ adds. Keep the signs straight.

**The ambiguous case.** Knowing two sides and an angle that is not between them can allow two different triangles. If a problem gives that setup, check whether both work.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** a triangle that isn't a right triangle, with an angle like $60°$ or $120°$, or a question about the circle through three points.

**Choose the law:** two sides and the angle between them, or three sides, call for cosines. An angle with its opposite side calls for sines.

**Time:** about two minutes. Memorize the triangles 3-5-7 ($120°$), 5-7-8 ($60°$) and 7-8-13 ($120°$); they come up often.

**Look for hidden triangles.** Many problems never mention a triangle. Two points on a circle and its center, two trails from a camp, or a diagonal of a parallelogram all form triangles where you know two sides and the angle between them. Drawing that triangle is usually the whole difficulty.

</section>

<section data-box="connections">

## Connections

This generalizes [the Pythagorean Theorem](/pathway/triangles/02-pythagoras-why/), uses [inscribed angles](/pathway/similar-shapes-circles/02-inscribed-angles/) for the circle radius, and checks against [Heron's formula](/pathway/similar-shapes-circles/05-heron-and-inradius/).

</section>

<section data-box="summary">

## Remember this

- $c^2 = a^2 + b^2 - 2ab\cos C$.
- $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$: negative means obtuse.
- $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- Area $= \frac{1}{2}ab\sin C$.
- Useful triangles: 3-5-7 and 7-8-13 have a $120°$ angle, 5-7-8 has a $60°$ angle.

</section>
