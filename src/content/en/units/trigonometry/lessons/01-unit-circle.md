---
title: "Sine and Cosine on the Unit Circle"
summary: Define sine and cosine as coordinates on a circle of radius 1, find exact values for special angles in every quadrant, and use the Pythagorean identity.
minutes: 15
---

In a right triangle, sine is "opposite over hypotenuse." But what's the sine of $150°$? No right triangle has a $150°$ angle. To give every angle a sine and cosine, mathematicians moved from triangles to a circle. The triangle definitions still work, and now they work for any angle at all.

> **The big idea:** Draw a circle of radius 1 centered at the origin. Start at $(1, 0)$ and turn counterclockwise by an angle $\theta$. The point you land on is $(\cos \theta, \sin \theta)$. Because that point is on the circle, $\cos^2 \theta + \sin^2 \theta = 1$ for every angle.

## Why the circle matches the triangle

For an angle between $0°$ and $90°$, drop a line from the point on the circle straight down to the $x$-axis. That makes a right triangle with hypotenuse 1 (the radius), a horizontal leg of length $x$, and a vertical leg of length $y$. In that triangle, $\cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}} = \frac{x}{1} = x$, and $\sin\theta = \frac{y}{1} = y$. So for these angles, the circle gives the same answers as SOH-CAH-TOA.

For bigger angles, the circle keeps going. The coordinates can be negative, which is how cosine and sine become negative. Also, $\tan\theta = \frac{\sin\theta}{\cos\theta}$, the slope of the line from the origin to the point.

The Pythagorean Theorem in that triangle, $x^2 + y^2 = 1$, becomes the **Pythagorean identity**:

$$\sin^2\theta + \cos^2\theta = 1$$

Here $\sin^2\theta$ means $(\sin\theta)^2$.

## The special angles

Two right triangles give exact values. Half of a square gives the $45°$ triangle with legs $\frac{\sqrt{2}}{2}$ and hypotenuse 1. Half of an equilateral triangle gives the $30°$-$60°$ triangle with legs $\frac{1}{2}$ and $\frac{\sqrt{3}}{2}$.

| Angle | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $0°$ | $0$ | $1$ | $0$ |
| $30°$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $45°$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | $1$ |
| $60°$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |
| $90°$ | $1$ | $0$ | none |

**A memory trick:** the sines of $0°, 30°, 45°, 60°, 90°$ are $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$. The cosines are the same list backward.

## Example 1: Angles past 90°

Find $\sin 150°$ and $\cos 150°$.

**Find the reference angle.** $150°$ is $30°$ short of $180°$. So the point is the mirror image, across the $y$-axis, of the point for $30°$.

**Mirror the coordinates.** The point for $30°$ is $\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$. Mirroring flips the sign of $x$:

$$\cos 150° = -\frac{\sqrt{3}}{2} \qquad \sin 150° = \frac{1}{2}$$

**The sign rule:** in the second quadrant ($90°$ to $180°$), $x$ is negative and $y$ is positive. So sine is positive and cosine is negative there.

What is $\cos 120°$?

<details class="check"><summary>Show the answer</summary>

The reference angle is $60°$, and cosine is negative in the second quadrant, so $\cos 120° = -\frac{1}{2}$.

</details>

![A circle of radius 1 with a rotating radius, and the cosine and sine drawn as lengths.](/diagrams/trigonometry/unit-circle)

## Example 2: All four quadrants

Find $\sin 225°$ and $\cos 300°$.

**$225°$** is $45°$ past $180°$, in the third quadrant, where both coordinates are negative. So $\sin 225° = -\frac{\sqrt{2}}{2}$.

**$300°$** is $60°$ short of $360°$, in the fourth quadrant, where $x$ is positive and $y$ is negative. So $\cos 300° = \frac{1}{2}$.

**Summary of signs:** sine is positive in quadrants I and II, cosine in I and IV, and tangent in I and III.

## Example 3: From one value to the others

An angle $\theta$ is between $90°$ and $180°$, and $\sin\theta = \frac{3}{5}$. Find $\cos\theta$ and $\tan\theta$.

**Use the identity:** $\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, so $\cos\theta = \pm\frac{4}{5}$.

**Pick the sign.** In the second quadrant, cosine is negative, so $\cos\theta = -\frac{4}{5}$.

**Divide:** $\tan\theta = \frac{3/5}{-4/5} = -\frac{3}{4}$.

This is the 3-4-5 triangle placed in the second quadrant.

## Example 4: Area with sine

A triangle has sides 6 and 10 with a $30°$ angle between them. Find its area.

**Use height = side × sine.** Treat the side of length 10 as the base. The height from the far end of the side of length 6 is $6\sin 30° = 3$.

**Area:** $\frac{1}{2} \times 10 \times 3 = 15$.

**The formula:** for sides $a$ and $b$ with angle $C$ between them, the area is $\frac{1}{2}ab\sin C$. It works for obtuse angles too, since $\sin 150° = \sin 30°$.

<section data-box="deeper">

## Going deeper

Sine and cosine swap when you replace an angle with its **complement**: $\sin(90° - \theta) = \cos\theta$. That's the reason for the name: cosine is the "complement's sine."

**A harder one:** Find $\sin^2 1° + \sin^2 2° + \sin^2 3° + \cdots + \sin^2 89°$.

**Pair the terms.** Pair $1°$ with $89°$, $2°$ with $88°$, and so on. Each pair is $\sin^2\theta + \sin^2(90° - \theta) = \sin^2\theta + \cos^2\theta = 1$.

**Count.** The angles $1°$ to $44°$ pair with $89°$ down to $46°$, making 44 pairs that each add to 1. The middle term is $\sin^2 45° = \frac{1}{2}$.

**Total:** $44 + \frac{1}{2} = \frac{89}{2}$.

Try it: find $\cos^2 10° + \cos^2 20° + \cdots + \cos^2 80°$.

<details class="check"><summary>Show the answer</summary>

Pair $10°$ with $80°$, $20°$ with $70°$, and so on: 4 pairs, each adding to 1. The total is 4.

</details>

</section>

<section data-box="challenge">

## Challenge problem

An acute angle $\theta$ has $\sin\theta + \cos\theta = \frac{7}{5}$. Find $\tan\theta + \frac{1}{\tan\theta}$.

<details class="check"><summary>Show a hint</summary>

$\tan\theta + \frac{1}{\tan\theta} = \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta}$.

</details>

<details class="check"><summary>Show the solution</summary>

Square the given equation: $1 + 2\sin\theta\cos\theta = \frac{49}{25}$, so $\sin\theta\cos\theta = \frac{12}{25}$.

Then $\tan\theta + \frac{1}{\tan\theta} = \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta} = \frac{1}{12/25} = \frac{25}{12}$. (The angle is from a 3-4-5 triangle.)

**Answer:** $\frac{25}{12}$

</details>

</section>

<section data-box="traps">

## Common traps

**Forgetting the sign.** The identity gives $\cos\theta = \pm\frac{4}{5}$. The quadrant decides which one. Always check where the angle lives.

**Mixing up $30°$ and $60°$.** $\sin 30° = \frac{1}{2}$, the short side. If you're unsure, sketch the triangle: the side opposite the smallest angle is the shortest.

**Reading $\sin^2\theta$ as $\sin(\theta^2)$.** It means the square of $\sin\theta$.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** angles like $30°$, $45°$, $60°$ and their relatives, or a triangle with two sides and the angle between them.

**Work with the reference angle.** Find the acute angle to the $x$-axis, look up its value, and attach the sign from the quadrant.

**Time:** under a minute per value once the table is memorized. Contest problems rarely need a calculator value: if you need $\sin 37°$, look for a hidden 3-4-5 triangle instead.

</section>

<section data-box="connections">

## Connections

This builds on [right triangles](/pathway/basic-geometry/05-right-triangles/), [the Pythagorean Theorem](/pathway/triangles/02-pythagoras-why/), and [the coordinate plane](/pathway/coordinate-geometry/02-distance-midpoints-circles/). Next, [trig identities](/pathway/trigonometry/02-identities/) combine and split angles.

</section>

<section data-box="summary">

## Remember this

- The point at angle $\theta$ on the unit circle is $(\cos\theta, \sin\theta)$.
- $\sin^2\theta + \cos^2\theta = 1$.
- Special values come from the $45°$ and $30°$-$60°$ triangles.
- Signs: sine positive in I and II, cosine in I and IV.
- Area $= \frac{1}{2}ab\sin C$.

</section>
