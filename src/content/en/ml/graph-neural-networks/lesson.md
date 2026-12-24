---
title: Learning From Connections
summary: Learn how graph neural networks pass messages between connected nodes to make predictions about molecules, social networks, and maps, and why aggregation, depth, and oversmoothing matter.
minutes: 16
---

A molecule is a set of atoms joined by bonds. A social network is people joined by friendships. A road map is intersections joined by streets. None of these fit neatly into a grid like an image or a line like a sentence, and the order you list the atoms or people in is arbitrary. **Graph neural networks (GNNs)** are built for this kind of data. They learn by letting each node gather information from its neighbors.

> **The big idea:** A GNN updates each node's vector by **passing messages** along the edges: each node collects its neighbors' vectors, combines them with an order-free operation such as a sum or a mean, and mixes the result with its own vector. Stacking $k$ such layers lets information travel $k$ edges. Because the combination ignores order, the GNN gives the same answer however the nodes are numbered.

## Describing a graph with numbers

A graph has **nodes** and **edges**. For computation, it's stored as:

- **Node features:** one vector per node, such as an atom's type and charge, or a user's age and interests.
- An **adjacency matrix** $A$: entry $A_{ij}$ is 1 if nodes $i$ and $j$ are connected and 0 otherwise. For an undirected graph, each edge appears twice, once in each direction, so a graph with 5 edges has 10 ones in its adjacency matrix.
- Optional **edge features**, such as a bond's type or a road's length.

Graph tasks come in three shapes:

- **Node-level:** predict something about each node, such as whether an account is fake.
- **Edge-level:** predict whether two nodes should be connected, such as "will these users become friends?"
- **Graph-level:** predict something about the whole graph, such as whether a molecule is toxic.

## Message passing

One GNN layer updates each node $v$ in three steps:

1. **Gather** the vectors of $v$'s neighbors.
2. **Aggregate** them with a sum, mean, or maximum. These don't care about order, which matters because a node's neighbors have no natural order.
3. **Update:** combine the aggregate with $v$'s own vector using learned weights and an activation, for example $h_v' = \text{ReLU}(W \cdot \text{aggregate} + B h_v)$.

The same weights are used at every node, like a convolution filter sliding over an image. In fact, an image is a special graph where each pixel is connected to its neighbors in a grid, and a convolution is a kind of message passing with a fixed neighborhood shape.

**Worked example.** Take a path of three nodes, A–B–C, with one feature each: A is 1, B is 2, and C is 6. Using a mean over each node and its neighbors:

- A averages itself and B: $(1 + 2) \div 2 = 1.5$
- B averages A, itself, and C: $(1 + 2 + 6) \div 3 = 3$
- C averages B and itself: $(2 + 6) \div 2 = 4$

After one layer, every node knows something about its immediate neighborhood.

## Depth and reach

After one layer, a node has heard from nodes 1 edge away. After two layers, its neighbors have already heard from **their** neighbors, so it has information from 2 edges away. A $k$-layer GNN has a **receptive field** of $k$ hops, the graph version of a CNN's receptive field.

That suggests making GNNs deep, but there's a catch. Each layer averages neighbors together, and repeated averaging smooths everything out. After many layers, all nodes in a connected region end up with nearly identical vectors, a failure called **oversmoothing**. That's why many GNNs use only 2 to 4 layers, often with residual connections or other tricks to preserve each node's own information.

In the A–B–C example, using a sum over neighbors only, not including the node itself, what does B get?

<details class="check"><summary>Show the answer</summary>

B's neighbors are A and C, so the sum is $1 + 6 = 7$.

</details>

![A graph of seven nodes, A to G, with the nodes whose information has reached A highlighted.](/diagrams/ml/graph-neural-networks)

## Graph-level predictions

For a whole-graph task, the node vectors from the last layer are combined into one vector with a **readout**, such as their sum or mean, which again ignores order. A small network then predicts from that vector. To predict whether a molecule is toxic, a GNN passes messages between atoms for a few layers, sums the atoms' vectors, and classifies the result.

<section data-box="deeper">

## Going deeper

### Graph convolutional networks

A popular layer, the **graph convolutional network (GCN)**, writes message passing as matrices:

$$H' = \sigma(\hat{A} H W)$$

$H$ holds every node's vector as a row, $W$ is a learned weight matrix, and $\hat{A}$ is the adjacency matrix with self-loops added and each entry scaled by $\frac{1}{\sqrt{d_i d_j}}$, where $d_i$ and $d_j$ are the two nodes' degrees counting the self-loop. That scaling stops high-degree nodes, which have many neighbors, from producing huge sums. For two connected nodes with degrees 2 and 3, the entry is $\frac{1}{\sqrt{6}} \approx 0.41$.

### Why order-free aggregation is essential

The same molecule can be written with its atoms in any order. A network that takes the flattened adjacency matrix as a plain input vector would give different answers for different orderings of the same molecule, and it would need a fixed number of nodes. Sums, means, and maximums give the same result for any order, so GNN layers are **equivariant**: reorder the nodes, and the outputs reorder the same way. The readout then makes the final graph prediction **invariant**: it doesn't change at all.

The choice of aggregation matters. A **sum** keeps track of how many neighbors there are, which helps count structures like rings in a molecule. A **mean** is more stable when degrees vary a lot, such as in social networks where some accounts have millions of followers.

### Transductive and inductive learning

*Understanding Deep Learning* distinguishes two settings. In **transductive** learning, the whole graph, including the unlabeled nodes you want to predict, is available during training, as in labeling papers in one fixed citation network. In **inductive** learning, the model must handle nodes or whole graphs it has never seen, such as brand-new molecules or users who join tomorrow. Message passing with shared weights works in both, but methods that learn a separate vector for each node only work transductively.

### Where GNNs are used

GNNs predict properties of molecules and materials for drug and battery research, estimate travel times on road networks, recommend items by treating users and products as a graph, detect fraud rings in payment networks, and power physics simulations where particles interact with their neighbors.

A graph-level readout sums three node vectors: 2, 4, and 9. What is the result?

<details class="check"><summary>Show the answer</summary>

$2 + 4 + 9 = 15$. A mean readout would give 5.

</details>

</section>

<section data-box="traps">

## Common traps

**Flattening the adjacency matrix into a normal network.** The answer then depends on how the nodes are numbered, and the graph size is fixed.

**Stacking too many layers.** Past a few layers, repeated averaging can make every node look the same.

**Assuming neighbors are alike.** In some graphs, such as fraudsters linking to ordinary users, connected nodes are often different, and plain averaging hides the signal.

</section>

<section data-box="connections">

## Connections

Adjacency matrices and matrix products come from [Vectors, Matrices & Dot Products](/ml/vectors-matrices/). Weight sharing and receptive fields mirror [Convolutional Networks](/ml/convolutional-networks/), and attention-based graph layers relate to [Attention & Transformers](/ml/transformers/).

</section>

<section data-box="summary">

## Remember this

- A graph has node features, an adjacency matrix, and sometimes edge features.
- Message passing: gather neighbors, aggregate with an order-free sum, mean, or max, then update.
- $k$ layers let information travel $k$ edges. Too many layers cause oversmoothing.
- A readout, such as a sum or mean, turns node vectors into one graph vector.
- GNNs give the same answer however the nodes are numbered.

</section>
