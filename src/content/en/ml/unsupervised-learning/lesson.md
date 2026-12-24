---
title: Finding Structure Without Answers
summary: Learn how clustering and dimensionality reduction find patterns in unlabeled data, from k-means, Gaussian mixtures, and DBSCAN to PCA, autoencoders, and anomaly detection, and how to judge results when there are no right answers.
minutes: 17
---

A music app has listening data for ten million people and no labels at all. Nobody has said who is a "jazz fan" or a "workout listener." Yet the app wants to group similar listeners, compress each person's habits into a few numbers, and notice when an account behaves strangely, which might mean it's been hacked. All of this is **unsupervised learning**: finding structure in data that comes without answers.

> **The big idea:** Unsupervised learning finds patterns in unlabeled data. **Clustering** groups similar examples. **Dimensionality reduction** squeezes many features into a few while keeping the important variation. **Anomaly detection** flags examples unlike the rest. With no labels, every method relies on an assumption about what "similar" or "important" means, so judging results takes care.

## K-means, more carefully

K-means picks $K$ centers and repeats two steps: assign each point to its nearest center, then move each center to the mean of its points. Each round lowers the **inertia**, the total squared distance from points to their centers.

**Worked example.** One cluster holds 1 and 3, with center 2. Another holds 8 and 10, with center 9. The inertia is

$$1^2 + 1^2 + 1^2 + 1^2 = 4$$

K-means can get stuck in a poor arrangement depending on where the centers start. **K-means++** picks starting centers spread far apart, which helps a lot, and running k-means several times and keeping the lowest inertia helps more.

![Fourteen points in three colors, each joined to the square center of its cluster.](/diagrams/ml/unsupervised-learning)

## Gaussian mixture models

K-means makes **hard** assignments: each point belongs to exactly one cluster. A **Gaussian mixture model (GMM)** imagines the data as coming from several bell-shaped clouds, each with its own center, spread, and orientation, and makes **soft** assignments: a point might be 75% cluster A and 25% cluster B. It's trained with the **expectation-maximization (EM)** algorithm, which alternates between estimating each point's membership shares and updating each cloud from those shares, much like k-means with probabilities.

**Worked example.** Two clusters are equally common. At some point, cluster A's density is 0.3 and cluster B's is 0.1. The point's share for A, called its **responsibility**, is

$$\frac{0.3}{0.3 + 0.1} = \frac{3}{4}$$

GMMs can model stretched, tilted clusters, and their probabilities say how sure each assignment is.

## DBSCAN and hierarchical clustering

**DBSCAN** grows clusters from dense regions. A point with at least a minimum number of neighbors within distance $\epsilon$ is a **core point**, and clusters are chains of core points close to each other. Points in sparse regions are labeled **noise**. DBSCAN finds clusters of any shape, doesn't need $K$, and flags outliers, but it struggles when different clusters have very different densities.

**Hierarchical clustering** starts with each point as its own cluster and repeatedly merges the two closest clusters. The full history of merges forms a tree, called a **dendrogram**, so you can choose how many clusters you want afterward by cutting the tree at some height.

## Judging clusters without labels

The **silhouette score** checks whether each point sits closer to its own cluster than to the next nearest one. For a point, let $a$ be its average distance to points in its own cluster and $b$ its average distance to points in the nearest other cluster:

$$s = \frac{b - a}{\max(a, b)}$$

A value near 1 means well placed, near 0 means on a border, and negative means probably in the wrong cluster. With $a = 2$ and $b = 6$, $s = \frac{4}{6} = \frac{2}{3}$.

Scores help, but the real test is usefulness: do the clusters lead to better decisions, and do people who know the domain recognize them?

A point's average distance to its own cluster is 1, and to the nearest other cluster is 4. What is its silhouette value?

<details class="check"><summary>Show the answer</summary>

$\frac{4 - 1}{4} = \frac{3}{4}$, so it's well placed.

</details>

## Dimensionality reduction

**PCA** finds the directions along which the data varies most. Mathematically, it centers the data, computes the **covariance matrix**, which records how each pair of features varies together, and takes that matrix's eigenvectors. Each eigenvalue is the variance along its direction, so the share of variance a component keeps is its eigenvalue divided by the total. If the eigenvalues are 6, 2.5, 1, and 0.5, the first two keep $\frac{8.5}{10}$, or 85%.

PCA can only find flat directions. An **autoencoder** is a neural network trained to squeeze its input through a small middle layer and rebuild it. Its middle layer is a learned, curved compression, which can capture structure PCA misses, at the cost of more data and training.

**t-SNE** and **UMAP** are for looking at data in 2 dimensions. They try to keep neighbors near each other, but they stretch and shrink space freely, so the sizes of clusters and the distances between them on the plot don't mean much.

<section data-box="deeper">

## Going deeper

### Anomaly detection

Anomalies are rare examples unlike the rest: a fraudulent purchase, a failing machine, a hacked account. Approaches include:

- **Statistical rules:** flag values far from the mean. With mean 50 and standard deviation 4, the value 62 has $z = \frac{62 - 50}{4} = 3$, three standard deviations out.
- **Density:** fit a model like a GMM and flag points in low-density regions.
- **Isolation forest:** build random trees that split the data at random. Unusual points get isolated in very few splits, so a short path means "anomaly."
- **Reconstruction error:** train an autoencoder on normal data. It rebuilds normal examples well and unusual ones badly, so a large error is a warning sign.

One caution: "unusual" isn't the same as "bad." A new, common type of fraud may not look unusual at all, and many harmless events are rare. Anomaly detectors find candidates for people to review.

### The curse of dimensionality for clustering

Clustering depends on distances, and in hundreds of dimensions distances become nearly all alike. Reducing dimensions first, with PCA or an autoencoder, and choosing features that matter for the question, usually gives much better clusters.

### Unsupervised learning inside deep learning

*Understanding Deep Learning* treats unsupervised learning as the home of generative models, which learn the whole distribution of the data. Self-supervised pretraining, the method behind large language models, is the most successful modern form of learning without human labels: the data provides its own prediction tasks.

The data's PCA eigenvalues are 5, 3, 1.5, and 0.5. How many components do you need to keep at least 90% of the variance?

<details class="check"><summary>Show the answer</summary>

The total is 10. One component keeps 50%, two keep 80%, and three keep 95%, so you need 3.

</details>

</section>

<section data-box="traps">

## Common traps

**Clustering unscaled features.** Distances are dominated by whichever feature has the largest numbers.

**Choosing K by inertia alone.** Inertia always falls as K grows, reaching zero when every point is its own cluster. Look for an elbow, check silhouette scores, and ask whether the clusters are useful.

**Reading t-SNE plots like maps.** Gaps and cluster sizes on a t-SNE plot can be misleading. Confirm patterns with other methods.

</section>

<section data-box="connections">

## Connections

K-means, PCA, and DBSCAN first appear in [Classical Algorithms](/ml/classical-algorithms/), and eigenvectors in [Vectors, Matrices & Dot Products](/ml/vectors-matrices/). Autoencoders lead to [Generative Models](/ml/generative-models/), and learned representations to [Embeddings & Representation Learning](/ml/embeddings/).

</section>

<section data-box="summary">

## Remember this

- K-means: hard assignments, round clusters, minimizes inertia. Use k-means++ starts.
- GMMs: soft assignments to bell-shaped clouds, trained with EM.
- DBSCAN: dense regions of any shape, plus noise. Hierarchical: a tree of merges.
- Silhouette $= \frac{b - a}{\max(a, b)}$, from $-1$ to 1, higher is better.
- PCA keeps the highest-variance directions. Autoencoders learn curved compressions.

</section>
