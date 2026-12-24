---
title: "The Complex Plane: Lengths and Angles"
summary: Picture complex numbers as points, measure their distance from zero, and see why multiplying multiplies lengths and adds angles, which makes big powers easy.
minutes: 15
---

What is $(1 + i)^{10}$? Multiplying it out ten times would take a while, and the numbers grow quickly. But draw $1 + i$ as a point, and the answer appears almost at once. Every complex number has a length and a direction, and multiplication follows a beautifully simple rule: the lengths multiply and the angles add.

> **The big idea:** The complex number $a + bi$ is the point $(a, b)$ in a plane. Its distance from 0 is its **modulus**, $|a + bi| = \sqrt{a^2 + b^2}$, and the angle it makes with the positive real axis is its **argument**. When you multiply two complex numbers, the moduli multiply and the arguments add. So the $n$th power of a number with length $r$ and angle $\theta$ has length $r^n$ and angle $n\theta$.

## The plane and polar form

Draw the real numbers along the horizontal axis and multiples of $i$ along the vertical axis. Then $3 + 4i$ is the point 3 to the right and 4 up. Its modulus is $\sqrt{9 + 16} = 5$, the length of the hypotenuse.

A number with modulus $r$ and argument $\theta$ sits at $(r\cos\theta, r\sin\theta)$, so

$$a + bi = r(\cos\theta + i\sin\theta)$$

This is called **polar form**. For example, $1 + i$ has $r = \sqrt{2}$ and $\theta = 45°$, since it's the corner of a square. And $-2$ has $r = 2$ and $\theta = 180°$, since it points straight left.

Adding complex numbers works like adding arrows: put them tip to tail. That's the same as adding the real parts and the imaginary parts separately. Multiplying is where polar form shines, as the next section shows.

## Why multiplying adds the angles

Multiply two numbers in polar form, $r(\cos A + i\sin A)$ and $s(\cos B + i\sin B)$:

$$rs\big[(\cos A\cos B - \sin A\sin B) + i(\sin A\cos B + \cos A\sin B)\big]$$

The brackets are exactly the angle-sum formulas from trigonometry. So the product is

$$rs\big(\cos(A + B) + i\sin(A + B)\big)$$

The lengths multiply and the angles add. This also works backward: if you forget the angle-sum formulas, you can rebuild them by multiplying two complex numbers.

## Example 1: Modulus

Find $|3 - 4i|$ and $|(3 - 4i)(5 + 12i)|$.

**The first:** $\sqrt{9 + 16} = 5$.

**The second, without multiplying it out:** moduli multiply, and $|5 + 12i| = \sqrt{25 + 144} = 13$. So the answer is $5 \times 13 = 65$.

**A bonus fact:** $|z|^2 = z\bar{z}$, where $\bar{z}$ is the conjugate. That connects this lesson to the last one.

What is $|1 + i|^6$?

<details class="check"><summary>Show the answer</summary>

$|1 + i| = \sqrt{2}$, so $|1 + i|^6 = (\sqrt{2})^6 = 8$.

</details>

## Example 2: Multiplying by i rotates

What happens to a point when you multiply it by $i$?

**Look at $i$ in polar form.** It has modulus 1 and argument $90°$. Multiplying by it keeps lengths the same and adds $90°$ to every angle. So multiplying by $i$ rotates every point a quarter turn counterclockwise around 0.

**Check:** $i(3 + 4i) = 3i + 4i^2 = -4 + 3i$. The point $(3, 4)$ moved to $(-4, 3)$, which is a quarter turn.

This also explains the cycle $i, -1, -i, 1$: four quarter turns make a full turn.

![The point 3 + i on the complex plane, turning a quarter turn for each multiplication by i.](/diagrams/complex-numbers/turn-by-i)

## Example 3: A big power

Find $(1 + i)^{10}$.

**Use polar form.** $1 + i$ has length $\sqrt{2}$ and angle $45°$.

**Raise to the 10th power:** the length becomes $(\sqrt{2})^{10} = 2^5 = 32$, and the angle becomes $10 \times 45° = 450°$, which is the same direction as $90°$.

**Read off the point:** length 32 straight up is $32i$. So $(1 + i)^{10} = 32i$.

**Check with a smaller power:** $(1 + i)^2 = 1 + 2i + i^2 = 2i$, which has length 2 and angle $90°$. The rule predicts length $(\sqrt{2})^2 = 2$ and angle $2 \times 45° = 90°$. It matches.

## Example 4: A power that comes back to 1

Find $\left(\frac{1}{2} + \frac{\sqrt{3}}{2}i\right)^6$.

**Polar form:** the modulus is $\sqrt{\frac{1}{4} + \frac{3}{4}} = 1$, and the angle is $60°$, since $\cos 60° = \frac{1}{2}$ and $\sin 60° = \frac{\sqrt{3}}{2}$.

**Sixth power:** length $1^6 = 1$, angle $6 \times 60° = 360°$. That's the point 1.

So this number is a sixth root of 1. The next lesson is all about numbers like this.

<section data-box="deeper">

## Going deeper

The rule $\big(r(\cos\theta + i\sin\theta)\big)^n = r^n(\cos n\theta + i\sin n\theta)$ is called **De Moivre's Theorem**. It turns hard trig questions into easy algebra.

**A harder one:** Find $\cos 3\theta$ in terms of $\cos\theta$.

**Cube in two ways.** Write $c = \cos\theta$ and $s = \sin\theta$. By De Moivre, $(c + is)^3 = \cos 3\theta + i\sin 3\theta$. By expanding,

$$(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2 s - s^3)$$

**Match the real parts:** $\cos 3\theta = c^3 - 3cs^2$. Replace $s^2$ with $1 - c^2$:

$$\cos 3\theta = c^3 - 3c(1 - c^2) = 4c^3 - 3c$$

**Check with $\theta = 60°$:** $4 \times \frac{1}{8} - 3 \times \frac{1}{2} = \frac{1}{2} - \frac{3}{2} = -1$, and $\cos 180° = -1$.

Try it: use the imaginary parts to find $\sin 3\theta$ in terms of $\sin\theta$.

<details class="check"><summary>Show the answer</summary>

$\sin 3\theta = 3c^2 s - s^3 = 3(1 - s^2)s - s^3 = 3s - 4s^3$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

What is the smallest positive whole number $n$ for which $(\sqrt{3} + i)^n$ is a real number?

<details class="check"><summary>Show a hint</summary>

$\sqrt{3} + i$ has angle $30°$.

</details>

<details class="check"><summary>Show the solution</summary>

The angle of $(\sqrt{3} + i)^n$ is $30n$ degrees. The number is real when that angle is a multiple of $180°$, so the smallest $n$ is 6. Then $(\sqrt{3} + i)^6 = 2^6 \times (\cos 180° + i\sin 180°) = -64$.

**Answer:** 6

</details>

</section>

<section data-box="traps">

## Common traps

**Wrong quadrant for the angle.** $-1 - i$ has angle $225°$, not $45°$. Plot the point before naming its angle.

**Forgetting to reduce the angle.** $450°$ and $90°$ point the same way. Subtract multiples of $360°$ to read off the answer.

**Adding the moduli.** Moduli multiply under multiplication. They don't add. $|z + w|$ has no simple formula, but $|zw| = |z||w|$ always.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** a high power of a complex number, a product of many complex numbers, or a question about rotating a point.

**Convert first:** find the modulus and angle, apply the power rule, then convert back to $a + bi$. Numbers like $1 + i$, $\sqrt{3} + i$ and $\frac{1}{2} + \frac{\sqrt{3}}{2}i$ have angles of $45°$, $30°$ and $60°$, and they appear on contests constantly.

**Time:** about two minutes for a big power. If an answer choice has a length that doesn't match $r^n$, cross it out right away.

</section>

<section data-box="connections">

## Connections

This builds on [the imaginary unit](/pathway/complex-numbers/01-imaginary-unit/), [the unit circle](/pathway/trigonometry/01-unit-circle/) and [the angle-sum formulas](/pathway/trigonometry/02-identities/). Next, [roots of unity](/pathway/complex-numbers/03-roots-of-unity/) uses equal angles around a circle.

</section>

<section data-box="summary">

## Remember this

- $a + bi$ is the point $(a, b)$, with modulus $\sqrt{a^2 + b^2}$.
- Polar form: $r(\cos\theta + i\sin\theta)$.
- Multiplying multiplies moduli and adds angles.
- Multiplying by $i$ rotates a quarter turn counterclockwise.
- De Moivre: the $n$th power has modulus $r^n$ and angle $n\theta$.

</section>
