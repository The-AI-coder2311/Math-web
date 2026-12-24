// Draws every lesson diagram at every slider position, so a broken picture stops the build.
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { drawDiagram } from '../src/lib/draw-diagram.mjs';

/** Every slider setting for a diagram, thinned out when there are thousands. */
export function statesOf(spec, limit = 400) {
  let states = [{}];
  for (const [key, { min, max, step = 1 }] of Object.entries(spec.controls || {})) {
    const values = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => +(min + i * step).toFixed(6));
    states = states.flatMap((state) => values.map((value) => ({ ...state, [key]: value })));
  }
  const skip = Math.ceil(states.length / limit);
  return states.filter((_, i) => i % skip === 0 || i === states.length - 1);
}

/** Returns { ids, errors }: every diagram's id, such as counting/handshakes, and every problem found. */
export async function checkDiagrams(folder = 'src/diagrams') {
  const ids = new Set();
  const errors = [];
  for (const file of readdirSync(folder)) {
    const { default: specs } = await import(pathToFileURL(`${folder}/${file}`).href);
    for (const [name, spec] of Object.entries(specs)) {
      const id = `${file.replace('.mjs', '')}/${name}`;
      ids.add(id);
      for (const state of statesOf(spec)) {
        try {
          for (const lang of ['en', 'es']) {
            const { svg, say } = drawDiagram(spec, state, lang);
            if (/NaN|undefined|Infinity|\[object/.test(svg + say)) throw new Error(`bad text: ${say}`);
          }
        } catch (error) {
          errors.push(`diagram ${id} at ${JSON.stringify(state)}: ${error.message}`);
          break;
        }
      }
    }
  }
  return { ids, errors };
}
