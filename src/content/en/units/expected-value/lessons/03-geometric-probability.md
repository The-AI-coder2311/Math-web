---
title: "Geometric Probability"
summary: When a random choice can land anywhere on a segment or in a region, find the chance by comparing lengths or areas, and turn two random numbers into one random point.
minutes: 14
---

Maya and Leo agree to meet at the library between 3:00 and 4:00. Each arrives at a random time in that hour, waits 30 minutes, and then leaves. What's the chance they meet? There are infinitely many possible arrival times, so you can't count outcomes. But you can **draw** them, and then the answer is a ratio of areas.

> **The big idea:** When every point of a segment or region is equally likely, the probability of an event is the length (or area) where it happens divided by the total length (or area). Two random numbers become one random point in a square, so questions about two numbers become questions about shapes.

## Why lengths and areas?

Pick a random point on a segment of length 10. The chance it lands in a particular piece of length 3 should be $\frac{3}{10}$, since that piece takes up three tenths of the segment. Counting outcomes is replaced by measuring them. With two random numbers $x$ and $y$, each from 0 to 1, the pair $(x, y)$ is a random point in the unit square, whose area is 1. So the chance of any condition on $x$ and $y$ equals the area of the part of the square where that condition holds.

## Example 1: A point on a segment

A point is chosen at random on a segment from 0 to 10. What's the chance it's within 2 units of an endpoint?

**Measure the good part.** Points from 0 to 2 and from 8 to 10 work. That's a length of $2 + 2 = 4$.

**Divide:** $\frac{4}{10} = \frac{2}{5}$.

## Example 2: Two numbers that add to less than 1

Two numbers $x$ and $y$ are each chosen at random from 0 to 1. What's the chance that $x + y < 1$?

**Draw it.** The condition $x + y < 1$ holds below the line from $(0, 1)$ to $(1, 0)$. That cuts the square along its diagonal, leaving a right triangle with legs 1 and 1.

**Area:** $\frac{1}{2} \times 1 \times 1 = \frac{1}{2}$, out of a total of 1. So the chance is $\frac{1}{2}$.

What's the chance that $x + y < \frac{1}{2}$?

<details class="check"><summary>Show the answer</summary>

Now the triangle has legs $\frac{1}{2}$, so its area is $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$. The chance is $\frac{1}{8}$.

</details>

## Example 3: The meeting problem

Back to the library. Measure time in hours after 3:00, so each arrival time is a number from 0 to 1. They meet when their arrivals are within half an hour: $|x - y| < \frac{1}{2}$.

**Draw the bad part.** They miss each other when $y > x + \frac{1}{2}$ or $y < x - \frac{1}{2}$. Each of those is a corner triangle with legs $\frac{1}{2}$, so each has area $\frac{1}{8}$.

**Subtract:** the good area is $1 - \frac{1}{8} - \frac{1}{8} = \frac{3}{4}$.

**The pattern:** if each waits $w$ hours, the missed area is two triangles with legs $1 - w$, so the chance of meeting is $1 - (1 - w)^2$.

![A square for the two arrival times, with a band along its diagonal where the two people meet.](/diagrams/expected-value/meeting-square)

## Example 4: Darts at a square

A dart lands at a random point inside a square of side 2. A circle of radius 1 is drawn inside it, touching all four sides. What's the chance the dart lands inside the circle?

**Area of the circle:** $\pi \times 1^2 = \pi$. **Area of the square:** 4. So the chance is $\frac{\pi}{4}$, about 0.785.

This is why shapes in geometric probability answers often involve $\pi$: a circle is hiding somewhere in the region.

## Example 5: Breaking a stick

A stick of length 1 is broken at two random points. What's the chance the three pieces can form a triangle?

**The triangle rule:** three lengths form a triangle exactly when each piece is less than half of the total, so every piece must be shorter than $\frac{1}{2}$.

**Draw it.** Call the break points $x$ and $y$, and suppose $x < y$. That's the half of the square above the diagonal, a triangle of area $\frac{1}{2}$. The pieces are $x$, $y - x$ and $1 - y$. Requiring each to be less than $\frac{1}{2}$ means $x < \frac{1}{2}$, $y > \frac{1}{2}$ and $y < x + \frac{1}{2}$. Those three lines carve out a small triangle with corners $(0, \frac{1}{2})$, $(\frac{1}{2}, \frac{1}{2})$ and $(\frac{1}{2}, 1)$. Its legs are $\frac{1}{2}$, so its area is $\frac{1}{8}$.

**Divide:** $\frac{1}{8} \div \frac{1}{2} = \frac{1}{4}$.

<section data-box="deeper">

## Going deeper

Geometric probability also gives **expected values**: average a quantity over the region. For one random number from 0 to 1, the average is $\frac{1}{2}$, the midpoint.

**A harder one:** Two numbers are chosen at random from 0 to 1. What's the expected value of the larger one?

**Think of the pieces.** Two random points cut the segment from 0 to 1 into three pieces: from 0 to the smaller point, between the points, and from the larger point to 1. By symmetry, no piece is favored, so each piece averages $\frac{1}{3}$ of the length, and the three averages add to 1, as they must.

**Read off the answer.** The larger point sits after the first two pieces, so its average position is $\frac{1}{3} + \frac{1}{3} = \frac{2}{3}$. The smaller point averages $\frac{1}{3}$.

**Check with areas.** The larger number is less than $t$ exactly when both numbers are, which happens in a small square of side $t$, with chance $t^2$. When $t = \frac{2}{3}$, that's $\frac{4}{9}$, a bit under half. That fits: the larger number tends to sit above its average a little more often than below.

Try it: three numbers are chosen at random from 0 to 1. What's the expected value of the smallest?

<details class="check"><summary>Show the answer</summary>

Three points split the segment into four pieces, each averaging $\frac{1}{4}$. The smallest point sits after one piece, so it averages $\frac{1}{4}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

A stick of length 1 is broken at one random point. What is the expected length of the shorter piece?

<details class="check"><summary>Show a hint</summary>

The shorter piece has length $x$ when the break is at $x$ in the left half. By symmetry, look only at the left half.

</details>

<details class="check"><summary>Show the solution</summary>

By symmetry, assume the break is in the left half, so it's equally likely to be anywhere from 0 to $\frac{1}{2}$, and the shorter piece is the left one. Its length is equally likely to be anything from 0 to $\frac{1}{2}$, so it averages $\frac{1}{4}$.

**Answer:** $\frac{1}{4}$

</details>

</section>

<section data-box="traps">

## Common traps

**Counting a region that isn't equally likely.** These rules need every point to be equally likely. "A random chord of a circle" can mean different things, and each gives a different answer, so contests always say exactly how the choice is made.

**Using the wrong total.** In Example 5, if you assume $x < y$, the total area is the half-square, $\frac{1}{2}$, not 1.

**Strict and non-strict.** Whether the condition says $<$ or $\le$ doesn't matter here, since a line has no area.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** "Chosen at random from an interval," "a random point inside," "arrives at a random time," or two random real numbers.

**Draw first.** Sketch the square or region, shade the condition, and find the area with triangles and rectangles. Most answers come from one or two corner triangles.

**Time:** Two to three minutes. If the shaded region has curved edges, look for a circle and expect $\pi$ in the answer.

</section>

<section data-box="connections">

## Connections

This uses the areas from [shaded regions](/pathway/circles-solids/02-shaded-regions/) and [probability with area](/pathway/circles-solids/03-sectors-and-probability/), and the lines from [coordinate geometry](/pathway/coordinate-geometry/01-lines-and-slopes/). The [triangle rule](/pathway/triangles/01-angle-chasing/) decides the stick problem.

</section>

<section data-box="summary">

## Remember this

- Probability = good length (or area) ÷ total length (or area).
- Two random numbers from 0 to 1 make one random point in the unit square.
- Meeting with waiting time $w$: chance $1 - (1 - w)^2$.
- A random point in a square with its inscribed circle: chance $\frac{\pi}{4}$.
- A stick broken at two random points forms a triangle with chance $\frac{1}{4}$.

</section>
