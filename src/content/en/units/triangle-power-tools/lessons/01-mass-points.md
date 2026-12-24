---
title: Mass Points
summary: Put weights on the corners of a triangle so that every side balances, and the ratios inside the triangle appear with almost no algebra.
minutes: 14
---

Two segments cross inside a triangle, and a contest asks for the ratio in which one cuts the other. You could use coordinates, similar triangles, or a page of area ratios. Or you could treat the triangle like a seesaw, write five small numbers on the picture, and read off the answer. That method is called mass points, and it takes about 30 seconds.

> **The big idea:** Put a mass at each corner so that each side balances at its marked point. The mass at a balance point is the sum of the masses at the two ends. Along any balanced segment, the lengths are in the **opposite** ratio to the masses.

## Why balancing works

A 40-pound child and an 80-pound adult can balance on a seesaw if the adult sits closer. The rule is that weight times distance matches on both sides. The adult has twice the weight, so the adult sits at half the distance.

Now put a mass $m$ at $B$ and a mass $n$ at $C$. They balance at a point $D$ on $BC$ when

$$m \times BD = n \times DC$$

From then on, the pair acts like one mass of $m + n$ sitting at $D$. If you add a mass at $A$, the whole triangle balances somewhere on $AD$. But you could have combined the masses in a different order, starting with $A$ and $C$, so the balance point is also on the segment from $B$. There's only one balance point, so it must be where the two segments cross. That's why the masses find the crossing point for you.

## Example 1: One segment

Point $D$ is on $BC$ with $BD : DC = 3 : 5$. What masses at $B$ and $C$ balance at $D$?

**Swap the numbers.** Put 5 at $B$ and 3 at $C$. Check: $5 \times 3 = 15$ and $3 \times 5 = 15$.

The mass at $D$ is $5 + 3 = 8$. You could also use 10 and 6, or any other multiple. Only the ratio matters, and this freedom will help when one corner is on two sides.

If $BD = 4$ and $DC = 10$, what are the smallest whole-number masses at $B$ and $C$?

<details class="check"><summary>Show the answer</summary>

$BD : DC = 2 : 5$, so put 5 at $B$ and 2 at $C$. Check: $5 \times 4 = 20$ and $2 \times 10 = 20$.

</details>

![A segment from B to C with a mass at each end, balanced at the point D.](/diagrams/triangle-power-tools/seesaw)

## Example 2: Two segments crossing

In triangle $ABC$, $D$ is on $BC$ with $BD : DC = 2 : 3$, and $E$ is on $AC$ with $AE : EC = 1 : 2$. Segments $AD$ and $BE$ cross at $P$. Find $AP : PD$ and $BP : PE$.

![Triangle ABC with a mass at each corner: 4 at A, 3 at B, and 2 at C. Point D on side BC has mass 5, and point E on side AC has mass 6. Segments AD and BE cross at P.](/images/power-tools-mass-points.svg)

**Balance $BC$ at $D$.** Put 3 at $B$ and 2 at $C$. The mass at $D$ is 5.

**Balance $AC$ at $E$.** $C$ already has mass 2. We need $m \times 1 = 2 \times 2$, so put 4 at $A$. The mass at $E$ is $4 + 2 = 6$.

**Read the ratios, opposite to the masses.** On $AD$, the masses are 4 at $A$ and 5 at $D$, so $AP : PD = 5 : 4$. On $BE$, the masses are 3 at $B$ and 6 at $E$, so $BP : PE = 6 : 3 = 2 : 1$.

**Check the total at $P$.** Along $AD$ it's $4 + 5 = 9$, and along $BE$ it's $3 + 6 = 9$. They always match. If they don't, there's a mistake somewhere.

## Example 3: From a ratio to a length

In the same triangle, $AD = 18$. How long is $PD$?

**Turn the ratio into parts.** $AP : PD = 5 : 4$ makes $5 + 4 = 9$ parts, and $18 \div 9 = 2$. So $PD = 4 \times 2 = 8$.

## Example 4: From a ratio to an area

In the same triangle, the area of $ABC$ is 90. What is the area of triangle $BPD$?

**Step down one triangle at a time.** Triangle $ABD$ has the same height as $ABC$, and its base is $\frac{2}{5}$ of $BC$. So its area is $\frac{2}{5} \times 90 = 36$.

**Now look at $BPD$ inside $ABD$.** Both have the corner $B$, and their bases, $PD$ and $AD$, are on the same line. $PD$ is $\frac{4}{9}$ of $AD$, so the area is $\frac{4}{9} \times 36 = 16$.

Masses give the ratios, and shared heights turn the ratios into areas. Contest problems often need both steps.

<section data-box="deeper">

## Going deeper

What if the two sides don't agree on the mass of the corner they share? Rescale.

**A harder one:** $BD : DC = 3 : 4$ and $AE : EC = 5 : 2$. Find $AP : PD$, where $AD$ and $BE$ cross at $P$.

Balancing $BC$ gives 4 at $B$ and 3 at $C$. Balancing $AC$ gives 2 at $A$ and 5 at $C$. The corner $C$ can't be both 3 and 5, so make it 15. Multiply the first pair by 5 to get 20 at $B$ and 15 at $C$. Multiply the second pair by 3 to get 6 at $A$ and 15 at $C$.

Now the mass at $D$ is $20 + 15 = 35$, and $AP : PD = 35 : 6$.

Try it: in this triangle, what is $BP : PE$?

<details class="check"><summary>Show the answer</summary>

The mass at $E$ is $6 + 15 = 21$, and the mass at $B$ is 20. So $BP : PE = 21 : 20$. Check the totals: $6 + 35 = 41$ and $20 + 21 = 41$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

In triangle $ABC$, $D$ is on $BC$ with $BD : DC = 1 : 3$, and $M$ is the midpoint of $AD$. Line $BM$ meets $AC$ at $E$. What is $\frac{AE}{EC}$, in lowest terms?

<details class="check"><summary>Show a hint</summary>

Here you know the ratio on $AD$. So the mass at $A$ must equal the mass at $D$.

</details>

<details class="check"><summary>Show the solution</summary>

Put 3 at $B$ and 1 at $C$, so the mass at $D$ is 4. Since $M$ is the midpoint of $AD$, the mass at $A$ is also 4.

The balance point of the whole triangle is $M$, and $E$ is where line $BM$ meets $AC$. So $A$ and $C$ balance at $E$. With 4 at $A$ and 1 at $C$, $AE : EC = 1 : 4$.

**Answer:** $\frac{1}{4}$

</details>

</section>

<section data-box="traps">

## Common traps

**Not swapping.** The larger mass goes at the end of the **shorter** piece. If $BD : DC = 2 : 3$, the mass at $B$ is 3.

**Giving one corner two masses.** Each corner gets a single mass. If two sides disagree, rescale.

**Forgetting to add.** The mass at $D$ is the sum of the masses at $B$ and $C$, not either one of them.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** segments from corners to opposite sides, some ratios given, and a question about another ratio or an area.

**Start at the shared corner.** Choose its mass so that both sides come out as whole numbers.

**Check the total at the crossing point** along both segments. It takes three seconds and catches almost every slip.

**Know when to stop.** Mass points find ratios along segments. They don't handle angles or circles.

**Time:** about one minute, or two if you need an area.

</section>

<section data-box="connections">

## Connections

Example 4 used the shared-height idea from [the angle bisector lesson](/pathway/triangles/05-angle-bisector/), which can also supply one of the ratios. You could check any answer with [coordinates](/pathway/coordinate-geometry/04-geometry-with-coordinates/). Next, [Ceva and Menelaus](/pathway/triangle-power-tools/02-ceva-and-menelaus/) handle problems where all three sides are involved.

</section>

<section data-box="summary">

## Remember this

- Balance means mass times distance matches on both sides.
- Lengths are in the opposite ratio to the masses.
- The mass at a balance point is the sum of the masses at the ends.
- If a shared corner disagrees, rescale one pair.
- Check that the total at the crossing point matches along both segments.

</section>
