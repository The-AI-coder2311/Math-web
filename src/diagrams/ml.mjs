import { arrow, at, axes, bars, box, cell, circle, line, num, path, range, slider, sum, table, text } from '../lib/draw.mjs';

const pct = (v) => `${num(100 * v, 0)}%`;
const chooseN = (n, k) => range(1, k).reduce((v, i) => (v * (n - k + i)) / i, 1);
// The same "random" numbers every time, so the picture never changes on its own.
const noise = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return 2 * (v - Math.floor(v)) - 1; };

const mails = [[0.05, 0], [0.12, 0], [0.2, 0], [0.28, 1], [0.35, 0], [0.45, 0], [0.55, 1], [0.62, 0], [0.7, 1], [0.8, 1], [0.88, 1], [0.95, 1]];
const flags = [[60, 60, 0], [95, 95, 0], [70, 130, 0], [120, 50, 0], [135, 120, 0], [90, 170, 0], [170, 90, 1], [205, 135, 1], [240, 70, 1], [265, 120, 1], [230, 175, 1], [290, 60, 1], [160, 165, 1]];
const nodes = { a: [40, 90], b: [100, 40], c: [100, 140], d: [165, 90], e: [230, 40], f: [230, 140], g: [300, 90] };
const edges = ['ab', 'ac', 'bd', 'cd', 'de', 'df', 'eg'];
const cloud = [[1, 1.4], [1.6, 2.2], [2.2, 1.2], [1.4, 3], [2.6, 2.4], [6, 5.2], [6.8, 6], [7.4, 5], [6.4, 6.8], [7.8, 6.4], [6.9, 1.6], [7.6, 2.3], [8.2, 1.4], [7.3, 1]];
const kMeans = (rounds) => {
  let centers = [[2, 5.5], [4.2, 4], [5, 2]];
  const near = (p) => { const d = centers.map((c) => Math.hypot(p[0] - c[0], p[1] - c[1])); return d.indexOf(Math.min(...d)); };
  range(1, rounds).forEach(() => { const groups = cloud.map(near); centers = centers.map((c, i) => { const mine = cloud.filter((_, j) => groups[j] === i); return mine.length ? [0, 1].map((k) => sum(mine.map((p) => p[k])) / mine.length) : c; }); });
  return { centers, groups: cloud.map(near) };
};
const houses = [[1, 2.1], [2, 2.6], [3, 4.2], [4, 4.4], [5, 6.1]];

export default {
  backpropagation: {
    controls: { d: slider('Factor from each layer', 0.25, 1.5, 0.5, 0.25, (v) => num(v)) },
    draw: ({ d }) => { const v = range(1, 8).map((k) => d ** k); return [190, bars(v, range(1, 8), { y: 26, h: 130, max: Math.max(1, v.at(-1)), fill: (i) => (i === 7 ? 'warm' : 'soft'), show: (x) => (x < 0.01 ? '<0.01' : num(x)) }), text(180, 184, 'Layers back from the loss', 's mut')]; },
    say: ({ d }) => `Going back through 8 layers multiplies the gradient by ${num(d)} eight times, leaving ${num(d ** 8, d < 0.4 ? 6 : 3)} of it. ${d < 1 ? 'It vanishes, so the early layers barely learn.' : d === 1 ? 'It stays the same size.' : 'It grows, which is an exploding gradient.'}`,
  },
  'classical-algorithms': {
    controls: { k: slider('Neighbors k', 1, 11, 3, 2) },
    draw: ({ k }) => { const q = [150, 105]; const near = [...flags].sort((a, b) => Math.hypot(a[0] - q[0], a[1] - q[1]) - Math.hypot(b[0] - q[0], b[1] - q[1])).slice(0, k); return [206, near.map(([x, y]) => line(...q, x, y, 'mut')), flags.map(([x, y, c]) => circle(x, y, 7, c ? 'warm' : 'hot')), box(q[0] - 8, q[1] - 8, 16, 16, 'sun', 2), text(q[0], q[1], '?', 'dark s')]; },
    say: ({ k }) => { const q = [150, 105]; const red = [...flags].sort((a, b) => Math.hypot(a[0] - q[0], a[1] - q[1]) - Math.hypot(b[0] - q[0], b[1] - q[1])).slice(0, k).filter((p) => p[2]).length; return `The ${k === 1 ? 'nearest point votes' : `${k} nearest points vote`}: ${red} red and ${k - red} blue. The new point (yellow) is labeled ${red > k - red ? 'red' : 'blue'}.`; },
  },
  'convolutional-networks': {
    controls: { p: slider('Filter position', 1, 9, 1) },
    draw: ({ p }) => { const [r0, c0] = [Math.floor((p - 1) / 3), (p - 1) % 3]; const img = (r, c) => (c < 2 ? 0 : 1); const out = (r, c) => img(r, c + 2) * 3 - img(r, c) * 3; return [184, text(82, 10, 'Image', 's mut'), text(292, 10, 'Feature map', 's mut'), table(5, 5, (r, c) => [img(r, c), r >= r0 && r < r0 + 3 && c >= c0 && c < c0 + 3 ? 'warm' : 'off'], { x: 8, y: 26, w: 30, h: 30 }), arrow(176, 100, 220, 100), table(3, 3, (r, c) => { const done = r * 3 + c < p; return [done ? out(r, c) : '', r * 3 + c === p - 1 ? 'hot' : done ? 'soft' : 'off']; }, { x: 246, y: 56, w: 30, h: 30 })]; },
    say: ({ p }) => { const c0 = (p - 1) % 3; const [l, r] = [c0 < 2 ? 0 : 3, 3]; return `Each row of this filter is (−1, 0, 1), so it adds the right column and subtracts the left one: ${r} − ${l} = ${r - l}. ${r - l ? 'It found the edge where 0 changes to 1.' : 'There is no edge under it.'}`; },
  },
  'data-preparation': {
    controls: { t: slider('Training share', 50, 90, 70, 5, (v) => `${v}%`) },
    draw: ({ t }) => { const v = (100 - t) / 2; const k = 3.2; return [96, box(20, 24, t * k, 46, 'hot', 0), box(20 + t * k, 24, v * k, 46, 'sun', 0), box(20 + (t + v) * k, 24, v * k, 46, 'warm', 0), text(20 + (t * k) / 2, 47, `${t * 10}`, 'on l'), text(20 + (t + v / 2) * k, 47, v * 10, 'dark s'), text(20 + (t + 1.5 * v) * k, 47, v * 10, 'dark s'), text(20, 10, 'Training', 's left'), text(340, 10, 'Validation, then test', 's right')]; },
    say: ({ t }) => `Of 1,000 examples, the model learns from ${t * 10}. You choose settings with ${(100 - t) * 5} validation examples, and use the last ${(100 - t) * 5} once, at the very end.`,
  },
  'derivatives-gradients': {
    controls: { x: slider('w', -3, 3, 2, 0.5, (v) => num(v)) },
    draw: ({ x }) => { const g = axes(-4, 4, -2, 12, { ys: 4 }); return [228, g.svg, g.fn((v) => v * v), g.fn((v) => x * x + 2 * x * (v - x), 'coral', x - 1.6, x + 1.6), g.dot(x, x * x, 'sun')]; },
    say: ({ x }) => `The function is w², and its slope is 2w. At w = ${num(x)}, the slope is ${num(2 * x)}. ${x === 0 ? "It's flat, so this is the bottom." : `To go downhill, make w ${x > 0 ? 'smaller' : 'larger'}.`}`,
  },
  embeddings: {
    controls: { a: slider('Angle between the vectors', 0, 180, 30, 10, (v) => `${v}°`) },
    draw: ({ a }) => [178, circle(180, 104, 3, 'dot'), arrow(180, 104, 300, 104, 'acc'), arrow(180, 104, ...at(180, 104, 92, a), 'coral'), a ? path(range(0, 20).map((i) => at(180, 104, 26, (a * i) / 20)), 'mut') : '', box(20, 142, 320, 14, 'off'), box(Math.cos((a * Math.PI) / 180) < 0 ? 180 + 160 * Math.cos((a * Math.PI) / 180) : 180, 142, Math.abs(160 * Math.cos((a * Math.PI) / 180)), 14, 'hot'), text(20, 170, '−1', 's mut'), text(180, 170, 0, 's mut'), text(340, 170, 1, 's mut')],
    say: ({ a }) => { const c = Math.cos((a * Math.PI) / 180); return `Cosine similarity: ${num(c)}. ${c > 0.8 ? 'The two meanings are close.' : c > 0.2 ? 'The two meanings are somewhat related.' : c > -0.2 ? 'The two meanings are unrelated.' : 'The two vectors point in opposite directions.'} The lengths of the arrows don't matter.`; },
  },
  'ensembles-boosting': {
    controls: { n: slider('Number of models', 1, 21, 5, 2), p: slider('Accuracy of each model', 0.4, 0.9, 0.7, 0.1, pct) },
    draw: ({ n, p }) => { const best = (m) => sum(range((m + 1) / 2, m).map((k) => chooseN(m, k) * p ** k * (1 - p) ** (m - k))); const g = axes(1, 21, 0, 1, { xs: 4, ys: 0.5, bottom: 190, left: 40 }); return [212, g.svg, path(range(0, 10).map((i) => [g.x(2 * i + 1), g.y(best(2 * i + 1))])), g.dot(n, best(n))]; },
    say: ({ n, p }) => { const v = sum(range((n + 1) / 2, n).map((k) => chooseN(n, k) * p ** k * (1 - p) ** (n - k))); return `A majority vote of ${n} independent ${n === 1 ? 'model' : 'models'} is right ${pct(v)} of the time. ${p > 0.5 ? 'Voting helps when each model beats a coin flip.' : p === 0.5 ? 'Voting on coin flips gains nothing.' : 'Models worse than a coin flip get worse together.'}`; },
  },
  'evaluation-metrics': {
    controls: { t: slider('Threshold', 0.1, 0.9, 0.5, 0.1, (v) => num(v)) },
    draw: ({ t }) => { const x = (v) => 20 + v * 320; return [130, box(x(t), 24, 340 - x(t), 62, 'soft', 0), line(20, 64, 340, 64), line(x(t), 18, x(t), 90, 'coral'), mails.map(([s, y]) => circle(x(s), 64, 9, y ? 'warm' : 'blank')), text(x(t), 9, 'threshold', 's'), text(20, 102, 0, 's mut'), text(340, 102, 1, 's mut'), text(180, 102, 'Score from the model', 's mut'), circle(110, 122, 6, 'warm'), text(121, 122, 'spam', 's left'), circle(200, 122, 6, 'blank'), text(211, 122, 'not spam', 's left')]; },
    say: ({ t }) => { const f = mails.filter(([s]) => s >= t); const tp = f.filter(([, y]) => y).length; return `${f.length} emails are flagged, and ${tp} of those are spam: precision ${tp}/${f.length} = ${num(tp / f.length)}. There are 6 spam emails in all: recall ${tp}/6 = ${num(tp / 6)}. Moving the threshold trades one for the other.`; },
  },
  generalization: {
    controls: { c: slider('Model flexibility', 1, 10, 5) },
    draw: ({ c }) => { const g = axes(0, 11, 0, 10, { xs: 20, ys: 20, bottom: 180, left: 24 }); const train = (x) => 8.5 * Math.exp(-x / 2.6); const val = (x) => train(x) + 0.7 + 0.075 * x * x; return [206, g.svg.replace(/<text.*?<\/text>/g, ''), g.fn(train, 'acc', 0.3, 10.6), g.fn(val, 'coral', 0.3, 10.6), g.dot(c, train(c), 'hot'), g.dot(c, val(c), 'warm'), line(g.x(c), g.y(train(c)), g.x(c), g.y(val(c)), 'dash'), text(334, g.y(train(10.6)) - 13, 'training error', 's acc right'), text(300, g.y(val(9.5)) - 24, 'validation error', 's b right'), text(180, 196, 'More flexible →', 's mut')]; },
    say: ({ c }) => `Example curves. ${c < 3 ? 'Both errors are high: the model underfits.' : c <= 5 ? 'Validation error is near its lowest. This is a good place to stop.' : 'Training error keeps falling, but validation error rises: the model overfits.'}`,
  },
  'generative-models': {
    controls: { s: slider('Noise added', 0, 100, 40, 10, (v) => `${v}%`) },
    draw: ({ s }) => [208, box(80, 4, 200, 200, 'off', 0), range(0, 59).map((i) => { const u = s / 100; const a = at(0, 0, 62, i * 6); return circle(180 + (1 - u) * a[0] + u * 90 * noise(i), 104 + (1 - u) * a[1] + u * 90 * noise(i + 200), 4, 'hot'); })],
    say: ({ s }) => `${s === 0 ? 'This is a real example: a ring of points.' : s === 100 ? 'Nothing is left but noise.' : 'The ring is partly hidden by noise.'} A diffusion model learns to undo a little noise at a time. To make something new, it starts from pure noise and works back to 0%.`,
  },
  'gradient-descent': {
    controls: { r: slider('Learning rate', 0.05, 1.1, 0.2, 0.05, (v) => num(v)) },
    draw: ({ r }) => { const g = axes(-4, 4, 0, 14, { ys: 5 }); const w = [3]; range(1, 8).forEach(() => w.push(w.at(-1) * (1 - 2 * r))); const seen = w.filter((v) => Math.abs(v) <= 3.74); return [228, g.svg, g.fn((v) => v * v), path(seen.map((v) => [g.x(v), g.y(v * v)]), 'coral'), seen.map((v, i) => g.dot(v, v * v, i ? 'warm' : 'sun'))]; },
    say: ({ r }) => { const end = 3 * (1 - 2 * r) ** 8; return `Eight steps on the loss w², starting at w = 3 (yellow). ${r > 1 ? 'Each step overshoots by more than the last, so training diverges.' : r === 1 ? 'Each step lands at the same height on the other side, so it never improves.' : `It ends at w = ${num(end, 3)}. ${r > 0.5 ? 'The steps overshoot, but they still shrink.' : r === 0.5 ? 'This rate happens to land on the bottom in one step.' : r < 0.15 ? 'The steps are small, so progress is slow.' : 'The steps move smoothly toward the bottom.'}`}`; },
  },
  'graph-neural-networks': {
    controls: { k: slider('Layers', 0, 4, 1) },
    draw: ({ k }) => { const dist = { a: 0 }; const next = ['a']; while (next.length) { const p = next.shift(); edges.forEach((e) => { const o = e[0] === p ? e[1] : e[1] === p ? e[0] : ''; if (o && !(o in dist)) { dist[o] = dist[p] + 1; next.push(o); } }); } return [178, edges.map(([p, q]) => line(...nodes[p], ...nodes[q], 'mut')), Object.entries(nodes).map(([v, [x, y]]) => [circle(x, y, 19, v === 'a' ? 'sun' : dist[v] <= k ? 'hot' : 'blank'), text(x, y, v.toUpperCase(), v === 'a' ? 'dark' : dist[v] <= k ? 'on' : '')])]; },
    say: ({ k }) => `After ${k} ${k === 1 ? 'layer' : 'layers'}, node A's vector contains information from ${['only itself', 'B and C', 'B, C and D', 'B, C, D, E and F', 'every node'][k]}. Each layer reaches one step farther.`,
  },
  'interpretability-fairness': {
    draw: () => { const x = (v) => 100 + v * 23; const bar = (y, a, b, fill, value, label) => [text(92, y + 14, label, 's right'), box(x(a), y, (b - a) * 23, 28, fill, 2), text(x((a + b) / 2), y + 14, value, fill === 'hot' ? 'on' : 'dark')]; return [156, bar(14, 0, 6, 'hot', '+6', 'Feature 1'), bar(54, 6, 10, 'warm', '+4', 'Feature 2'), line(x(6), 14, x(6), 82, 'dash'), text(92, 108, 'Prediction', 's right'), box(x(0), 94, 230, 28, 'sun', 2), text(x(5), 108, 10, 'dark'), text(x(0), 140, 0, 's mut'), text(x(10), 140, 10, 's mut')]; },
    say: () => 'The Shapley values from the worked example, 6 and 4, stack up to the full prediction of 10. Nothing is left over.',
  },
  'llms-in-practice': {
    controls: { t: slider('Temperature', 0.2, 2, 1, 0.2, (v) => num(v)) },
    draw: ({ t }) => { const z = [3, 2, 1, 0]; const e = z.map((v) => Math.exp(v / t)); const p = e.map((v) => (100 * v) / sum(e)); return [186, bars(p, ['mat', 'sofa', 'roof', 'moon'], { max: 100, y: 24, h: 138, fill: (i) => (i ? 'soft' : 'hot'), show: (v) => (v < 1 ? '<1%' : `${num(v, 0)}%`), t: '' }), text(340, 10, '"The cat sat on the …"', 's mut right')]; },
    say: ({ t }) => `Example scores of 3, 2, 1 and 0 for the next word. ${t < 0.8 ? 'A low temperature makes the model pick the top word almost every time.' : t > 1.2 ? 'A high temperature spreads the chances out, so the answers vary more.' : 'Around 1, the model uses the probabilities it learned.'}`,
  },
  'loss-functions': {
    controls: { p: slider('Probability given to the right answer', 0.05, 1, 0.5, 0.05, (v) => num(v)) },
    draw: ({ p }) => { const g = axes(0, 1, 0, 4, { xs: 0.25 }); return [228, g.svg, g.fn((v) => -Math.log(v), 'acc', 0.02, 1), line(g.x(p), g.y(0), g.x(p), g.y(-Math.log(p)), 'coral'), g.dot(p, Math.max(0, -Math.log(p)))]; },
    say: ({ p }) => `The cross-entropy loss is −ln(${num(p)}) = ${num(Math.max(0, -Math.log(p)))}. ${p < 0.2 ? 'Being confident and wrong costs a lot.' : p > 0.9 ? 'A confident right answer costs almost nothing.' : 'The loss falls as the model gives the right answer more probability.'}`,
  },
  'mlops-deployment': {
    draw: () => { const names = ['Train', 'Test', 'Release', 'Monitor']; const p = [[90, 40], [270, 40], [270, 140], [90, 140]]; return [176, p.map(([x, y], i) => cell(x - 48, y - 22, 96, 44, names[i], i === 3 ? 'warm' : i === 2 ? 'hot' : 'soft')), arrow(142, 40, 218, 40, 'acc'), arrow(270, 66, 270, 114, 'acc'), arrow(218, 140, 142, 140, 'acc'), arrow(90, 114, 90, 66, 'coral'), text(98, 90, 'the data changed', 's left')]; },
    say: () => 'Releasing a model isn\'t the end. Monitoring catches the day when real data stops looking like the training data, and that sends you back to training.',
  },
  'neural-networks': {
    controls: { w: slider('Weight w', -3, 3, 1, 0.5, (v) => num(v)), b: slider('Bias b', -3, 3, -1, 0.5, (v) => num(v)) },
    draw: ({ w, b }) => { const g = axes(-4, 4, -2, 6, { ys: 2 }); return [228, g.svg, g.fn((x) => w * x + b, 'dash'), g.fn((x) => Math.max(0, w * x + b), 'acc'), w && Math.abs(b / w) <= 4 ? g.dot(-b / w, 0) : '']; },
    say: ({ w, b }) => `One ReLU neuron: max(0, ${w === 1 ? '' : w === -1 ? '−' : num(w)}x ${b < 0 ? '−' : '+'} ${num(Math.abs(b))}). ${w ? `Its output bends at x = ${num(-b / w)}. ` : 'With w = 0, the output is flat. '}The weight sets the steepness, and the bias moves the bend. A network adds up many of these bent lines.`,
  },
  'optimization-landscape': {
    controls: { k: slider('Condition number', 1, 12, 8) },
    draw: ({ k }) => { const [cx, cy, sx] = [180, 104, 40]; const ry = (r) => (r * sx) / Math.sqrt(k); const rate = 1.8 / k; let p = [3.6, k === 1 ? 1.2 : 0.9]; const steps = [p]; range(1, 24).forEach(() => { p = [p[0] * (1 - rate), p[1] * (1 - rate * k)]; steps.push(p); }); return [208, [4, 3, 2, 1].map((r) => `<ellipse class="f-off" cx="${cx}" cy="${cy}" rx="${r * sx}" ry="${num(Math.min(ry(r), 100))}"/>`), path(steps.map(([x, y]) => [cx + x * sx, cy - y * sx * 0.9]), 'coral'), steps.map(([x, y], i) => circle(cx + x * sx, cy - y * sx * 0.9, i ? 2.5 : 5, i ? 'warm' : 'sun')), circle(cx, cy, 4, 'dot')]; },
    say: ({ k }) => `${k === 1 ? 'A round bowl: every step points straight across the bottom.' : k < 5 ? 'A slightly stretched bowl.' : 'A long, narrow valley: the steps bounce between the steep walls and creep along the floor.'} After 24 steps, the distance left along the valley is ${num(100 * Math.abs(1 - 1.8 / k) ** 24, 1)}% of the start.`,
  },
  'probability-for-ml': {
    controls: { p: slider('People who have the condition', 1, 50, 1, 1, (v) => `${v}%`) },
    draw: ({ p }) => { const [tp, fp] = [p * 9, (100 - p)]; const k = 300 / (tp + fp); return [92, text(30, 12, 'Everyone who tests positive', 's mut left'), box(30, 26, tp * k, 40, 'hot', 0), box(30 + tp * k, 26, fp * k, 40, 'warm', 0), text(30, 80, 'have it', 's left acc'), text(330, 80, 'false alarms', 's right')]; },
    say: ({ p }) => { const [tp, fp] = [p * 9, 100 - p]; return `Out of 1,000 people, ${p * 10} have it, and the test finds 90% of them: ${tp}. It also gives false alarms to 10% of the other ${1000 - p * 10}: ${fp}. So a positive test means a ${num((100 * tp) / (tp + fp), 0)}% chance.`; },
  },
  'recurrent-networks': {
    controls: { t: slider('Words read', 1, 5, 3), w: slider('Memory weight', 0.2, 1, 0.5, 0.1, (v) => num(v)) },
    draw: ({ t, w }) => [142, ['the', 'cat', 'sat', 'down', 'now'].map((v, i) => { const x = 8 + i * 71; const on = i < t; return [i && on ? arrow(x - 19, 46, x - 1, 46, 'acc') : '', on ? arrow(x + 25, 102, x + 25, 68) : '', cell(x, 26, 50, 40, on ? num(w ** (t - 1 - i)) : '', on ? (i === t - 1 ? 'hot' : 'soft') : 'off'), text(x + 25, 116, v, on ? 'b' : 'mut')]; }), text(180, 9, "Each word's share of the current memory", 's mut')],
    say: ({ t, w }) => `The same small network reads one word at a time. Each step multiplies the old memory by ${num(w)}, so the first word now counts for ${num(w ** (t - 1), 3)}. Early words fade when the weight is below 1.`,
  },
  'reinforcement-learning': {
    controls: { g: slider('Discount γ', 0.5, 1, 0.9, 0.05, (v) => num(v)) },
    draw: ({ g }) => [180, bars(range(0, 9).map((t) => g ** t), range(0, 9), { max: 1, y: 22, h: 124, fill: () => 'hot' }), text(180, 174, 'Steps until the reward', 's mut')],
    say: ({ g }) => `A reward of 1 that arrives 5 steps from now is worth ${num(g)}⁵ = ${num(g ** 5)} today. ${g === 1 ? 'With no discount, an endless task can add up to infinity.' : `A reward of 1 at every step, forever, is worth 1/(1 − ${num(g)}) = ${num(1 / (1 - g))}.`}`,
  },
  'svm-kernels': {
    controls: { s: slider('Move the boundary', -3, 3, -2) },
    draw: ({ s }) => { const pts = [[1, 1, 0], [2, 3, 0], [1.4, 4.4, 0], [3, 2, 0], [0.8, 2.6, 0], [7, 3, 1], [8, 1.4, 1], [8.6, 4, 1], [7.8, 5.2, 1], [9.2, 2.4, 1]]; const c = 5 + s * 0.5; const m = Math.min(c - 3, 7 - c); const x = (v) => 10 + v * 34; const y = (v) => 190 - v * 32; return [204, box(x(c - m), 6, 2 * m * 34, 188, 'soft', 0), line(x(c), 6, x(c), 194, 'ink'), pts.map(([a, b, k]) => circle(x(a), y(b), 7, k ? 'warm' : 'hot')), pts.filter(([a]) => Math.abs(Math.abs(a - c) - m) < 1e-9).map(([a, b]) => circle(x(a), y(b), 12, 'none'))]; },
    say: ({ s }) => { const m = 2 - Math.abs(s) * 0.5; return `The road is ${num(2 * m)} wide. ${s === 0 ? 'This is the widest one, and it touches a point on each side. The two circled points are the support vectors.' : 'It touches only one side. Move the boundary to make the road wider.'}`; },
  },
  transformers: {
    controls: { q: slider('Word that is looking', 1, 5, 5, 1, (v) => ['The', 'dog', 'slept', 'because', 'it'][v - 1]) },
    draw: ({ q }) => { const w = ['The', 'dog', 'slept', 'because', 'it']; const m = [[0.6, 0.3, 0.05, 0.03, 0.02], [0.2, 0.6, 0.15, 0.02, 0.03], [0.05, 0.5, 0.35, 0.05, 0.05], [0.05, 0.15, 0.5, 0.25, 0.05], [0.05, 0.65, 0.15, 0.05, 0.1]][q - 1]; const x = (i) => 40 + i * 70; return [168, w.map((v, i) => [line(x(q - 1), 34, x(i), 106, 'acc').replace('/>', ` style="stroke-width:${num(1 + m[i] * 12)};stroke-opacity:${num(0.25 + 0.75 * m[i])}"/>`), cell(x(i) - 32, 8, 64, 28, v, i === q - 1 ? 'hot' : 'off', 's'), cell(x(i) - 32, 106, 64, 28, v, 'soft', 's'), text(x(i), 150, pct(m[i]), m[i] === Math.max(...m) ? 'acc' : 's mut')])]; },
    say: ({ q }) => `Example weights. They always add to 100%. ${q === 5 ? '"It" looks mostly at "dog," so its new vector carries the meaning of the dog.' : `"${['The', 'Dog', 'Slept', 'Because'][q - 1]}" blends the other words using these weights.`}`,
  },
  'unsupervised-learning': {
    controls: { r: slider('Rounds of k-means', 0, 4, 0) },
    draw: ({ r }) => { const { centers, groups } = kMeans(r); const x = (v) => 20 + v * 35; const y = (v) => 200 - v * 26; const f = ['hot', 'sun', 'warm']; return [212, cloud.map((p, i) => [line(x(p[0]), y(p[1]), x(centers[groups[i]][0]), y(centers[groups[i]][1]), 'grid'), circle(x(p[0]), y(p[1]), 6, f[groups[i]])]), centers.map(([a, b], i) => box(x(a) - 8, y(b) - 8, 16, 16, f[i], 0))]; },
    say: ({ r }) => { const same = r > 0 && JSON.stringify(kMeans(r).centers) === JSON.stringify(kMeans(r + 1).centers); return `The squares are the 3 centers. In each round, every point joins its nearest center, and then each center moves to the middle of its group. ${r === 0 ? 'The starting centers are guesses.' : same ? 'Now nothing changes, so k-means is done.' : 'The centers are still moving.'}`; },
  },
  'vectors-matrices': {
    controls: { a: slider('First entry of b', -4, 4, 3), b: slider('Second entry of b', -4, 4, 1) },
    draw: ({ a, b }) => { const g = axes(-5, 5, -5, 5, { left: 80, right: 280, top: 8, bottom: 208 }); return [214, g.svg.replace(/<text.*?<\/text>/g, ''), arrow(g.x(0), g.y(0), g.x(2), g.y(3), 'acc'), a || b ? arrow(g.x(0), g.y(0), g.x(a), g.y(b), 'coral') : '', text(g.x(2) + 12, g.y(3) - 8, 'a', 'acc'), a || b ? text(g.x(a) + (a < 0 ? -12 : 12), g.y(b) + (b < 0 ? 10 : -10), 'b', 'b') : '']; },
    say: ({ a, b }) => { const d = 2 * a + 3 * b; return `With a = (2, 3) and b = (${num(a)}, ${num(b)}), the dot product is 2 × ${a < 0 ? `(${num(a)})` : a} + 3 × ${b < 0 ? `(${num(b)})` : b} = ${num(d)}. ${d > 0 ? 'The vectors point in roughly the same direction.' : d < 0 ? 'The vectors point in roughly opposite directions.' : a || b ? 'The vectors are perpendicular.' : ''}`; },
  },
  'what-is-ml': {
    controls: { m: slider('Slope', 0, 2, 0.5, 0.1, (v) => num(v)), b: slider('Intercept', 0, 3, 2, 0.5, (v) => num(v)) },
    draw: ({ m, b }) => { const g = axes(0, 6, 0, 8, { ys: 2 }); return [228, g.svg, g.fn((x) => m * x + b), houses.map(([x, y]) => [line(g.x(x), g.y(y), g.x(x), g.y(Math.min(8, m * x + b)), 'coral'), g.dot(x, y, 'hot')])]; },
    say: ({ m, b }) => { const e = sum(houses.map(([x, y]) => (y - m * x - b) ** 2)) / 5; return `The mean squared error is ${num(e)}. ${e < 0.1 ? "That's about as low as it goes: you trained the model by hand." : 'Move the two parameters to shorten the red gaps. That is what training does.'}`; },
  },
  'why-deep-learning-works': {
    controls: { p: slider('Parameters for each training example', 0.2, 3, 0.4, 0.2, (v) => num(v)) },
    draw: ({ p }) => { const g = axes(0, 3.2, 0, 10, { xs: 1, ys: 20, bottom: 190, left: 24 }); const f = (x) => (x < 1 ? 2.6 + 9 * (x - 0.45) ** 2 + 3.4 * Math.exp(-((x - 1) ** 2) / 0.02) + 0.6 : 0.9 + 7.82 * Math.exp(-(x - 1) / 0.35) + 0.6 * Math.exp(-(x - 1) / 2)); return [212, g.svg, line(g.x(1), g.y(0), g.x(1), g.y(9.4), 'dash'), text(g.x(1) + 24, g.y(9), 'fits the training data exactly', 's left'), g.fn(f, 'acc', 0.05, 3.2), g.dot(p, f(p)), text(30, 22, 'test error', 's mut left')]; },
    say: ({ p }) => `Example curve. ${p < 0.7 ? 'Small models follow the classic U shape.' : p < 1.3 ? 'Near 1 parameter per example, the model can barely fit the data, and test error peaks.' : 'Past the peak, test error falls again as the model grows. This is double descent.'}`,
  },
};
