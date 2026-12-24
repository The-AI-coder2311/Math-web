import { bars, line, num, numberLine, circle, range, row, slider, sum, text, tree } from '../lib/draw.mjs';

export default {
  'level-the-bars': {
    controls: { x: slider('Fifth test score', 50, 100, 90) },
    draw: ({ x }) => { const v = [72, 88, 76, 84, x]; const m = sum(v) / 5; return [190, bars(v, ['1', '2', '3', '4', '5'], { max: 100, y: 22, h: 140, show: () => '', fill: (i) => (i === 4 ? 'warm' : 'soft') }), v.map((a, i) => text(20 + (i + 0.5) * 64, 142, a, i === 4 ? 'dark' : 'b')), line(14, 162 - m * 1.4, 346, 162 - m * 1.4, 'acc')]; },
    say: ({ x }) => `The first four scores total 320, a mean of 80. The new total is 320 + ${x} = ${320 + x}, so the mean (the blue line) is ${320 + x} ÷ 5 = ${(320 + x) / 5}.`,
  },
  'median-stays-put': {
    controls: { x: slider('Largest number', 9, 30, 13) },
    draw: ({ x }) => { const v = [2, 4, 7, 9, x]; const g = numberLine(0, 30, { y: 70, step: 5 }); const m = sum(v) / 5; return [116, g.svg, v.map((a, i) => circle(g.x(a), i === 4 && x === 9 ? 44 : 58, 6, i === 2 ? 'hot' : i === 4 ? 'warm' : 'soft')), text(g.x(7), 34, 'median 7', 'acc'), line(g.x(m), 76, g.x(m), 98, 'coral'), text(g.x(m), 108, `mean ${num(m)}`, 'b')]; },
    say: ({ x }) => `The list is 2, 4, 7, 9, ${x}. The middle number is 7 however large the last one gets, but the mean is ${22 + x} ÷ 5 = ${num((22 + x) / 5)}.`,
  },
  'rain-paths': {
    draw: () => [186, tree({ t: 'Start', kids: [{ t: 'Rain', e: '1/4', kids: [{ t: 'Walks', e: '1/5', hot: true }, { t: 'Doesn’t', e: '4/5' }] }, { t: 'Dry', e: '3/4', kids: [{ t: 'Walks', e: '4/5', hot: true }, { t: 'Doesn’t', e: '1/5' }] }] }, 180, { x0: 36, dx: 115 }), text(302, 24, '1/20', 'b left'), text(302, 113, '12/20', 'b left')],
    say: () => 'Multiply along each path that ends in "Walks," then add the paths: 1/20 + 12/20 = 13/20.',
  },
  'fair-game': {
    controls: { p: slider('Prize for a 6, in dollars', 0, 20, 6) },
    draw: ({ p }) => [94, row(range(1, 6), { y: 10, w: 46, h: 40, gap: 8, t: 'l', fill: (i) => (i === 5 ? 'hot' : 'soft') }), range(0, 5).map((i) => text(180 + (i - 2.5) * 54, 68, i === 5 ? `$${p}` : '$0', i === 5 ? 'acc' : 'mut'))],
    say: ({ p }) => `Each face is worth 1/6 of its prize, so you win $${p}/6${p % 6 === 0 ? ` = $${p / 6}` : ''} on average, and you pay $2. ${p === 12 ? 'The game is fair.' : p < 12 ? 'You lose in the long run.' : 'You come out ahead in the long run.'}`,
  },
  'cross-out-the-odds': {
    draw: () => [78, row(range(1, 6), { y: 14, w: 46, h: 46, gap: 8, t: 'l', fill: (i) => (i % 2 ? (i > 2 ? 'hot' : 'soft') : 'off') }), [0, 2, 4].map((i) => line(180 + (i - 2.5) * 54 - 16, 53, 180 + (i - 2.5) * 54 + 16, 21, 'coral'))],
    say: () => '"It\'s even" crosses out 1, 3 and 5. Of the 3 faces left, 4 and 6 are greater than 3, so the probability is 2/3.',
  },
};
