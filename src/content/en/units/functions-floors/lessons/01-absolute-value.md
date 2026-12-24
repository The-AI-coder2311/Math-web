---
title: Absolute Value Is Distance
summary: Read absolute value as distance on a number line, and problems with bars turn into pictures you can solve by counting steps.
minutes: 13
---

Three friends live on the same straight road, at mile markers 2, 5 and 12. They want to meet at the spot that makes their total walking distance as small as possible. Where should they meet? Many people average the three numbers and say a little past mile 6. That's not the best spot. By the end of this lesson, you'll see the right answer in about five seconds.

> **The big idea:** $|x - a|$ is the distance between $x$ and $a$ on the number line. Whenever you see bars, ask "how far from what?"

## Why bars mean distance

You may have learned that absolute value "makes a number positive." That's true, but it hides the useful part. The distance between 3 and 8 is 5, whichever way you walk. Subtracting can give $8 - 3 = 5$ or $3 - 8 = -5$, depending on the order, and the bars remove the sign so that both give 5.

So $|x - 8|$ asks how far $x$ is from 8. And $|x + 3|$ is the same as $|x - (-3)|$, which asks how far $x$ is from $-3$. Plain $|x|$ is the distance from $x$ to 0.

**With algebra, this gives two cases.** The number inside the bars is either the distance or its negative. If $|A| = 6$, then $A = 6$ or $A = -6$.

## Example 1: Two answers from one equation

Solve $|x - 4| = 3$.

**Read it:** $x$ is 3 away from 4. Walk 3 to the right and you reach 7. Walk 3 to the left and you reach 1.

**Check:** $7 - 4 = 3$ and $1 - 4 = -3$, and both have absolute value 3.

Notice that the two solutions are centered at 4, so their average is 4 and their sum is 8. You can often find the sum without solving anything.

What are the solutions to $|x + 2| = 5$?

<details class="check"><summary>Show the answer</summary>

This is the distance from $x$ to $-2$. Walking 5 each way from $-2$ gives 3 and $-7$.

</details>

## Example 2: A range of answers

How many integers $x$ satisfy $|2x - 7| \le 5$?

**Trap the inside.** A number is at most 5 away from 0 when it's between $-5$ and 5. So

$$-5 \le 2x - 7 \le 5$$

**Add 7 everywhere, then divide by 2:** $2 \le 2x \le 12$, so $1 \le x \le 6$. That's 6 integers.

**Check the ends:** $x = 1$ gives $|-5| = 5$, and $x = 6$ gives $|5| = 5$. Both are allowed, because the sign is $\le$ and not $<$.

## Example 3: The friends on the road

Find the smallest value of $|x - 2| + |x - 5| + |x - 12|$.

**Read it:** it's the total distance from $x$ to the points 2, 5 and 12, which is the friends' total walk.

**Look at the outer pair first.** If $x$ is anywhere from 2 to 12, the distances to 2 and 12 add to exactly 10, because together they cover the gap. If $x$ is outside, they add to more than 10. So the outer pair can't beat 10.

**Now the middle point.** The distance to 5 is smallest when $x = 5$, where it's 0. And 5 is between 2 and 12, so both parts reach their minimum at the same time.

The smallest total is $10 + 0 = 10$, at $x = 5$. The best meeting place is the **middle** friend's house, not the average.

With four friends, there are two middle points, and anywhere between them works equally well.

![A road with friends at miles 2, 5 and 12, and a line from each friend to the meeting spot.](/diagrams/functions-floors/meeting-spot)

## Example 4: A shape made of bars

What is the area enclosed by the graph of $|x| + |y| = 4$?

**Start in the first quadrant,** where $x$ and $y$ aren't negative. The bars do nothing there, so the graph is the line $x + y = 4$ from $(4, 0)$ to $(0, 4)$.

**Use the mirrors.** Changing the sign of $x$ or $y$ doesn't change $|x|$ or $|y|$. So the other three quadrants are reflections of this one, and the full shape is a diamond.

**Find the area:** each quadrant holds a right triangle with legs 4 and 4, with area $\frac{4 \times 4}{2} = 8$. Four of them make $4 \times 8 = 32$.

<section data-box="deeper">

## Going deeper

Bars can sit inside bars. Work from the outside in, one layer at a time.

**A harder one:** find every solution to $\big||x| - 6\big| = 2$.

The outer bars say that $|x|$ is 2 away from 6, so $|x|$ is 8 or 4. If $|x| = 8$, then $x$ is 8 or $-8$. If $|x| = 4$, then $x$ is 4 or $-4$. That's four solutions, and they add to 0, because the graph has a mirror line at $x = 0$.

Watch for layers that die out. In $\big||x| - 2\big| = 6$, the outer bars give $|x| = 8$ or $|x| = -4$. No number has absolute value $-4$, so only 8 and $-8$ work.

Try it: how many solutions does $\big||x| - 5\big| = 5$ have?

<details class="check"><summary>Show the answer</summary>

$|x|$ is 10 or 0. The first gives 10 and $-10$, and the second gives only 0. So there are 3 solutions.

</details>

</section>

<section data-box="challenge">

## Challenge problem

What is the smallest possible value of $|x - 1| + |x - 2| + |x - 3| + \cdots + |x - 9|$, where $x$ is a real number?

<details class="check"><summary>Show a hint</summary>

Pair the outermost points: 1 with 9, 2 with 8, and so on. What is the least each pair can add?

</details>

<details class="check"><summary>Show the solution</summary>

Pair the points from the outside in. For $x$ between them, 1 and 9 contribute 8, 2 and 8 contribute 6, 3 and 7 contribute 4, and 4 and 6 contribute 2. The middle point, 5, contributes 0 when $x = 5$. That value of $x$ is between the points of every pair, so all the minimums happen together: $8 + 6 + 4 + 2 + 0 = 20$.

**Answer:** 20

</details>

</section>

<section data-box="traps">

## Common traps

**Losing the second solution.** $|A| = 6$ gives two equations. Write both down before you solve either one.

**Splitting the bars.** $|a + b|$ usually isn't $|a| + |b|$. Try $a = 5$ and $b = -3$: the first is 2, and the second is 8.

**Accepting a negative distance.** An equation like $|x - 1| = -2$ has no solution at all. And if the right side contains $x$, as in $|x - 6| = 2x$, check each answer in the original equation. Here the two cases give 2 and $-6$, but $-6$ fails, because it makes the right side negative.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** bars around a subtraction, or a story about total distance along a line.

**Draw the number line first.** Mark the center points and walk. It's faster than casework when the problem is only about distance.

**For a sum of distances,** go straight to the middle point. With an even number of points, anywhere between the two middle ones works.

**Time:** under a minute for one set of bars, and about two minutes for nested bars or an area.

</section>

<section data-box="connections">

## Connections

The middle point is the median from [Averages, Data & Chance](/pathway/data-chance/02-median-tables-graphs/), and now you know what makes it special: it has the smallest total distance. The mirror trick for graphs also helps with [distances and circles on the coordinate plane](/pathway/coordinate-geometry/02-distance-midpoints-circles/). Next, [the floor function](/pathway/functions-floors/02-the-floor-function/) is another symbol that's easier once you picture the number line.

</section>

<section data-box="summary">

## Remember this

- $|x - a|$ is the distance from $x$ to $a$.
- $|A| = k$ means $A = k$ or $A = -k$, when $k$ is positive.
- $|A| \le k$ means $-k \le A \le k$.
- A sum of distances is smallest at the middle point.
- $|x| + |y| = k$ is a diamond with area $2k^2$.

</section>
