---
title: "Trig Identities: Combining and Splitting Angles"
summary: Use the angle-sum and double-angle formulas to find exact values like the cosine of 75 degrees, and turn messy trig expressions into simple numbers.
minutes: 15
---

You know $\sin 30°$ and $\sin 45°$ exactly. What about $\sin 75°$? It isn't in the table. But $75° = 30° + 45°$, and there's a formula for the sine of a sum. So every angle you can build from $30°$ and $45°$ has an exact value, and contests love to ask for them. The same formulas also explain why so many trig expressions that look messy turn out to equal a simple number: they're hidden sums, differences or doubles of angles you already know.

> **The big idea:** The angle-sum formulas break an angle into pieces you know: $\sin(A + B) = \sin A\cos B + \cos A\sin B$ and $\cos(A + B) = \cos A\cos B - \sin A\sin B$. Setting $A = B$ gives the double-angle formulas $\sin 2A = 2\sin A\cos A$ and $\cos 2A = \cos^2 A - \sin^2 A$. Together with $\sin^2 + \cos^2 = 1$, they simplify most contest trig.

## Why the sum formula is true

Areas give a short proof when $A$ and $B$ are acute. Draw a triangle and drop the height $h$ from its top vertex, splitting the top angle into $A$ on the left and $B$ on the right. Call the two sides that meet at the top $p$ (left) and $q$ (right).

**The whole triangle.** Its area is $\frac{1}{2}pq\sin(A + B)$, using the area formula $\frac{1}{2}ab\sin C$ from the last lesson.

**The two pieces.** The left piece is a right triangle with hypotenuse $p$, so its base is $p\sin A$ and the height is $h = p\cos A$. The right piece has base $q\sin B$ and the same height, $h = q\cos B$. Using a different form of $h$ for each piece:

$$\text{left} = \frac{1}{2}(p\sin A)(q\cos B) \qquad \text{right} = \frac{1}{2}(q\sin B)(p\cos A)$$

**Add and compare.** The pieces make up the whole triangle, so

$$\frac{1}{2}pq\sin(A + B) = \frac{1}{2}pq(\sin A\cos B + \cos A\sin B)$$

Divide both sides by $\frac{1}{2}pq$, and the sine formula appears. A quick test with a known case: $A = 30°$ and $B = 60°$ give $\frac{1}{2} \cdot \frac{1}{2} + \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{1}{4} + \frac{3}{4} = 1$, which is $\sin 90°$.

For differences, replace $B$ with $-B$, using $\sin(-B) = -\sin B$ and $\cos(-B) = \cos B$. On the unit circle, turning by $-B$ means turning clockwise, which flips the point across the $x$-axis: the $x$-coordinate stays the same and the $y$-coordinate changes sign. That's exactly why cosine ignores the minus sign and sine doesn't.

The cosine formula has a similar proof, and you can also get it from the sine formula using $\cos\theta = \sin(90° - \theta)$. In practice, what matters most is remembering the signs: sine of a sum keeps a plus sign, while cosine of a sum switches to a minus.

![A right triangle with hypotenuse 1, above a bar split into cosine squared and sine squared.](/diagrams/trigonometry/squares-add-to-one)

## Example 1: A product that's half of a double angle

Find $\sin 15°\cos 15°$.

**Spot the double angle.** $\sin 2A = 2\sin A\cos A$, so $\sin A\cos A = \frac{1}{2}\sin 2A$.

$$\sin 15°\cos 15° = \frac{1}{2}\sin 30° = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$$

Neither factor is a nice number, but their product is.

## Example 2: An exact value from a sum

Find $\cos 75°$.

**Split the angle:** $75° = 45° + 30°$.

$$\cos 75° = \cos 45°\cos 30° - \sin 45°\sin 30° = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$$

**Check the size:** $\sqrt{6} \approx 2.449$ and $\sqrt{2} \approx 1.414$, so this is about $0.259$. Since $75°$ is close to $90°$, a small cosine makes sense.

What is $\sin 75°$?

<details class="check"><summary>Show the answer</summary>

$\sin 75° = \sin 45°\cos 30° + \cos 45°\sin 30° = \frac{\sqrt{6} + \sqrt{2}}{4}$, about $0.966$.

</details>

## Example 3: Squaring a sum

If $\sin x + \cos x = \frac{1}{2}$, find $\sin x\cos x$.

**Square both sides:**

$$\sin^2 x + 2\sin x\cos x + \cos^2 x = \frac{1}{4}$$

**Use the identity.** $\sin^2 x + \cos^2 x = 1$, so $1 + 2\sin x\cos x = \frac{1}{4}$, and

$$\sin x\cos x = \frac{1}{2}\left(\frac{1}{4} - 1\right) = -\frac{3}{8}$$

You never needed $x$ itself. Squaring a sum of sine and cosine is one of the most common contest moves.

## Example 4: Three forms of cos 2A

The double-angle formula for cosine has three forms, because $\sin^2 A$ and $\cos^2 A$ can trade using the identity:

$$\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$$

**Use the one that matches what you know.** If $\sin A = \frac{1}{3}$, then $\cos 2A = 1 - 2 \times \frac{1}{9} = \frac{7}{9}$. No need to find $\cos A$.

## Example 5: Adding two angles with tangents

Two angles $A$ and $B$ are acute, with $\tan A = \frac{1}{2}$ and $\tan B = \frac{1}{3}$. Find $A + B$.

**Build the tangent formula.** Divide the sine formula by the cosine formula, then divide the top and bottom by $\cos A\cos B$:

$$\tan(A + B) = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B} = \frac{\tan A + \tan B}{1 - \tan A\tan B}$$

**Plug in:**

$$\tan(A + B) = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}} = \frac{5/6}{5/6} = 1$$

**Find the angle.** Both angles are acute, so $A + B$ is between $0°$ and $180°$, and the only such angle with tangent 1 is $45°$. So $A + B = 45°$.

**A picture of the same fact:** on graph paper, the lines from the origin to $(2, 1)$ and to $(3, 1)$ make angles $A$ and $B$ with the $x$-axis. Stacking one angle on top of the other lands exactly on the diagonal line $y = x$. Contest problems hide this fact in grids of squares surprisingly often.

<section data-box="deeper">

## Going deeper

A product of cosines whose angles double can collapse with repeated use of $\sin 2A = 2\sin A\cos A$.

**A harder one:** Find $\cos 20°\cos 40°\cos 80°$.

**Multiply by $\sin 20°$** to start a chain. Call the product $P$:

$$\sin 20° \cdot P = \sin 20°\cos 20°\cos 40°\cos 80°$$

**Collapse step by step.** $\sin 20°\cos 20° = \frac{1}{2}\sin 40°$. Then $\frac{1}{2}\sin 40°\cos 40° = \frac{1}{4}\sin 80°$. Then $\frac{1}{4}\sin 80°\cos 80° = \frac{1}{8}\sin 160°$.

**Finish.** $\sin 160° = \sin 20°$, so $\sin 20° \cdot P = \frac{1}{8}\sin 20°$, and $P = \frac{1}{8}$.

Try it: find $\cos 36°\cos 72°$. (Hint: $\sin 144° = \sin 36°$.)

<details class="check"><summary>Show the answer</summary>

Multiply by $\sin 36°$: $\sin 36°\cos 36°\cos 72° = \frac{1}{2}\sin 72°\cos 72° = \frac{1}{4}\sin 144° = \frac{1}{4}\sin 36°$. So the product is $\frac{1}{4}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Find the exact value of $\tan 15°$.

<details class="check"><summary>Show a hint</summary>

$15° = 45° - 30°$.

</details>

<details class="check"><summary>Show the solution</summary>

Use the tangent difference formula:

$$\tan 15° = \frac{\tan 45° - \tan 30°}{1 + \tan 45° \tan 30°} = \frac{1 - \frac{1}{\sqrt{3}}}{1 + \frac{1}{\sqrt{3}}} = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$$

Multiply the top and bottom by $\sqrt{3} - 1$: $\frac{(\sqrt{3} - 1)^2}{2} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3}$, about 0.268.

**Answer:** $2 - \sqrt{3}$

</details>

</section>

<section data-box="traps">

## Common traps

**Splitting like multiplication.** $\sin(A + B)$ is not $\sin A + \sin B$. Test it: $\sin 90° = 1$, but $\sin 45° + \sin 45° \approx 1.41$.

**The minus sign in cosine.** $\cos(A + B)$ has a minus: $\cos A\cos B - \sin A\sin B$. The sine formula has a plus.

**Dropping the 2.** $\sin 2A = 2\sin A\cos A$, not $\sin A\cos A$.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** angles like $15°$, $75°$, $105°$, products like $\sin x\cos x$, or a given value of $\sin x + \cos x$.

**Pick the formula from the shape:** a product $\sin A\cos A$ is half of $\sin 2A$. A sum of known angles uses the sum formula. A sum $\sin x + \cos x$ gets squared.

**Time:** one to three minutes. Check exact answers with a rough decimal estimate.

</section>

<section data-box="connections">

## Connections

This uses the [unit circle](/pathway/trigonometry/01-unit-circle/) values and the [perfect-square](/pathway/algebra-toolkit/02-perfect-squares/) expansion from Level 3. Later, [complex numbers](/pathway/complex-numbers/02-complex-plane/) give a fast way to rederive all of these formulas.

</section>

<section data-box="summary">

## Remember this

- $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$.
- $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$.
- $\sin 2A = 2\sin A\cos A$.
- $\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$.
- Given $\sin x + \cos x$, square it to find $\sin x\cos x$.

</section>
