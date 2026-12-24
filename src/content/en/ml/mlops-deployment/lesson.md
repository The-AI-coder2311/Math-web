---
title: From Notebook to the Real World
summary: Learn what it takes to run a model in production, from serving, latency, and batching to compression, safe rollouts, A/B tests, monitoring for drift, and keeping experiments reproducible.
minutes: 17
---

A model that scores 95% in a notebook is the start of the work, not the end. To be useful, it has to answer requests from real users in milliseconds, keep working when the data changes, be updated without breaking anything, and be traceable when something goes wrong. Surveys of industry teams often find that the model code is a small part of a real machine learning system. Most of it is data pipelines, serving infrastructure, monitoring, and testing. Building and running all of that reliably is **MLOps**.

> **The big idea:** A deployed model is a living system. It must be **served** fast and cheaply, **released** carefully, **monitored** constantly because the world changes, and **reproducible** so problems can be traced and fixed. Most production failures don't come from bad models. They come from data that differs from training, pipelines that drift apart, and nobody watching.

## Serving a model

There are two main ways to serve predictions:

- **Batch prediction:** compute predictions for everyone on a schedule, such as overnight recommendations, and store them. It's cheap and simple, but the predictions can be stale.
- **Online prediction:** a service answers each request as it arrives, such as fraud checks during a purchase. It's fresh, but it must be fast and always available.

Two numbers describe a service's speed:

- **Latency:** how long one request takes.
- **Throughput:** how many requests it handles per second.

**Batching** trades one for the other. If a model handles one request in 10 milliseconds, it serves 100 per second. If it can process a batch of 32 in 80 milliseconds, it serves $32 \times \frac{1000}{80} = 400$ per second, but each request may wait for the batch to fill.

Averages hide problems, so teams track **percentiles**. The **p99 latency** is the time that 99% of requests beat. With 200 requests sorted from fastest to slowest, the p95 latency is the 190th one. A service averaging 40 milliseconds can still have a p99 of 2 seconds, and those slow requests are the ones users remember.

## Making models smaller and faster

- **Quantization** stores weights in fewer bits. A 3-billion-parameter model needs about 6 GB at 16 bits (2 bytes each), and about 3 GB at 8 bits.
- **Pruning** removes weights that contribute little.
- **Distillation** trains a small "student" model to imitate a large "teacher."

Each trades a little accuracy for speed and size, so measure the accuracy after compressing. Models are often exported to formats such as **ONNX** or **TorchScript** so they can run without the training code, and packaged in **containers**, such as Docker images, so they run the same way on every machine. **Edge deployment**, running models on phones, cameras, or tiny microcontrollers (**TinyML**), keeps data private and works offline, but it makes size and power limits very tight.

## Releasing safely

Replacing a working model is risky, so teams release in stages:

1. **Offline evaluation** on held-out data, including recent data and important groups.
2. **Shadow deployment:** the new model receives real traffic and makes predictions, but they aren't used. Its outputs are compared with the current model's.
3. **Canary release:** a small share of real traffic, say 5%, uses the new model, while engineers watch for errors.
4. **A/B test:** users are randomly split between the old and new models, and a business metric is compared. If conversions rise from 5.0% to 5.5%, that's a **relative lift** of $\frac{0.5}{5.0} = 10\%$, but only if the test ran long enough for the difference to be more than chance.

Every release needs a quick way to **roll back** to the previous model.

A model handles a batch of 50 requests in 100 milliseconds. What is its throughput, in requests per second?

<details class="check"><summary>Show the answer</summary>

Each second holds 10 batches of 50, so 500 requests per second.

</details>

## Monitoring

After launch, the data starts changing. Monitoring watches several layers:

- **Inputs:** are features arriving with the expected ranges, types, and rates of missing values? Has their distribution shifted, a sign of **data drift**?
- **Predictions:** has the share of "fraud" predictions suddenly doubled?
- **Performance:** accuracy, once true labels arrive. For some problems, such as whether a loan is repaid, that takes months, so the earlier signals matter.
- **System health:** latency, errors, and cost.

When performance degrades because the world changed, the model needs **retraining** on recent data, on a schedule or when monitoring triggers it.

![A loop of four boxes: train, test, release and monitor, with an arrow from monitor back to train.](/diagrams/ml/mlops-deployment)

<section data-box="deeper">

## Going deeper

### Training-serving skew

The most common silent failure: a feature is computed one way during training and another way in production. Maybe training used "average spending over all history" while the live system uses "average over the last 30 days," or the two pipelines round or handle missing values differently. The model then sees inputs it was never trained on, and nothing crashes. Sharing one feature-computing code path, often through a **feature store**, and logging the exact inputs the model receives catch it.

### When the mix of data shifts

Even without any single group changing, a shift in the **mix** changes overall performance. Suppose a model is 95% accurate on desktop users and 80% on mobile users. With 80% desktop traffic, overall accuracy is $0.8 \times 0.95 + 0.2 \times 0.8 = 0.92$. If traffic moves to half and half, it becomes $0.5 \times 0.95 + 0.5 \times 0.8 = 0.875$, though the model didn't change. Tracking performance per segment shows what's really happening.

### Feedback loops

Deployed models change the data they'll later learn from. A recommender that shows popular items gets clicks mostly on popular items, so retraining makes it recommend them even more. A policing model that sends officers to certain neighborhoods records more incidents there. Breaking these loops takes deliberate exploration, such as showing some less-popular items, and care about what the logged data can and can't tell you.

### Reproducibility

Months later, someone asks why the model denied a particular application, or a new version is worse and nobody knows why. Answering requires knowing exactly which data, code, settings, and random seeds produced each model. **Data versioning** tools such as DVC, **experiment tracking** tools that log every run's settings and metrics, pinned software versions, and containers make results repeatable. A **model card** records what the model is for, how it was evaluated, and where it fails.

### Reliability targets

Services often promise availability, such as 99.9% uptime. Over a 30-day month, that allows $30 \times 24 \times 60 \times 0.001 = 43.2$ minutes of downtime. Teams treat that allowance as an **error budget**: if it's nearly used up, risky releases wait.

A service has a 99.9% availability target over a 30-day month, and has already been down for 30 minutes. How much of its error budget is left?

<details class="check"><summary>Show the answer</summary>

The budget is 43.2 minutes, so $43.2 - 30 = 13.2$ minutes remain.

</details>

</section>

<section data-box="traps">

## Common traps

**Watching only the average latency.** Tail latency, such as p99, is what makes users give up.

**Assuming offline accuracy carries over.** Pipelines differ, data drifts, and users behave differently once a model affects them.

**Launching without a way back.** Every deployment needs monitoring and a fast rollback.

</section>

<section data-box="connections">

## Connections

Quantization and LoRA appear in [Large Language Models in Practice](/ml/llms-in-practice/), and pruning and distillation in [Why Deep Learning Works](/ml/why-deep-learning-works/). Drift and honest evaluation build on [Measuring Performance](/ml/evaluation-metrics/) and [Interpretability, Fairness & Robustness](/ml/interpretability-fairness/).

</section>

<section data-box="summary">

## Remember this

- Latency is time per request. Throughput is requests per second. Batching trades one for the other.
- Track tail latency, such as p99, not only the average.
- Compress with quantization, pruning, and distillation, and re-check accuracy.
- Release in stages: shadow, canary, A/B test, with a fast rollback.
- Monitor inputs, predictions, and performance, and version data, code, and settings.

</section>
