---
title: Trustworthy Models
summary: Learn how to explain a model's predictions with permutation importance, Shapley values, and counterfactuals, how to measure fairness across groups, and how adversarial examples, uncertainty, and distribution shift test whether a model can be trusted.
minutes: 18
---

A bank's model denies someone a loan. They ask why, and the bank says, "The model said so." That answer isn't good enough for the applicant, the regulator, or the engineers who need to know whether the model is right for the right reasons. As machine learning makes decisions about loans, jobs, medical care, and parole, accuracy alone isn't enough. A model also has to be **explainable**, **fair**, and **robust**.

> **The big idea:** Trustworthy machine learning asks three questions beyond accuracy. **Why** did the model decide this? Explanation tools assign credit to features. Is it **fair**? Fairness metrics compare outcomes and errors across groups, and different definitions can conflict. Is it **robust**? Adversarial examples, uncertainty, and distribution shift reveal where a model breaks.

## Explaining predictions

**Global** explanations describe a model overall: which features matter most across all its predictions. **Local** explanations describe one prediction: why this applicant was denied.

**Permutation importance** is a simple global method. Measure the model's accuracy, then shuffle one feature's column so it no longer lines up with the right rows, and measure again. If accuracy falls from 0.90 to 0.72, that feature's importance is $0.90 - 0.72 = 0.18$. Shuffling an unimportant feature barely changes anything.

**Shapley values**, from game theory, split one prediction among the features fairly. Picture features joining a team one at a time. Each feature's value is its average **marginal contribution**: how much the prediction changes when it joins, averaged over every possible joining order.

**Worked example.** A model has two features. With neither, it predicts 0. With only feature 1, it predicts 4. With only feature 2, it predicts 2. With both, it predicts 10.

- If feature 1 joins first, it adds $4 - 0 = 4$. If it joins second, it adds $10 - 2 = 8$. Its Shapley value is the average, 6.
- If feature 2 joins first, it adds 2. If second, it adds $10 - 4 = 6$. Its Shapley value is 4.

The values add up to $6 + 4 = 10$, the full prediction. That adding-up property is what makes Shapley values popular, through a tool called **SHAP**. **LIME** takes a different route: it fits a small, simple model around one prediction to see which features matter nearby. For images, **saliency maps** and **Grad-CAM** highlight the pixels that most influenced a prediction.

A **counterfactual explanation** answers a practical question: what would need to change for a different outcome? "If your income were \$5,000 higher, the loan would have been approved." It's often the most useful explanation for the person affected.

![A bar for feature 1 worth 6 and a bar for feature 2 worth 4, adding up to a prediction of 10.](/diagrams/ml/interpretability-fairness)

## Measuring fairness

Fairness has several mathematical definitions, and they capture different ideas:

- **Demographic parity:** each group receives positive outcomes at the same rate. If 60 of 100 applicants from group A are approved and 30 of 100 from group B, the rates are 0.6 and 0.3, and their ratio is $\frac{0.3}{0.6} = 0.5$.
- **Equal opportunity:** among people who truly qualify, each group is approved at the same rate, meaning equal true positive rates, or recall. If 45 of 50 qualified people in group A are approved but only 30 of 50 in group B, the rates are 0.9 and 0.6, a gap of 0.3.
- **Calibration within groups:** a predicted risk of 70% means 70% for every group.

When groups have different base rates, a famous result shows that a model generally **cannot** satisfy all of these at once. So fairness isn't a box to tick. It's a choice about which errors are most harmful, and that choice involves values, law, and the people affected, not only math.

Removing a protected attribute, such as race or gender, doesn't remove bias. Other features, such as zip code or shopping history, can act as **proxies**.

In the Shapley example, suppose the model with both features predicts 12 instead of 10. What is feature 1's Shapley value?

<details class="check"><summary>Show the answer</summary>

Joining first adds 4, and joining second adds $12 - 2 = 10$. The average is 7. Feature 2 gets 5, and $7 + 5 = 12$.

</details>

## Robustness

An **adversarial example** is an input changed slightly, often invisibly to people, in a way chosen to fool the model. One classic method, the **fast gradient sign method**, nudges each input value a tiny step $\epsilon$ in the direction that increases the loss:

$$x' = x + \epsilon \cdot \text{sign}(\nabla_x L)$$

For an input $(0.5, 0.2)$ whose loss gradient is $(3, -1)$, with $\epsilon = 0.01$, the attack produces $(0.51, 0.19)$. Changes that small can flip a confident prediction. **Adversarial training**, which adds such examples to the training data, makes models more robust, though usually at some cost in accuracy.

<section data-box="deeper">

## Going deeper

### Knowing what you don't know

A model should be less confident on inputs unlike its training data, but networks often stay confident anyway. Two practical ways to estimate uncertainty:

- **Ensembles:** train several models with different random starts. If they predict 0.9, 0.2, and 0.7 for the same input, their average is 0.6, but their disagreement is a warning sign.
- **Monte Carlo dropout:** keep dropout switched on at prediction time and run the model many times. The spread of the answers acts as an uncertainty estimate.

A system can then **abstain**, handing uncertain cases to a person.

### Distribution shift

Models assume the future looks like the training data, and it often doesn't. **Covariate shift** means the inputs change, such as a new camera or a new hospital. **Label shift** means the share of each class changes, such as more fraud during the holidays. **Concept drift** means the relationship itself changes, such as words taking on new meanings. **Out-of-distribution detection** tries to flag inputs unlike anything seen in training before the model makes a confident mistake.

### Explanations can mislead

Explanation tools are themselves models of the model, with assumptions. Permutation importance can be misleading when features are correlated, since shuffling one creates unrealistic combinations. Saliency maps can look plausible even for a randomly initialized network. Treat explanations as evidence to investigate, not as proof of what the model "thinks." **Mechanistic interpretability** goes further, reverse-engineering the actual circuits inside a network, but it's still early research.

### Responsibility

*Understanding Deep Learning* closes with a chapter on ethics, arguing that the people who build these systems share responsibility for their effects. Documentation such as **model cards** and **datasheets for datasets**, audits across groups, ways for people to contest decisions, and honest reporting of limitations are practical steps. **AI alignment**, making powerful systems reliably do what people intend, is the same concern at larger scale.

Three models predict 0.8, 0.8, and 0.2 for one input. What is the ensemble's average, and should you trust it?

<details class="check"><summary>Show the answer</summary>

The average is $\frac{1.8}{3} = 0.6$. But one model strongly disagrees, so the input may be unusual, and it's a good candidate for human review.

</details>

</section>

<section data-box="traps">

## Common traps

**Dropping the sensitive column and calling it fair.** Proxies carry the same information. Measure outcomes by group instead.

**Trusting one fairness number.** Different definitions can disagree. Report several, and decide which harms matter most.

**Treating an explanation as the truth.** Explanations are approximations, and they can be wrong or misleading, especially with correlated features.

</section>

<section data-box="connections">

## Connections

Fairness metrics build on precision and recall from [Measuring Performance](/ml/evaluation-metrics/), and adversarial examples use the input gradients from [Backpropagation](/ml/backpropagation/). Bias in learned representations appears in [Embeddings & Representation Learning](/ml/embeddings/).

</section>

<section data-box="summary">

## Remember this

- Permutation importance: the accuracy drop when one feature is shuffled.
- Shapley values: average marginal contributions, which add up to the prediction.
- Demographic parity compares approval rates. Equal opportunity compares true positive rates. They can conflict.
- Adversarial examples: tiny, targeted input changes that fool a model.
- Use ensembles or dropout to estimate uncertainty, and watch for distribution shift.

</section>
