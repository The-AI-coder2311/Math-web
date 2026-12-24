// The drawing kit for lesson diagrams. Every helper returns SVG text, so the same code draws
// a picture at build time and redraws it in the browser when a student moves a slider.
// Pictures are 360 units wide, so text stays readable on a phone. Colors come from the theme:
//   ink (text color), mut (muted), acc (accent), grid (faint), coral, and for shapes
//   soft (light fill), hot (accent fill), warm (coral fill), sun (yellow fill), blank (background fill), off (faint outline), none (outline only).
const n = (value) => {
  if (!Number.isFinite(value)) throw new Error(`diagram: bad number ${value}`);
  return Math.round(value * 100) / 100;
};
export const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
export const sum = (list) => list.reduce((a, b) => a + b, 0);
/** A number as readers expect it: rounded, with a real minus sign. */
export const num = (value, places = 2) => String(+value.toFixed(places)).replace(/^-0$/, '0').replace('-', '−');

export const line = (x1, y1, x2, y2, c = 'ink') => `<line class="s-${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
export const poly = (points, c = 'soft') => `<polygon class="f-${c}" points="${points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
export const path = (points, c = 'acc') => `<polyline class="s-${c}" points="${points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
export const circle = (x, y, r, c = 'soft') => `<circle class="f-${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
export const dot = (x, y, c = 'dot') => circle(x, y, c === 'dot' ? 3.5 : 5, c);
export const box = (x, y, w, h, c = 'soft', r = 4) => `<rect class="f-${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(Math.min(r, w / 2, h / 2))}"/>`;
/** Text. `c` can hold: mut, acc, on (on an accent fill), dark (on coral or yellow), b (bold), s (small), l (large), left, right. */
export const text = (x, y, value, c = '') => `<text class="${c.split(' ').filter(Boolean).map((k) => `t-${k}`).join(' ')}" x="${n(x)}" y="${n(y)}">${esc(value)}</text>`;
/** A labelled box. */
export const cell = (x, y, w, h, value, c = 'soft', t = '') => box(x, y, w, h, c) + (value === '' ? '' : text(x + w / 2, y + h / 2, value, `${c === 'hot' ? 'on ' : c === 'warm' || c === 'sun' ? 'dark ' : ''}${t}`));
export const arrow = (x1, y1, x2, y2, c = 'ink') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (turn) => [x2 - 8 * Math.cos(a + turn), y2 - 8 * Math.sin(a + turn)];
  return line(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c) + `<polygon class="h-${c}" points="${[[x2, y2], p(0.45), p(-0.45)].map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
};
/** A hop from x1 to x2, curving above the line y. */
export const hop = (x1, x2, y, h = 24, c = 'acc') => `<path class="s-${c}" d="M${n(x1)} ${n(y)}Q${n((x1 + x2) / 2)} ${n(y - 2 * h)} ${n(x2)} ${n(y)}"/>`;
const rad = (deg) => (deg * Math.PI) / 180;
/** The point at an angle in degrees, counterclockwise from the right. */
export const at = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg))];
export const wedge = (cx, cy, r, from, to, c = 'hot') => {
  if (to - from >= 360) return circle(cx, cy, r, c);
  const [a, b] = [at(cx, cy, r, from), at(cx, cy, r, to)];
  return `<path class="f-${c}" d="M${n(cx)} ${n(cy)}L${n(a[0])} ${n(a[1])}A${n(r)} ${n(r)} 0 ${to - from > 180 ? 1 : 0} 0 ${n(b[0])} ${n(b[1])}Z"/>`;
};
export const arc = (cx, cy, r, from, to, c = 'coral') => path(range(0, 30).map((i) => at(cx, cy, r, from + ((to - from) * i) / 30)), c);

/** A centered row of equal boxes. `fill(i)` gives each box's look. */
export const row = (items, { y = 20, w = 40, h = 34, gap = 4, fill = () => 'soft', t = '' } = {}) => {
  const x0 = 180 - (items.length * (w + gap) - gap) / 2;
  return items.map((item, i) => cell(x0 + i * (w + gap), y, w, h, item, fill(i), t)).join('');
};
/** A table of boxes. `get(r, c)` returns [text, fill]. */
export const table = (rows, cols, get, { x = 30, y = 26, w = 30, h = 24, top, side, gap = 2, t = 's' } = {}) =>
  range(0, rows - 1).map((r) => range(0, cols - 1).map((c) => {
    const [value, fill] = get(r, c);
    return cell(x + c * w, y + r * h, w - gap, h - gap, value, fill, t);
  }).join('') + (side ? text(x - 6, y + r * h + h / 2 - 1, side(r), 's mut right') : '')).join('') +
  (top ? range(0, cols - 1).map((c) => text(x + c * w + w / 2 - 1, y - 10, top(c), 's mut')).join('') : '');
/** A number line. Returns { x, svg }, where x(value) is the position. */
export const numberLine = (min, max, { y = 60, step = 1, left = 24, right = 336, label = (v) => num(v), small = false } = {}) => {
  const x = (value) => left + ((value - min) / (max - min)) * (right - left);
  const ticks = range(0, Math.round((max - min) / step)).map((i) => min + i * step);
  return { x, svg: line(left - 10, y, right + 10, y) + ticks.map((v) => line(x(v), y - 4, x(v), y + 4) + text(x(v), y + 17, label(v), small ? 's mut' : 'mut')).join('') };
};
/** Bars with a value above and a label below each. */
export const bars = (values, labels, { h = 150, y = 24, max = Math.max(...values), fill = () => 'soft', show = (v) => num(v), left = 20, right = 340, t = 's' } = {}) => {
  const w = (right - left) / values.length;
  return line(left, y + h, right, y + h) + values.map((v, i) => {
    const tall = Math.max(0, (v / max) * h);
    return box(left + i * w + w * 0.12, y + h - tall, w * 0.76, tall, fill(i), 3) + text(left + (i + 0.5) * w, y + h - tall - 9, show(v, i), t) + text(left + (i + 0.5) * w, y + h + 13, labels[i], `${t} mut`);
  }).join('');
};
/** Graph axes. Returns { x, y, svg, fn, dot }. */
export const axes = (x0, x1, y0, y1, { left = 30, right = 340, top = 14, bottom = 214, xs = 1, ys = 1, xl = '', yl = '' } = {}) => {
  const x = (v) => left + ((v - x0) / (x1 - x0)) * (right - left);
  const y = (v) => bottom - ((v - y0) / (y1 - y0)) * (bottom - top);
  const steps = (a, b, s) => range(Math.ceil(a / s - 1e-9), Math.floor(b / s + 1e-9)).map((k) => k * s);
  const ax = Math.min(Math.max(0, y0), y1);
  const ay = Math.min(Math.max(0, x0), x1);
  const svg = steps(x0, x1, xs).map((v) => line(x(v), top, x(v), bottom, 'grid')).join('') + steps(y0, y1, ys).map((v) => line(left, y(v), right, y(v), 'grid')).join('') +
    line(left, y(ax), right, y(ax), 'ink') + line(x(ay), top, x(ay), bottom, 'ink') +
    steps(x0, x1, xs).filter((v) => v !== ay).map((v) => text(x(v), y(ax) + 11, num(v), 's mut')).join('') +
    steps(y0, y1, ys).filter((v) => v !== ax).map((v) => text(x(ay) - 5, y(v), num(v), 's mut right')).join('') +
    (xl ? text(right, y(ax) - 9, xl, 's mut right') : '') + (yl ? text(x(ay) + 6, top + 2, yl, 's mut left') : '');
  // A curve is cut into pieces wherever it leaves the picture.
  const fn = (f, c = 'acc', from = x0, to = x1) => {
    const pieces = [[]];
    for (const i of range(0, 120)) {
      const v = from + ((to - from) * i) / 120;
      const out = f(v);
      if (out >= y0 - 1e-9 && out <= y1 + 1e-9) pieces.at(-1).push([x(v), y(out)]);
      else if (pieces.at(-1).length) pieces.push([]);
    }
    return pieces.filter((piece) => piece.length > 1).map((piece) => path(piece, c)).join('');
  };
  return { x, y, svg, fn, dot: (a, b, c = 'warm') => dot(x(a), y(b), c) };
};
/** A tree growing to the right. A node is { t, e, kids, hot }: its label, its branch label, and its branches. */
export const tree = (root, h, { x0 = 34, dx = 120, w = 60 } = {}) => {
  const leaves = (node) => (node.kids ? sum(node.kids.map(leaves)) : 1);
  const unit = h / leaves(root);
  const draw = (node, depth, top) => {
    const tall = leaves(node) * unit;
    const [x, y] = [x0 + depth * dx, top + tall / 2];
    let next = top;
    const kids = (node.kids || []).map((kid) => {
      const ky = next + (leaves(kid) * unit) / 2;
      const x2 = x + dx - w / 2;
      const out = line(x + w / 2, y, x2, ky, kid.hot ? 'acc' : 'mut') + text((x + w / 2 + x2) / 2 - 2, (y + ky) / 2 + (ky < y ? -11 : 11), kid.e, 's') + draw(kid, depth + 1, next);
      next += leaves(kid) * unit;
      return out;
    }).join('');
    return kids + cell(x - w / 2, y - 14, w, 28, node.t, node.hot ? 'hot' : 'soft', 's');
  };
  return draw(root, 0, 0);
};
/** Boxes joined by arrows, with a label above each arrow. */
export const flow = (labels, ops = [], { y = 40, h = 36, fill = () => 'soft', w = 62, t = '' } = {}) => {
  const gap = labels.length > 1 ? (340 - labels.length * w) / (labels.length - 1) : 0;
  return labels.map((label, i) => cell(10 + i * (w + gap), y, w, h, label, fill(i), t) + (i ? arrow(10 + i * (w + gap) - gap + 2, y + h / 2, 10 + i * (w + gap) - 2, y + h / 2) + (ops[i - 1] ? text(10 + i * (w + gap) - gap / 2, y - 9, ops[i - 1], 's acc') : '') : '')).join('');
};
/** Points spaced evenly around a circle, starting at the top and going clockwise. */
export const ring = (count, cx = 180, cy = 115, r = 88) => range(0, count - 1).map((i) => at(cx, cy, r, 90 - (360 * i) / count));
/** A slider: its label (text, or [English, Spanish]), its range, and where it starts. */
export const slider = (label, min, max, start, step = 1, show = undefined) => ({ label, min, max, start, step, show });
