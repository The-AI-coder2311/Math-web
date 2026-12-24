---
title: Many Models Are Better Than One
summary: Learn why combining models works, how bagging and random forests cut variance, how gradient boosting builds models that fix each other's mistakes, and when ensembles stop helping.
minutes: 16
---

At a county fair, visitors guess the weight of an ox. Individual guesses are all over the place, but the average of hundreds of guesses lands remarkably close to the truth. Each person's error is partly random, and random errors cancel out when you average them. Machine learning uses the same idea on purpose. Some of the strongest methods for tables of data, random forests and gradient-boosted trees, are combinations of many simple models, called **ensembles**.

> **The big idea:** An **ensemble** combines several models into one prediction. **Bagging** trains models independently on different samples of the data and averages them, which cancels out their random errors and reduces **variance**. **Boosting** trains models one after another, each one focused on the mistakes the earlier ones still make, which reduces **bias**. Ensembles only help when their members make **different** mistakes.

## Why averaging helps

Suppose each of $n$ models makes errors with variance $\sigma^2$, and the errors are independent. The average of their predictions has variance

$$\frac{\sigma^2}{n}$$

Four independent models with error variance 8 average to a variance of $8 \div 4 = 2$. That's the ox-weight effect in a formula.

Voting works the same way. If three independent classifiers are each right 80% of the time, the majority is right whenever at least two of them are:

$$3 \times 0.8^2 \times 0.2 + 0.8^3 = 0.384 + 0.512 = 0.896$$

So the vote is right about 90% of the time, better than any single member.

![A curve showing the accuracy of a majority vote as the number of models grows.](/diagrams/ml/ensembles-boosting)

## The catch: correlation

Models trained on the same data tend to make the same mistakes. If the errors have correlation $\rho$, the variance of the average becomes

$$\rho \sigma^2 + \frac{(1 - \rho) \sigma^2}{n}$$

The second part shrinks as you add models, but the first part never does. With $\rho = 0.5$, no number of models can push the variance below half of a single model's. The whole art of ensembles is making members that disagree.

## Bagging and random forests

**Bagging** (short for bootstrap aggregating) makes disagreement by giving each model different data. Each model trains on a **bootstrap sample**: $n$ examples drawn from the training set **with replacement**, so some examples appear twice and others not at all. Then the models' predictions are averaged, or they vote.

A **random forest** is bagging with decision trees, plus one more source of variety: at every split, each tree may only choose among a random subset of the features. Without that, every tree would split first on the same strongest feature and look alike. Forcing variety lowers the correlation $\rho$, and lower correlation means a bigger payoff from averaging.

## Boosting

Boosting attacks the other part of the error. Its members are usually **weak**: shallow trees that are each a bit better than guessing. But each new member is trained to fix what the ensemble so far still gets wrong.

**Gradient boosting** does this directly. For squared error, it fits each new tree to the **residuals**, the gaps between the targets and the current predictions, then adds a fraction of that tree's output.

**Worked example.** A house is worth 10 (in hundreds of thousands). The ensemble starts by predicting the average price, 6. The residual is $10 - 6 = 4$. Suppose the first tree predicts that residual exactly. With a **learning rate** of 0.5, the ensemble adds half of it:

$$6 + 0.5 \times 4 = 8$$

The new residual is 2. The next tree adds $0.5 \times 2 = 1$, giving 9, then 9.5, closing half the remaining gap each round.

Why not add the whole correction at once? The trees are fit to noisy training data. Taking small steps, called **shrinkage**, and using many trees generalizes better than a few big jumps. Libraries like XGBoost, LightGBM, and CatBoost are fast, carefully tuned versions of gradient boosting, and they win many competitions on table-shaped data.

In the worked example, what is the prediction after the fourth round?

<details class="check"><summary>Show the answer</summary>

After the third round it was 9.5, leaving a residual of 0.5. Adding $0.5 \times 0.5 = 0.25$ gives 9.75.

</details>

## Stacking

**Stacking** trains a small "meta-model" to combine the predictions of several different models, such as a forest, a boosted model, and a neural network. The meta-model must learn from predictions made on data the base models didn't train on, usually using cross-validation, or it will learn to trust whichever model memorized the training set best.

<section data-box="deeper">

## Going deeper

### What bootstrap samples leave out

In a bootstrap sample of size $n$, the chance that one particular example is never picked is $\left(1 - \frac{1}{n}\right)^n$. For $n = 4$, that's $\left(\frac{3}{4}\right)^4 = \frac{81}{256} \approx 0.32$. As $n$ grows, it approaches $\frac{1}{e} \approx 0.37$. So each tree in a random forest never sees about 37% of the training data. Those left-out examples are called **out-of-bag**, and scoring each example using only the trees that didn't train on it gives a free validation estimate.

### Boosting as gradient descent

Why is it called *gradient* boosting? For squared error $L = \frac{1}{2}(y - \hat{y})^2$, the negative gradient with respect to the prediction is $y - \hat{y}$, the residual. So fitting a tree to the residuals is taking a gradient descent step, but in the space of functions instead of weights. Swap in a different loss, such as absolute error or log loss for classification, and the trees are fit to that loss's negative gradient instead. That's how one method handles regression, classification, and ranking.

### Bias, variance, and which ensemble to use

- **Bagging** uses strong, deep trees that have low bias but high variance, and averages away the variance. Adding more trees never makes a forest overfit. It only stops helping.
- **Boosting** uses weak, shallow trees with high bias, and adds them up to remove bias. Too many rounds do overfit, so it needs early stopping on validation data.

This is also why boosting is more sensitive to settings, such as the learning rate, tree depth, and number of rounds, while random forests work well with almost no tuning.

### Costs

An ensemble of 500 trees costs 500 times as much to run as one tree. For a website that must answer in milliseconds, or a phone app, that matters. Common compromises are fewer, smaller trees, or **distillation**, training a single small model to imitate the ensemble's predictions.

Three independent models are each right with probability 0.9. What is the chance the majority vote is right?

<details class="check"><summary>Show the answer</summary>

$3 \times 0.9^2 \times 0.1 + 0.9^3 = 0.243 + 0.729 = 0.972$.

</details>

</section>

<section data-box="traps">

## Common traps

**Averaging copies.** Five copies of the same model, trained the same way on the same data, make the same mistakes. An ensemble needs variety.

**Boosting forever.** Unlike a random forest, a boosted model can overfit as rounds are added. Watch the validation error and stop early.

**Stacking on training predictions.** A meta-model trained on the base models' predictions for their own training data learns to trust overfitting. Use out-of-fold predictions.

</section>

<section data-box="connections">

## Connections

Decision trees and the first look at forests are in [Classical Algorithms](/ml/classical-algorithms/). The variance being reduced is the one from [Overfitting & Regularization](/ml/generalization/), and boosting is a form of [Gradient Descent](/ml/gradient-descent/) in function space.

</section>

<section data-box="summary">

## Remember this

- Averaging $n$ independent models divides the error variance by $n$.
- Correlated models help less: variance $= \rho \sigma^2 + \frac{(1 - \rho)\sigma^2}{n}$.
- Bagging and random forests reduce variance. Boosting reduces bias.
- Gradient boosting fits each new tree to the residuals, scaled by a learning rate.
- About 37% of examples are out-of-bag for each tree, which gives a free validation score.

</section>
