---
title: The Widest Road Between Two Classes
summary: Learn how support vector machines find the boundary with the widest margin, how the hinge loss and the setting C trade margin for mistakes, and how the kernel trick draws curved boundaries without ever computing new features.
minutes: 16
---

Draw two groups of dots on paper, red on the left and blue on the right, and ask a friend to draw a line separating them. There are infinitely many lines that work. Most people pick one running down the middle of the gap, as far from both groups as possible. That instinct, "stay as far from both sides as you can," is exactly the idea behind the **support vector machine (SVM)**, one of the most elegant methods in machine learning.

> **The big idea:** An SVM chooses the boundary that leaves the **widest possible margin** to the nearest points of each class. Only those nearest points, the **support vectors**, decide where the boundary goes. The **kernel trick** lets an SVM draw curved boundaries by computing dot products in a richer space without ever building that space.

## The boundary and the margin

A straight boundary in any number of dimensions can be written as the points where

$$w \cdot x + b = 0$$

Here $w$ is a vector of weights and $b$ is a bias, as in a linear model. Points where $w \cdot x + b$ is positive get one class, and points where it's negative get the other.

**Worked example.** Take $w = (2, 1)$ and $b = -4$. For the point $x = (1, 1)$, we get $2 \times 1 + 1 \times 1 - 4 = -1$, which is negative, so it's in the negative class. For $(3, 2)$, we get $6 + 2 - 4 = 4$, so it's positive.

The distance from a point to the boundary is $\frac{|w \cdot x + b|}{|w|}$. For $(3, 2)$, that's $\frac{4}{\sqrt{5}} \approx 1.79$. An SVM scales $w$ and $b$ so that the closest points on each side satisfy $w \cdot x + b = \pm 1$. Then the margin, the width of the empty road between the classes, is

$$\text{margin} = \frac{2}{|w|}$$

So making the margin wide means making $|w|$ small. Training an SVM is a search for the smallest $|w|$ that still puts every point on its correct side of the road.

## Support vectors

Most training points sit far from the road and don't affect it at all. Delete them, retrain, and the boundary stays exactly where it was. Only the points on the edge of the road, the **support vectors**, hold it in place. That makes SVMs somewhat robust: moving a far-away point changes nothing.

![Blue points on the left and red points on the right, with a boundary and a shaded road between them.](/diagrams/ml/svm-kernels)

## Soft margins and the hinge loss

Real data overlaps, so a perfect road usually doesn't exist. A **soft-margin** SVM allows some points inside the road or even on the wrong side, and charges a penalty for each one using the **hinge loss**:

$$\text{hinge} = \max(0, \, 1 - y f(x))$$

where $y$ is $+1$ or $-1$ and $f(x) = w \cdot x + b$. A point safely outside the road, with $y f(x) \ge 1$, costs nothing. A point inside the road costs a little, and a point on the wrong side costs more, growing in a straight line.

For a positive point ($y = 1$) with $f(x) = 0.3$, the hinge loss is $1 - 0.3 = 0.7$: it's on the right side, but too close.

The setting **C** controls the trade-off. A large C punishes every violation heavily, so the SVM squeezes the road narrow to classify as many training points correctly as it can, which risks overfitting noisy data. A small C tolerates violations in exchange for a wider, simpler road. C is a hyperparameter, chosen with validation data.

What is the hinge loss for a negative point ($y = -1$) with $f(x) = 0.3$?

<details class="check"><summary>Show the answer</summary>

$\max(0, 1 - (-1)(0.3)) = 1.3$. The point is on the wrong side of the boundary, so it costs more than 1.

</details>

## The kernel trick

A straight boundary can't separate data shaped like a bullseye: one class inside a circle, the other around it. One fix is to add new features. Map each point $(x_1, x_2)$ to $(x_1^2, x_1 x_2, x_2^2)$, and in that bigger space a circle becomes a flat boundary. But with many features, the new space can be enormous.

Here's the trick. The SVM's math only ever uses dot products between pairs of points. And for some feature maps, the dot product in the big space can be computed directly from the original points. For the map $\phi(x) = (x_1^2, \sqrt{2} x_1 x_2, x_2^2)$:

$$\phi(x) \cdot \phi(z) = (x \cdot z)^2$$

**Check it.** Take $x = (1, 2)$ and $z = (3, 1)$. Then $x \cdot z = 3 + 2 = 5$, and $5^2 = 25$. The long way: $\phi(x) = (1, 2\sqrt{2}, 4)$ and $\phi(z) = (9, 3\sqrt{2}, 1)$, whose dot product is $9 + 12 + 4 = 25$. Same answer, with no new features built.

A function that computes a dot product in some feature space this way is called a **kernel**. Two popular ones:

- **Polynomial kernel:** $(x \cdot z + c)^d$, for curved boundaries of degree $d$.
- **RBF (Gaussian) kernel:** $e^{-\gamma |x - z|^2}$, which is 1 for identical points and fades toward 0 as they move apart. Its feature space is infinitely large, yet the kernel takes one line to compute.

With the RBF kernel, the setting $\gamma$ controls how far each point's influence reaches. A large $\gamma$ makes influence very local, so the boundary can wiggle around every point and overfit. A small $\gamma$ gives smooth, broad boundaries.

<section data-box="deeper">

## Going deeper

### Why only dot products?

When the SVM's training problem is rewritten in its so-called **dual form**, the weight vector turns out to be a weighted sum of the training points: $w = \sum_i \alpha_i y_i x_i$. Most $\alpha_i$ are zero, and the nonzero ones belong to the support vectors. A prediction is then

$$f(x) = \sum_i \alpha_i y_i (x_i \cdot x) + b$$

Every appearance of the data is inside a dot product, so swapping in a kernel $k(x_i, x)$ gives a curved boundary with no other change. This is why kernels felt like magic when they were introduced.

### The cost of kernels

Kernel SVMs compare points in pairs. Training with $n$ examples involves an $n \times n$ table of kernel values, so 100,000 examples means 10 billion entries. That's why kernel SVMs are excellent for small and medium datasets but struggle with millions of rows, where linear SVMs, gradient-boosted trees, or neural networks take over.

### SVMs and logistic regression

A linear SVM and logistic regression both draw a straight boundary. The difference is the loss. Logistic regression's log loss never reaches zero, so every point pulls a little on the boundary. The hinge loss is exactly zero for points safely outside the margin, so only nearby points matter. In practice, the two often perform similarly. One practical difference: logistic regression outputs probabilities, while an SVM outputs a score. Turning SVM scores into probabilities needs an extra calibration step, such as **Platt scaling**.

### Where SVMs shine today

Linear SVMs remain strong for text classification with many sparse features, such as word counts, where data in very high dimensions is often close to linearly separable. Kernel SVMs work well on small scientific datasets, where there may be only a few hundred examples and a principled, well-understood method matters.

For the RBF kernel with $\gamma = 0.5$, what is $k(x, z)$ when $x = (0, 0)$ and $z = (1, 1)$?

<details class="check"><summary>Show the answer</summary>

$|x - z|^2 = 1 + 1 = 2$, so $k = e^{-0.5 \times 2} = e^{-1} \approx 0.37$.

</details>

</section>

<section data-box="traps">

## Common traps

**Forgetting to scale features.** The margin and the RBF kernel both depend on distances, so a feature measured in thousands drowns out one measured in single digits.

**Reading SVM scores as probabilities.** A score of 2.5 means "far on the positive side," not "250% likely." Calibrate if you need probabilities.

**Cranking up C and $\gamma$ together.** Both make the boundary hug the training data. High values of both are a recipe for overfitting.

</section>

<section data-box="connections">

## Connections

Dot products and lengths come from [Vectors, Matrices & Dot Products](/ml/vectors-matrices/). SVMs were introduced in [Classical Algorithms](/ml/classical-algorithms/), and the hinge loss is a cousin of the losses in [Loss Functions](/ml/loss-functions/).

</section>

<section data-box="summary">

## Remember this

- An SVM picks the boundary with the widest margin, $\frac{2}{|w|}$.
- Only the support vectors, the points at the edge of the margin, decide the boundary.
- Hinge loss: $\max(0, 1 - y f(x))$. C trades margin width for training mistakes.
- The kernel trick computes dot products in a big feature space without building it.
- RBF kernel: $e^{-\gamma |x - z|^2}$. Large $\gamma$ and large C both risk overfitting.

</section>
