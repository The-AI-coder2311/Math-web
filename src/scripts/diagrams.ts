import { drawDiagram, startState } from '../lib/draw-diagram.mjs';

// Redraws a lesson diagram when a student moves one of its sliders. Each unit's drawings load only when needed.
const files = import.meta.glob<Record<string, any>>('../diagrams/*.mjs', { import: 'default' });

document.querySelectorAll<HTMLElement>('[data-diagram]').forEach(async (figure) => {
  const [unit, name] = (figure.dataset.diagram as string).split('/');
  const spec = (await files[`../diagrams/${unit}.mjs`]())[name];
  const state: Record<string, number> = startState(spec);
  const inputs = [...figure.querySelectorAll<HTMLInputElement>('input[data-key]')];
  const update = () => {
    inputs.forEach((input) => { state[input.dataset.key as string] = Number(input.value); });
    const { svg, say, values } = drawDiagram(spec, state, figure.dataset.diagramLang);
    (figure.querySelector('.diagram-art') as HTMLElement).innerHTML = svg;
    const caption = figure.querySelector('figcaption');
    if (caption) caption.innerHTML = say;
    inputs.forEach((input) => {
      const value = values[input.dataset.key as string];
      (input.closest('label')?.querySelector('output') as HTMLElement).textContent = value;
      input.setAttribute('aria-valuetext', value);
    });
  };
  inputs.forEach((input) => input.addEventListener('input', update));
  // Some browsers restore slider positions after a reload.
  update();
});
