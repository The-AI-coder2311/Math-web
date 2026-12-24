---
title: Meaning as Geometry
summary: Learn how models turn words, images, and items into vectors where closeness means similarity, how word2vec and contrastive learning create them, and how pretrained representations power search and transfer learning.
minutes: 16
---

How would you explain to a computer that "puppy" is closer to "dog" than to "carburetor"? You can't list every relationship by hand. Instead, models learn to place each word, image, song, or product at a point in a space with hundreds of dimensions, so that similar things land near each other. These points are **embeddings**, and learning good ones, called **representation learning**, is behind search engines, recommendations, translation, and large language models.

> **The big idea:** An **embedding** is a learned vector that represents something so that **geometry carries meaning**: similar things are close, and directions can encode relationships. Embeddings are learned from a prediction task, such as guessing a word's neighbors or matching two views of the same photo, and a good representation learned on one task can be **reused** for many others.

## From IDs to vectors

A vocabulary of 50,000 words starts as 50,000 IDs. An **embedding table** gives each ID a row of, say, 300 numbers, which is $50000 \times 300 = 15000000$ learned parameters. Looking up a word's row is the same as multiplying a one-hot vector by the table, but much faster. At first the rows are random. Training moves them so that they're useful for the task.

## Learning word vectors from context

"You shall know a word by the company it keeps." This idea, the **distributional hypothesis**, says words used in similar contexts have similar meanings. "Tea" and "coffee" both appear near "cup," "hot," and "drink."

**Word2vec** turns that into training. Its skip-gram version takes each word and tries to predict the words around it. To do that well, words with similar neighbors need similar vectors. Nobody labels anything: the text provides its own training signal, which makes this an early example of self-supervised learning.

The resulting spaces have striking structure. Directions can line up with relationships, so vector arithmetic sometimes completes analogies. In a tiny 2-dimensional example, suppose "king" is $(3, 5)$, "man" is $(2, 1)$, and "woman" is $(2, 3)$. Then

$$\text{king} - \text{man} + \text{woman} = (3, 7)$$

and if "queen" sits near $(3, 7)$, the analogy works. Real embeddings show this only roughly, and such tricks are better seen as a hint of structure than a reliable rule.

## Measuring similarity

Embeddings are compared with **cosine similarity**, the dot product divided by both lengths, which looks only at direction. $(1, 2)$ and $(2, 4)$ have cosine similarity 1, since they point the same way, even though one is twice as long. **Vector search** finds the stored embeddings most similar to a query. With millions of items, exact search is slow, so systems use **approximate nearest-neighbor** methods that are nearly as accurate and far faster.

![Two arrows from the same point with an angle between them, above a scale from negative 1 to 1.](/diagrams/ml/embeddings)

## Contrastive learning

Modern representation learning often uses a **contrastive** objective: pull matching pairs together and push non-matching pairs apart.

- In **SimCLR**, a "matching pair" is two randomly altered versions of the same photo, such as cropped, recolored, or flipped. The model learns what stays the same under those changes, which is what the photo shows.
- In **CLIP**, a matching pair is an image and its caption. An image encoder and a text encoder are trained so that each image lands near its own caption and far from other captions.

The usual loss treats this like classification. For each item, compute its similarity to its true partner and to many other items, turn those into probabilities with softmax, and take the cross-entropy of picking the true partner. If the exponentials of the similarities are 6 for the partner and 1 for each of two others, the model gives the partner probability $\frac{6}{6 + 1 + 1} = \frac{3}{4}$.

Because CLIP puts images and text in one shared space, it can classify images into categories it was never trained on, which is called **zero-shot classification**: embed the phrase "a photo of a zebra," and find which images land nearest.

What is the cosine similarity of $(3, 0)$ and $(0, 2)$?

<details class="check"><summary>Show the answer</summary>

The dot product is 0, so the cosine similarity is 0. The vectors are at right angles, meaning unrelated.

</details>

## Transfer learning

A network trained on a huge dataset learns layers of useful features. Its later layers, or its final embedding, are a **representation** that other tasks can reuse:

- **Linear probe:** freeze the pretrained network, and train only a simple linear classifier on its embeddings. Fast, cheap, and a good test of how much the representation already knows.
- **Fine-tuning:** start from the pretrained weights and keep training some or all of them on the new task. It usually reaches higher accuracy, but needs more data and care to avoid overfitting.
- **Freezing layers:** keep the early layers, which hold general features such as edges or common word patterns, and fine-tune only the later ones.

This is why a team with 1,000 labeled images can build an accurate classifier: most of the learning happened elsewhere, on millions of images.

<section data-box="deeper">

## Going deeper

### What can go wrong with contrastive learning

If a model only pulled matching pairs together, the easiest solution would be to map **everything** to the same point. Every pair would then match perfectly, and the embeddings would be useless. This failure is called **collapse**. Negatives, the non-matching items that get pushed away, prevent it. Some newer methods avoid explicit negatives with other tricks, such as keeping a slowly updated copy of the network or penalizing embeddings that are too similar across a batch. The softmax in the contrastive loss also has a **temperature** that sets how sharply the model distinguishes near-misses from true partners.

### Embeddings inherit bias

Embeddings learned from human text absorb the patterns in that text, including stereotypes. Early word embeddings placed some occupations closer to one gender than another, reflecting their training data rather than any truth about people. When such embeddings feed into search, hiring, or recommendation systems, those associations can shape real decisions. Measuring associations, testing systems for different groups, and careful data choices are part of using embeddings responsibly.

### Representations in large models

Inside a transformer, every token has an embedding that each layer refines using context, so "bank" gets different vectors in "river bank" and "bank account." Taking a model's hidden states, or training a dedicated **sentence embedding** model, gives vectors for whole sentences and documents. Retrieval-augmented generation uses exactly these: it embeds a question, searches stored document embeddings, and hands the closest passages to the language model.

### Why "representation" is the heart of deep learning

A recurring theme in *Understanding Deep Learning* is that deep networks succeed by learning good intermediate representations: each layer transforms the data into a form where the next step is easier. A linear classifier can't separate cats from dogs in raw pixels, but in the final layer of a good network, it often can. Embeddings make that idea visible.

A contrastive model's similarities have exponentials 3 for the true partner and 1 for each of three others. What probability does it give the partner?

<details class="check"><summary>Show the answer</summary>

$\frac{3}{3 + 1 + 1 + 1} = \frac{1}{2}$.

</details>

</section>

<section data-box="traps">

## Common traps

**Comparing embeddings from different models.** Each model has its own space. A vector from one model means nothing in another's.

**Trusting the wrong kind of similarity.** An embedding trained on topics may put "cheap laptop" next to "expensive laptop." Similarity means whatever the training task rewarded.

**Treating analogy tricks as facts.** Vector arithmetic works on some famous examples and fails on many others.

</section>

<section data-box="connections">

## Connections

Cosine similarity and dot products come from [Vectors, Matrices & Dot Products](/ml/vectors-matrices/), and the contrastive loss is the cross-entropy from [Loss Functions](/ml/loss-functions/). Embeddings feed [Attention & Transformers](/ml/transformers/) and retrieval in [Large Language Models in Practice](/ml/llms-in-practice/).

</section>

<section data-box="summary">

## Remember this

- An embedding is a learned vector where closeness means similarity.
- Word2vec learns word vectors by predicting each word's neighbors.
- Compare embeddings with cosine similarity, and search them with nearest neighbors.
- Contrastive learning pulls matching pairs together and pushes others apart. CLIP does it for images and text.
- Transfer learning reuses representations: try a linear probe, then fine-tune.

</section>
