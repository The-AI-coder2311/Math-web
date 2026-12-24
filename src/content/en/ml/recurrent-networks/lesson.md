---
title: Networks With Memory
summary: Learn how recurrent networks read sequences one step at a time with a hidden state, why plain RNNs forget, how LSTM and GRU gates fix it, and where recurrent models still beat transformers.
minutes: 16
---

Read this sentence one word at a time, and notice what your brain does. By the end, you remember the subject, the tone, and roughly what was said, even though you only ever looked at one word at a time. You carried a running summary. A **recurrent neural network (RNN)** works the same way: it reads a sequence step by step and keeps a **hidden state**, a vector that summarizes everything seen so far.

> **The big idea:** An RNN applies the **same** small network at every time step, feeding it the new input and its own previous hidden state. That shared memory lets it handle sequences of any length. But information and gradients pass through the same multiplication again and again, so plain RNNs forget quickly. **LSTMs** and **GRUs** add **gates** that let the network decide what to keep, which makes long memories possible.

## The recurrence

At each step $t$, an RNN computes

$$h_t = \tanh(W h_{t-1} + U x_t + b)$$

where $x_t$ is the input, $h_{t-1}$ is the previous hidden state, and $W$, $U$, and $b$ are learned. The same $W$, $U$, and $b$ are used at **every** step, which is called weight sharing over time. The network never needs separate weights for word 1 and word 50, so it can read sequences of any length.

**Worked example.** Strip away the tanh and use single numbers to see the idea: $h_t = 0.5 h_{t-1} + x_t$, starting from $h_0 = 0$, with inputs 2, 0, and 4.

- $h_1 = 0.5 \times 0 + 2 = 2$
- $h_2 = 0.5 \times 2 + 0 = 1$
- $h_3 = 0.5 \times 1 + 4 = 4.5$

Each input's influence halves at every later step. The 2 from step 1 contributes only 0.5 by step 3. That fading is exactly the problem plain RNNs have.

Counting parameters: with inputs of size 3 and a hidden state of size 4, $W$ is $4 \times 4$, $U$ is $4 \times 3$, and $b$ has 4 entries, for $16 + 12 + 4 = 32$ parameters, however long the sequence.

![A chain of five boxes reading the cat sat down now, with each word's share of the memory.](/diagrams/ml/recurrent-networks)

## Training through time

To train an RNN, you **unroll** it: draw one copy of the network per time step, with arrows carrying the hidden state forward. Backpropagation then runs through the whole unrolled chain, which is called **backpropagation through time**. The gradient that reaches step 1 from step 50 has passed through 49 copies of the same weights.

That's where the trouble starts. In the single-number example, each step multiplies the gradient by 0.5, so after 10 steps it's $0.5^{10} \approx 0.001$. If the factor were 1.5 instead, it would grow to $1.5^6 \approx 11.4$ after only 6 steps. With matrices, the largest eigenvalue of $W$ plays the role of that factor. So plain RNNs have **vanishing gradients**, which means they can't learn long-range connections, or **exploding gradients**, which make training blow up. Gradient clipping handles explosions, but vanishing needs a new design.

## The LSTM

The **long short-term memory (LSTM)** network adds a second, protected memory called the **cell state** $c_t$, plus three gates. Each gate is a sigmoid, so its values are between 0 and 1, acting like a dial between "closed" and "open":

- The **forget gate** $f_t$ decides how much of the old cell state to keep.
- The **input gate** $i_t$ decides how much new information $g_t$ to write.
- The **output gate** $o_t$ decides how much of the cell state to show as the hidden state.

The cell state updates by

$$c_t = f_t \cdot c_{t-1} + i_t \cdot g_t$$

**Worked example.** With $f_t = 0.9$, $c_{t-1} = 10$, $i_t = 0.5$, and $g_t = 2$, the new cell state is $0.9 \times 10 + 0.5 \times 2 = 10$.

The key is the plus sign. When the forget gate is near 1, the old memory flows forward almost unchanged, and so does its gradient, instead of being squashed by the same matrix at every step. It's the same trick as the residual connections that let very deep networks train. The network **learns** when to hold on and when to let go.

An LSTM has four sets of weights, one for each gate and one for the new information, so it has 4 times as many parameters as a plain RNN of the same size. The **GRU** (gated recurrent unit) is a slimmer version with two gates and no separate cell state. It often works about as well.

An LSTM has $f_t = 0.5$, $c_{t-1} = 6$, $i_t = 1$, and $g_t = -1$. What is $c_t$?

<details class="check"><summary>Show the answer</summary>

$0.5 \times 6 + 1 \times (-1) = 2$.

</details>

## Shapes of sequence tasks

- **Many-to-one:** read a whole review, output one sentiment.
- **Many-to-many:** label each word in a sentence with its part of speech.
- **Sequence-to-sequence:** an **encoder** RNN reads a sentence into a final hidden state, and a **decoder** RNN writes a translation from it. Squeezing a whole sentence into one vector was a bottleneck, and **attention** was invented to let the decoder look back at every encoder state. That idea grew into the transformer.

A **bidirectional** RNN runs one RNN forward and another backward and combines them, so each position sees both its past and its future. That's great for labeling a finished sentence, and useless for predicting the next word, since the future isn't available yet.

<section data-box="deeper">

## Going deeper

### Teacher forcing

When training a decoder to generate text, each step needs the previous word as input. **Teacher forcing** feeds it the true previous word from the training data, rather than the model's own guess. That makes training fast and stable. The catch, called **exposure bias**, is that at generation time the model must read its own outputs, which may contain mistakes it never practiced recovering from. Gradually mixing in the model's own predictions during training is one fix.

### How long can an LSTM remember?

With the forget gate fixed at $f$ and nothing new written, the cell state shrinks by a factor of $f$ per step. With $f = 0.95$, after 20 steps a memory of 10 has become $10 \times 0.95^{20} \approx 3.6$. With a plain RNN factor of 0.5, it would be about 0.00001. So gates stretch memory from a handful of steps to hundreds, although in practice LSTMs still struggle beyond a few hundred steps.

### RNNs versus transformers

Transformers replaced RNNs for most language tasks for two reasons. First, an RNN must process step 99 before step 100, so it can't use the parallel hardware of a GPU fully during training, while a transformer processes a whole training sequence at once. Second, attention connects distant tokens in one step instead of through a long chain.

But RNNs have a real advantage at prediction time: each new step costs the same small amount and uses a fixed-size memory, the hidden state. A transformer's cost per new token grows with the length of the context. That makes recurrent models attractive for long streams of data on small devices, such as speech on a watch or sensor readings on a machine. Recent research models, often called state-space models, try to combine the parallel training of transformers with the constant memory of RNNs.

A plain RNN multiplies its gradient by 0.8 at every step. Roughly what fraction survives 20 steps?

<details class="check"><summary>Show the answer</summary>

$0.8^{20} \approx 0.012$, about 1%.

</details>

</section>

<section data-box="traps">

## Common traps

**Using a bidirectional model for real-time prediction.** It needs the future, which doesn't exist yet when you're predicting it.

**Ignoring exploding gradients.** RNN training can blow up suddenly on long sequences. Clip the gradients.

**Expecting an LSTM to remember forever.** Gates extend memory a lot, but very long dependencies are still hard. Attention handles them better.

</section>

<section data-box="connections">

## Connections

Repeated multiplication by one matrix is the eigenvalue story from [Vectors, Matrices & Dot Products](/ml/vectors-matrices/), and vanishing gradients and clipping are in [Backpropagation & Training Deep Networks](/ml/backpropagation/). Attention and transformers, which grew out of RNNs, are in [Attention & Transformers](/ml/transformers/).

</section>

<section data-box="summary">

## Remember this

- RNN: $h_t = \tanh(W h_{t-1} + U x_t + b)$, with the same weights at every step.
- Backpropagation through time multiplies by the same weights again and again, so gradients vanish or explode.
- LSTM cell: $c_t = f_t \cdot c_{t-1} + i_t \cdot g_t$. Gates are sigmoids that decide what to keep and write.
- Bidirectional RNNs see the future, so they can't predict it.
- RNNs train slowly but run cheaply, step by step, with fixed memory.

</section>
