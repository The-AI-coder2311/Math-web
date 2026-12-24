---
title: Ceva and Menelaus
summary: Two theorems about the three sides of a triangle. One tells you when three segments meet at a point, and the other tells you when three points are on a line.
minutes: 13
---

Draw a segment from each corner of a triangle to a random point on the opposite side. Almost always, the three segments form a small triangle in the middle. But sometimes all three pass through one point. Is there a way to tell without drawing anything? In 1678, Giovanni Ceva published a test that needs only one multiplication.

> **The big idea:** Walk around the triangle and multiply the ratios you meet: $\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA}$. For points inside the sides, the product is 1 exactly when the segments $AD$, $BE$ and $CF$ meet at one point. This is **Ceva's Theorem**.

![Triangle ABC with F on side AB, D on side BC, and E on side AC. Segments AD, BE and CF all pass through one point P inside the triangle.](/images/power-tools-ceva.svg)

## Why it works

Suppose the segments meet at $P$. Compare triangles $PAB$ and $PCA$. They share the side $AP$, and their heights to line $AD$ are in the ratio $BD : DC$. So

$$\frac{BD}{DC} = \frac{\text{area } PAB}{\text{area } PCA}$$

The same argument works for the other two sides:

$$\frac{CE}{EA} = \frac{\text{area } PBC}{\text{area } PAB}$$

$$\frac{AF}{FB} = \frac{\text{area } PCA}{\text{area } PBC}$$

Multiply all three. Each area appears once on top and once on the bottom, so everything cancels, and the product is 1.

**Remember the walk, not the letters.** Start at $A$ and go around: $A$ to $F$ to $B$ to $D$ to $C$ to $E$ and back to $A$. The pieces go top, bottom, top, bottom, top, bottom.

## Example 1: Finding the last ratio

Three segments meet at one point, with $\frac{AF}{FB} = \frac{3}{4}$ and $\frac{BD}{DC} = \frac{2}{3}$. Find $\frac{CE}{EA}$.

**Multiply what you know:** $\frac{3}{4} \times \frac{2}{3} = \frac{1}{2}$.

**The product has to be 1,** so the last ratio is 2. That means $CE$ is twice as long as $EA$.

If $\frac{AF}{FB} = \frac{5}{2}$ and $D$ is the midpoint of $BC$, what is $\frac{CE}{EA}$?

<details class="check"><summary>Show the answer</summary>

The middle ratio is 1, so $\frac{5}{2} \cdot 1 \cdot \frac{CE}{EA} = 1$, and the ratio is $\frac{2}{5}$.

</details>

![A triangle with segments AD, BE and CF passing through one point, where F and D can move.](/diagrams/triangle-power-tools/ceva-in-motion)

## Example 2: Do they meet?

The points on the sides give $AF = 2$, $FB = 5$, $BD = 5$, $DC = 3$, $CE = 6$ and $EA = 4$. Do the three segments meet at one point?

**Multiply the ratios:** $\frac{2}{5} \times \frac{5}{3} \times \frac{6}{4} = \frac{60}{60} = 1$. So they do.

Ceva's Theorem also gives a quick proof that the three medians of any triangle meet at one point. All three ratios are 1, so the product is 1. The three angle bisectors work too, because with sides $a$, $b$ and $c$, the ratios are $\frac{b}{a}$, $\frac{c}{b}$ and $\frac{a}{c}$, and everything cancels.

## Example 3: One line across a triangle

Now change the picture. A single straight line crosses all three sides of a triangle, with one side extended. **Menelaus's Theorem** says that the product of the same three ratios, taken as lengths, is 1:

$$\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1$$

In triangle $ABC$, $BC = 4$, and $D$ is on the extension of $BC$ past $C$ with $CD = 2$. A line through $D$ crosses $AB$ at its midpoint $F$, and crosses $AC$ at $E$. Find $\frac{CE}{EA}$.

**Measure from the outside point.** $D$ is past $C$, so $BD = 4 + 2 = 6$ and $DC = 2$. The ratio is 3.

**Use the theorem:** $1 \cdot 3 \cdot \frac{CE}{EA} = 1$, so $\frac{CE}{EA} = \frac{1}{3}$.

Both theorems have the same formula, so how do you tell them apart? Look at the points. Three points inside the sides means Ceva. Two inside and one on an extension means Menelaus.

## Example 4: Mixing in another theorem

In triangle $ABC$, $AB = 6$, $AC = 9$ and $BC = 10$. Segment $AD$ bisects angle $A$, and $CF$ is a median. They cross at $P$, and line $BP$ meets $AC$ at $E$. Find $CE$.

**Get each ratio.** The median gives $\frac{AF}{FB} = 1$. The Angle Bisector Theorem gives $\frac{BD}{DC} = \frac{6}{9} = \frac{2}{3}$.

**Ceva:** $1 \cdot \frac{2}{3} \cdot \frac{CE}{EA} = 1$, so $\frac{CE}{EA} = \frac{3}{2}$.

**Split $AC$:** $3 + 2 = 5$ parts make 9, so each part is $\frac{9}{5}$, and $CE = 3 \times \frac{9}{5} = \frac{27}{5}$.

The side $BC = 10$ was never used. Contest problems sometimes include extra information, so don't panic when a number is left over.

<section data-box="deeper">

## Going deeper

Ceva works in both directions, and the second direction needs its own reason. If the product is 1, why must the segments meet?

Suppose $AD$ and $BE$ cross at $P$, and the product with $F$ is 1. Draw line $CP$, and let it meet $AB$ at a point $G$. Those three segments do meet at a point, so by the first direction, $\frac{AG}{GB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1$. Comparing the two products gives $\frac{AG}{GB} = \frac{AF}{FB}$. Only one point between $A$ and $B$ splits the side in a given ratio, so $G$ and $F$ are the same point, and $CF$ goes through $P$.

This pattern is worth learning for proofs: build the point you want, then show that it's the point you already have.

Try it: a triangle's incircle touches the sides at $D$, $E$ and $F$. Do $AD$, $BE$ and $CF$ meet at one point?

<details class="check"><summary>Show the answer</summary>

Yes. Two tangents from the same corner are equal, so $AF = EA$, $FB = BD$ and $DC = CE$. In the product, everything cancels, and the result is 1.

</details>

</section>

<section data-box="challenge">

## Challenge problem

In triangle $ABC$, segments $AD$, $BE$ and $CF$ meet at $P$, with $AF : FB = 1 : 2$ and $BD : DC = 3 : 1$. The area of triangle $PBC$ is 30. What is the area of triangle $ABC$?

<details class="check"><summary>Show a hint</summary>

Each ratio on a side is also a ratio of two of the areas $PAB$, $PBC$ and $PCA$.

</details>

<details class="check"><summary>Show the solution</summary>

From the proof, $\frac{AF}{FB}$ is the area of $PCA$ divided by the area of $PBC$. So $PCA$ has area $\frac{1}{2} \times 30 = 15$.

Also, $\frac{BD}{DC}$ is the area of $PAB$ divided by the area of $PCA$. So $PAB$ has area $3 \times 15 = 45$.

The total is $30 + 15 + 45 = 90$.

**Answer:** 90

</details>

</section>

<section data-box="traps">

## Common traps

**Breaking the walk.** If you flip one ratio, the product is wrong. Trace the triangle with your finger: each piece starts where the last one ended.

**Measuring to the wrong place.** In Menelaus, $BD$ runs all the way from $B$ to the outside point, even though it passes $C$.

**Using Ceva without a meeting point.** The product is 1 only if the problem says that the segments meet, or if you prove it.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** three segments through one point (Ceva), or one straight line cutting two sides and an extension (Menelaus).

**Ceva or mass points?** If the question is about a ratio on a **side**, use Ceva. If it's about a ratio on a **segment inside** the triangle, use [mass points](/pathway/triangle-power-tools/01-mass-points/).

**Write the walk first.** Put $AF$, $FB$, $BD$, $DC$, $CE$, $EA$ on your paper before any numbers.

**Time:** about one minute for a direct question.

</section>

<section data-box="connections">

## Connections

The proof uses area ratios with a shared base, as in [the Angle Bisector Theorem](/pathway/triangles/05-angle-bisector/). The incircle example uses equal tangents from [chords and tangents](/pathway/similar-shapes-circles/03-chords-and-tangents/). Next, [Stewart's Theorem](/pathway/triangle-power-tools/03-stewart-and-medians/) finds the length of a segment from a corner, not only its ratios.

</section>

<section data-box="summary">

## Remember this

- Walk around: $\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1$.
- Ceva: three points inside the sides, and the segments meet at one point.
- Menelaus: one line, with one of the points on an extended side.
- Each ratio on a side equals a ratio of two of the areas around $P$.
- If the product is 1, the three segments must meet.

</section>
