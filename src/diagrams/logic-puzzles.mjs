import { box, cell, circle, ring, row, text } from '../lib/draw.mjs';

export default {
  'four-cards': {
    draw: () => [142, [0, 1, 2, 3].map((i) => box(14 + i * 86, 10, 74, 96, i === 0 || i === 3 ? 'sun' : 'off', 8)), circle(51, 58, 22, 'blank'), box(116, 37, 42, 42, 'blank', 0), cell(196, 40, 54, 36, 'blue'), cell(282, 40, 54, 36, 'red', 'warm'), ['flip', 'skip', 'skip', 'flip'].map((v, i) => text(51 + i * 86, 124, v, i % 3 ? 'mut' : 'b'))],
    say: () => 'Only a circle with a back that isn\'t blue breaks the rule. So flip the circle, and flip the red card in case it has a circle on its front.',
  },
  'round-table': {
    draw: () => [212, circle(180, 106, 48, 'soft'), ring(6, 180, 106, 82).map(([x, y], i) => [circle(x, y, 20, i % 2 ? 'warm' : 'hot'), text(x, y, i % 2 ? 'L' : 'T', i % 2 ? 'dark' : 'on')])],
    say: () => 'A truth-teller (T) must have a liar on the left, and a liar (L) must have a truth-teller there. So they alternate around the table, and 3 of the 6 are liars.',
  },
  'numbered-seats': {
    draw: () => [150, text(14, 28, 'Clue 1', 's mut left'), text(14, 74, 'Clues 2, 3', 's mut left'), text(14, 120, 'Left over', 's mut left'), [['', 'Ari', '', ''], ['', 'Ari', 'Cy', 'Bo'], ['Dee', 'Ari', 'Cy', 'Bo']].map((r, i) => r.map((v, j) => cell(92 + j * 65, 10 + i * 46, 60, 36, v, v ? (i && v !== 'Ari' && !(i === 2 && v !== 'Dee') ? 'hot' : 'soft') : 'off')))],
    say: () => 'Ari takes seat 2. Bo and Cy need two seats side by side, so they get 3 and 4, and Cy can\'t be in 4. That leaves seat 1 for Dee.',
  },
};
