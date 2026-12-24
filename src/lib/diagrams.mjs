// Turns ![description](/diagrams/unit/name) in a lesson into a drawn figure. See "Add a diagram" in the README.
import { diagramFigure } from './draw-diagram.mjs';

const modules = import.meta.glob('../diagrams/*.mjs', { eager: true, import: 'default' });

/** Swaps every diagram image in a lesson's HTML for its figure. */
export function withDiagrams(html, lang) {
  return html.replace(/<p>\s*<img\b([^>]*\/diagrams\/[^>]*)>\s*<\/p>/g, (whole, attributes) => {
    const [, unit, name] = attributes.match(/src="[^"]*\/diagrams\/([\w-]+)\/([\w-]+)"/) || [];
    const spec = modules[`../diagrams/${unit}.mjs`]?.[name];
    if (!spec) throw new Error(`No diagram called ${unit}/${name}. Add it to src/diagrams/${unit}.mjs.`);
    return diagramFigure(`${unit}/${name}`, spec, attributes.match(/alt="([^"]*)"/)?.[1] ?? '', lang);
  });
}
