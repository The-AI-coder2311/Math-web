---
title: The Puzzle of Deep Learning
summary: Explore why huge neural networks train so easily and generalize so well when classical theory says they shouldn't, through overparameterization, implicit regularization, double descent, lottery tickets, and scaling laws, and what remains unknown.
minutes: 17
---

By the rules of classical statistics, modern deep learning shouldn't work. Image networks often have more parameters than training images. Their loss surfaces aren't convex, so training could get stuck anywhere. They can memorize completely random labels. Any one of these facts would make a statistician of the 1990s predict disaster: overfitting, failed training, or both. Yet the same networks recognize speech, translate languages, and fold proteins. *Understanding Deep Learning* devotes a whole chapter to this mystery, and admits that it isn't fully solved.

> **The big idea:** Deep networks succeed for several reasons working together. **Overparameterization** makes the loss easy to minimize. Gradient descent has an **implicit bias** toward simple, smooth solutions. Network architectures build in useful assumptions about real data, which has strong structure. None of these alone is a complete explanation, and understanding deep learning is still an active research question.

## Puzzle 1: why is training so easy?

Fitting a network means minimizing a non-convex loss over millions of weights, which sounds hopeless. But in practice, large networks reach near-zero training loss reliably, from almost any random start.

Part of the answer is **overparameterization**. When a network has far more parameters than training examples, there are enormous families of weights that fit the data perfectly, connected by low paths through weight space. Gradient descent rarely gets trapped, because from almost anywhere there's a way down. Small networks, with fewer ways to fit the data, are actually **harder** to train. Good initialization, residual connections, and normalization layers smooth the landscape further.

For a sense of scale, a classic image network has about 25 million parameters and was trained on about 1.25 million images, a ratio of $25000000 \div 1250000 = 20$ parameters per image.

## Puzzle 2: why don't huge networks overfit?

The classical **bias-variance** story says that a model flexible enough to fit noise will fit noise, and do badly on new data. Experiments show that deep networks **can** fit pure noise: train on images with randomly shuffled labels, and they reach 100% training accuracy by memorizing. So their good behavior on real data can't come from being unable to memorize.

Several ideas help explain it:

- **Implicit regularization.** Among the countless weight settings that fit the training data, gradient descent tends to find particular ones: smooth functions with small weights, which behave sensibly between training points. Nobody adds a penalty for this. It comes from the optimizer itself, its small random start, and the noise in mini-batches.
- **Flat minima.** Noisy training tends to settle in wide valleys, which are less sensitive to the small differences between training and test data.
- **Learning structure first.** On real data, networks fit the genuine patterns early in training and only memorize noise later. With random labels, there are no patterns, so fitting takes much longer.
- **Inductive bias of architectures.** Convolutions assume local patterns that repeat across an image, and transformers assume relationships between tokens matter. These assumptions match real data.
- **The structure of data.** The **manifold hypothesis** says that real data, such as photos of faces, lies near a much lower-dimensional surface inside the huge space of all possible pixel grids. A network only has to learn the shape of that surface, not the whole space.

## Double descent

Classical theory predicts a U-shaped curve: as models grow, test error falls, then rises as overfitting sets in. Modern experiments show something stranger. Test error rises toward a peak near the **interpolation threshold**, the size at which the model can first fit every training example exactly, and then **falls again** as the model keeps growing. This is **double descent**.

For a polynomial fit to 12 points, the threshold is 12 coefficients, a polynomial of degree 11. Right at the threshold, there's exactly one way to fit the data, and it swings wildly between points. Far past it, there are many ways, and the implicit bias toward smooth solutions picks a gentle one.

A polynomial is fit to 8 data points. At what degree does it first pass through every point exactly?

<details class="check"><summary>Show the answer</summary>

Degree 7, which has 8 coefficients, one per data point.

</details>

![A curve of test error that falls, rises to a peak at one parameter per example, and then falls again.](/diagrams/ml/why-deep-learning-works)

## Do we need all those parameters?

After training, many networks can lose most of their weights with little loss in accuracy. **Pruning** the 90% of weights with the smallest values from a 10-million-weight network leaves 1 million, and the accuracy often barely changes. **Distillation** trains a small network to imitate a large one, often matching most of its accuracy.

So why not train the small network directly? Usually it does worse. The **lottery ticket hypothesis** offers an explanation: a big, randomly initialized network contains many small subnetworks, and training finds one that happens to start in a good place. Making the network bigger buys more lottery tickets. Remarkably, researchers found that such a winning subnetwork, reset to its **original** starting values, can be trained on its own to nearly full accuracy, but only if you know which weights to keep, which requires training the big network first.

<section data-box="deeper">

## Going deeper

### Why depth?

A network with one hidden layer can approximate any function, but sometimes only with an enormous number of units. Depth helps because layers compose. With ReLU networks, each layer can fold the input space, so the number of linear pieces can double with each layer. Ten layers that each double the count give $2^{10} = 1024$ pieces, while a single hidden layer needs about 1,023 units to make that many. Real data seems to have this layered, compositional structure: edges form textures, textures form parts, and parts form objects.

### Scaling laws

A striking empirical finding is that, for large language and image models, test loss falls smoothly and predictably as models, data, and computing grow, following a **power law**:

$$L \propto N^{-\alpha}$$

where $N$ is the number of parameters and $\alpha$ is a small number found by experiment. With $\alpha = 0.1$, doubling $N$ multiplies the loss by $2^{-0.1} \approx 0.93$, a 7% improvement. To halve the loss would take $2^{10} = 1024$ times more parameters. Such laws let teams predict the benefit of a bigger model before spending months training it. But they're observations, not theorems: they hold over the ranges tested and require data to grow along with the model.

### What is still unknown

Researchers still lack a theory that predicts, from first principles, how well a given network will generalize on a given task. Bounds from classical learning theory are usually far too loose to be useful for deep networks. Which properties of data make deep learning work, why some architectures beat others, and exactly what implicit bias each optimizer has are all open questions. *Understanding Deep Learning* ends its chapter on the topic by noting that the field's practical success has run well ahead of its theory.

With $L \propto N^{-0.1}$, by what factor does the loss change when the model becomes 4 times larger?

<details class="check"><summary>Show the answer</summary>

$4^{-0.1} = 2^{-0.2} \approx 0.87$, so the loss falls by about 13%.

</details>

</section>

<section data-box="traps">

## Common traps

**Assuming more parameters than data means overfitting.** For modern networks with good training practices, that classical rule often fails. Test it with validation data.

**Treating scaling laws as guarantees.** They're patterns observed over a range of sizes, and they assume data and computing grow too.

**Thinking the puzzle is solved.** Each explanation covers part of the story. Be wary of anyone who claims a complete answer.

</section>

<section data-box="connections">

## Connections

This topic draws together [Overfitting & Regularization](/ml/generalization/), [Loss Landscapes & Optimization](/ml/optimization-landscape/), and [Neural Networks](/ml/neural-networks/). Scaling laws shape [Large Language Models in Practice](/ml/llms-in-practice/).

</section>

<section data-box="summary">

## Remember this

- Overparameterization makes huge networks easier to train, not harder.
- Networks can memorize random labels, so their generalization comes from implicit bias, architecture, and the structure of real data.
- Double descent: test error can fall again after the interpolation threshold.
- Pruning and lottery tickets show trained networks have far more weights than they need.
- Scaling laws, $L \propto N^{-\alpha}$, predict gains from size but are observations, not proofs.

</section>
