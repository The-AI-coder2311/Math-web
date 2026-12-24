// Draws one lesson diagram, at build time and again in the browser when a slider moves.
import { esc } from './draw.mjs';

export const startState = (spec) => Object.fromEntries(Object.entries(spec.controls || {}).map(([key, control]) => [key, control.start]));
const picker = (lang) => (en, es) => (lang === 'es' && es !== undefined ? es : en);
const show = (control, value) => (control.show ? control.show(value) : String(value).replace('-', '−'));

export function drawDiagram(spec, state, lang) {
  const t = picker(lang);
  const [height, ...parts] = spec.draw(state, t);
  return {
    svg: `<svg viewBox="0 0 360 ${height}" aria-hidden="true" focusable="false">${parts.flat(9).join('')}</svg>`,
    say: spec.say ? esc(spec.say(state, t)) : '',
    values: Object.fromEntries(Object.entries(spec.controls || {}).map(([key, control]) => [key, show(control, state[key])])),
  };
}

export function diagramFigure(id, spec, alt, lang) {
  const t = picker(lang);
  const { svg, say, values } = drawDiagram(spec, startState(spec), lang);
  const controls = Object.entries(spec.controls || {}).map(([key, control]) =>
    `<label class="diagram-control"><span>${esc(t(...[control.label].flat()))}: <output>${esc(values[key])}</output></span>` +
    `<input type="range" data-key="${key}" min="${control.min}" max="${control.max}" step="${control.step || 1}" value="${control.start}" aria-valuetext="${esc(values[key])}"></label>`).join('');
  return `<figure class="diagram"${controls ? ` data-diagram="${id}" data-diagram-lang="${lang}"` : ''}>` +
    `<div class="diagram-art" role="img" aria-label="${alt}">${svg}</div>` +
    (controls ? `<div class="diagram-controls needs-js">${controls}</div>` : '') +
    (say ? `<figcaption${controls ? ' aria-live="polite"' : ''}>${say}</figcaption>` : '') +
    '</figure>';
}
