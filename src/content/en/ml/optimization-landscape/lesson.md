---
title: The Shape of the Loss
summary: Learn how the shape of a loss surface decides how training behaves, from convex bowls and curvature to condition numbers, saddle points, Newton's method, and the link between flat minima and generalization.
minutes: 17
---

Two hikers both want to reach the lowest point in a valley. One stands in a smooth, round bowl, and every step downhill leads straight to the bottom. The other is in a long, narrow canyon with steep walls and a gently sloping floor, full of ledges and passes. Same strategy, very different journeys. Training a model is the same: gradient descent's behavior depends on the shape of the **loss landscape**, the surface traced out by the loss as the weights change.

> **The big idea:** The **curvature** of the loss, how fast its slope changes, controls training. Gradient descent is easy on round, **convex** bowls and slow on stretched ones, where the **condition number** is large. Neural-network losses aren't convex: they're full of **saddle points**, plateaus, and many equally good minima. Which minimum training finds, sharp or flat, can affect how well the model generalizes.

## Convex and non-convex

A function is **convex** if the straight line between any two points on its graph never dips below the graph. In one dimension, that means its second derivative is never negative: it always curves upward, like a bowl. Convex functions have a wonderful property: any point where the slope is zero is the global minimum. There's no way to get stuck.

Linear regression with squared error and logistic regression with log loss are convex, which is part of why they're so reliable. Neural networks are not. One reason is symmetry: swap two hidden neurons, along with their weights, and the network computes exactly the same function. So any good solution has many identical copies elsewhere in weight space, with hills in between.

## Curvature and the learning rate

For one weight, curvature is the second derivative. Take the simplest bowl, $L(w) = \frac{a}{2} w^2$, with slope $aw$ and curvature $a$. One gradient descent step gives

$$w - \eta a w = (1 - \eta a) w$$

The weight shrinks toward 0 only if $|1 - \eta a| < 1$, which means $\eta < \frac{2}{a}$. **Steeper curvature forces a smaller learning rate.** With $a = 4$, any learning rate below 0.5 converges, and anything above it diverges.

## The condition number

With many weights, the curvature can differ by direction. Take

$$L(x, y) = 5x^2 + 0.5y^2$$

Its curvature is 10 along $x$ and 1 along $y$. The ratio of the largest to the smallest curvature is the **condition number**, here $\frac{10}{1} = 10$.

The learning rate must stay below $\frac{2}{10} = 0.2$ to keep the steep $x$ direction stable. But along $y$, each step only multiplies the remaining distance by $1 - \eta \times 1$. With $\eta = 0.15$, that's 0.85 per step, so after 2 steps $y$ has only fallen from 1 to $0.85^2 = 0.7225$. The steep direction is solved quickly, and the gentle direction crawls. This is why training zig-zags across narrow valleys, and why momentum, Adam, and feature scaling, which all reduce the effect of a large condition number, help so much.

In several dimensions, curvature is described by the **Hessian**, the matrix of all second derivatives. Its eigenvalues are the curvatures along its eigenvectors, and the condition number is the largest eigenvalue divided by the smallest.

What is the condition number of $L(x, y) = x^2 + 25y^2$?

<details class="check"><summary>Show the answer</summary>

The curvatures are 2 along $x$ and 50 along $y$, so the condition number is $\frac{50}{2} = 25$.

</details>

![Oval contour lines around a minimum, with a path of gradient descent steps.](/diagrams/ml/optimization-landscape)

## Saddle points and plateaus

At a **saddle point**, the gradient is zero but the surface curves up in some directions and down in others. The classic example is $f(x, y) = x^2 - y^2$ at the origin: it curves up along $x$ and down along $y$. A tiny step along $y$ lowers the loss, since $f(0, 0.1) = -0.01$.

In a network with millions of weights, a flat point where **every** direction curves upward is rare: it would need millions of curvatures all to be positive. Most flat points are saddles. Gradient descent slows down near them, because the gradient is small, which shows up as a **plateau** in the loss curve, often followed by a sudden drop once training finds the way down. Mini-batch noise and momentum help it escape.

## Newton's method

Gradient descent only uses the slope. **Newton's method** also uses curvature: in one dimension, it steps by

$$w \leftarrow w - \frac{L'(w)}{L''(w)}$$

For a perfect bowl, this lands on the minimum in a single step. With $L(w) = (w - 3)^2$ and $w = 0$: the slope is $-6$, the curvature is 2, and the step is $0 - \frac{-6}{2} = 3$, exactly the minimum.

So why don't neural networks use it? With $n$ weights, the Hessian has $n^2$ entries. For a model with a billion weights, that's $10^{18}$ numbers, far too many to store, let alone invert. Newton's method is also attracted to saddle points, since it heads for any flat spot. Adam can be seen as a cheap approximation: it scales each weight's step using a rough, per-weight estimate of the gradient's size.

<section data-box="deeper">

## Going deeper

### Sharp and flat minima

Two minima can have the same training loss but different shapes. In a **sharp** minimum, nudging the weights a little makes the loss shoot up. In a **flat** minimum, the loss stays low over a wide region. Many researchers believe flat minima tend to generalize better: the test data's loss surface is slightly shifted from the training data's, and a wide valley still gives low loss after a small shift, while a narrow one may not.

Small batches and larger learning rates add noise that bounces training out of narrow minima, which may be one reason they often generalize better. Some optimizers, such as **sharpness-aware minimization**, deliberately search for flat regions. The picture isn't settled, since sharpness can be changed by rescaling weights without changing the function, but it's a useful intuition.

### What the landscape looks like

Researchers visualize loss landscapes by plotting the loss along one or two random directions from a trained solution. Networks with residual connections tend to have smoother, more bowl-like surfaces than plain deep networks, which helps explain why they train so much more easily. Another surprising finding, called **mode connectivity**, is that different good minima found from different random starts are often joined by paths along which the loss stays low. The landscape is less like separate valleys and more like a connected network of low ground.

### Why overparameterization helps optimization

*Understanding Deep Learning* points out that very large networks are, surprisingly, easier to fit than small ones. With more parameters than training examples, there are huge families of weights that fit the data perfectly, so gradient descent rarely runs into a dead end. Small networks are more likely to get stuck in poor solutions.

For $L(w) = 2(w - 1)^2$, starting at $w = 4$, where does one Newton step land?

<details class="check"><summary>Show the answer</summary>

The slope is $4(w - 1) = 12$ and the curvature is 4, so the step is $4 - \frac{12}{4} = 1$, exactly the minimum.

</details>

</section>

<section data-box="traps">

## Common traps

**Thinking a zero gradient means the best answer.** In non-convex problems, it might be a saddle point or a poor local minimum.

**Blaming the optimizer for unscaled data.** Features on wildly different scales create a huge condition number. Standardizing them makes the bowl rounder.

**Treating training loss as the goal.** Among minima with equal training loss, some generalize better than others.

</section>

<section data-box="connections">

## Connections

Curvature is the second derivative from [Derivatives, Gradients & the Chain Rule](/ml/derivatives-gradients/), and eigenvalues come from [Vectors, Matrices & Dot Products](/ml/vectors-matrices/). Momentum and Adam are in [Training with Gradient Descent](/ml/gradient-descent/), and the generalization puzzle continues in [Why Deep Learning Works](/ml/why-deep-learning-works/).

</section>

<section data-box="summary">

## Remember this

- Convex losses have no bad minima. Neural-network losses are not convex.
- For curvature $a$, gradient descent needs $\eta < \frac{2}{a}$.
- Condition number = largest curvature ÷ smallest. Large means slow, zig-zag training.
- Most flat points in big networks are saddles, which show up as plateaus.
- Newton's method uses curvature, but the Hessian is far too large for big networks.

</section>
