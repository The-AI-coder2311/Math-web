// Checks the answer keys before every build. Run it with: npm run verify
//
// It independently re-solves each problem by running its `verify:` code, which
// usually brute-forces the answer instead of repeating the written solution.
// It also checks the arithmetic in every math formula, and that each problem is
// complete. Any error stops the build so a wrong key can't be published.
//
// Every unit is held to the full writing standard. A new unit stays exempt only
// while it has fewer than 3 lessons and 20 problems, if you set
// REQUIRE_FULL_STANDARD to false while drafting. Add --standards to list every gap.
//
// To check a different folder (such as a test copy): node scripts/verify-answers.mjs <folder>
import { checkDiagrams } from './diagram-check.mjs';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';
import { numericChoicesOutOfOrder } from './choice-order.mjs';

const args = process.argv.slice(2);
const listGaps = args.includes('--standards');
const root = args.find((arg) => !arg.startsWith('--')) || 'src/content';
const REQUIRE_FULL_STANDARD = true;
const errors = [];
const warnings = [];
const gaps = [];
const counts = { checked: 0, unchecked: 0, arithmetic: 0 };

// ---- Helpers available inside `verify:` code ----
const helpers = {
  /** Whole numbers from a to b, including both ends. */
  range: (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i),
  /** Every way to take one item from each list. */
  product: (...lists) => lists.reduce((all, list) => all.flatMap((xs) => list.map((x) => [...xs, x])), [[]]),
  /** Every ordering of a list. */
  perms: (list) =>
    list.length <= 1
      ? [list]
      : list.flatMap((x, i) => helpers.perms([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest])),
  /** Every group of k items from a list, ignoring order. */
  combos: (list, k) =>
    k === 0
      ? [[]]
      : list.flatMap((x, i) => helpers.combos(list.slice(i + 1), k - 1).map((rest) => [x, ...rest])),
  digits: (n) => String(n).split('').map(Number),
  sum: (list) => list.reduce((a, b) => a + b, 0),
  isPrime: (n) => {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
  },
  factors: (n) => helpers.range(1, n).filter((d) => n % d === 0),
  gcd: (a, b) => (b === 0 ? a : helpers.gcd(b, a % b)),
  lcm: (a, b) => (a * b) / helpers.gcd(a, b),
  /** An answer written with pi: pi(16) gives "16\pi", the same as a choice written $16\pi$. */
  pi: (n) => (n === 1 ? '\\pi' : `${n}\\pi`),
  /** Ways to choose k items from n, ignoring order: choose(5, 2) gives 10. */
  choose: (n, k) => (k < 0 || k > n ? 0 : helpers.range(1, k).reduce((total, i) => (total * (n - k + i)) / i, 1)),
  /** A decimal that should be a simple fraction, as text: toFraction(0.375) gives "3/8". */
  toFraction: (x) => {
    for (let d = 1; d <= 100000; d++) {
      const n = Math.round(x * d);
      if (Math.abs(n / d - x) < 1e-9 * Math.max(1, Math.abs(x))) return (n < 0 ? '-' : '') + helpers.fraction(Math.abs(n), d);
    }
    return String(x);
  },
  /** Every root of a polynomial, as [real, imaginary] pairs, found numerically (Durand-Kerner).
   *  List the coefficients from the highest power down: roots([1, -3, 2]) gives about [[2, 0], [1, 0]]. */
  roots: (coefficients) => {
    const a = coefficients.map((c) => c / coefficients[0]);
    const n = a.length - 1;
    const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
    const div = (p, q) => {
      const d = q[0] ** 2 + q[1] ** 2;
      return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d];
    };
    const value = (z) => a.reduce((total, c) => { const m = mul(total, z); return [m[0] + c, m[1]]; }, [0, 0]);
    let z = Array.from({ length: n }, (_, k) => [1.3 * Math.cos((2 * Math.PI * k) / n + 0.4), 1.3 * Math.sin((2 * Math.PI * k) / n + 0.4)]);
    for (let step = 0; step < 2000; step++) {
      z = z.map((zi, i) => {
        const den = z.reduce((total, zj, j) => (j === i ? total : mul(total, [zi[0] - zj[0], zi[1] - zj[1]])), [1, 0]);
        const q = div(value(zi), den);
        return [zi[0] - q[0], zi[1] - q[1]];
      });
    }
    return z;
  },
  /** Multiplies complex numbers written as [real, imaginary] pairs. */
  cprod: (list) => list.reduce((p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]], [1, 0]),
  /** A fraction in lowest terms as text: fraction(2, 6) gives "1/3". */
  fraction: (n, d) => {
    const g = helpers.gcd(n, d);
    return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
  },
};

const runVerify = (code) => new Function(...Object.keys(helpers), `return (${code});`)(...Object.values(helpers));

/** Makes "$\frac{1}{3}$", "1/3" and "1,000" comparable as plain values. */
const normalize = (value) =>
  String(value)
    .replace(/\$/g, '')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/\\,/g, '')
    .trim();

// ---- Arithmetic inside math formulas, such as $5 \times 3 = 15$ ----
function toJs(tex) {
  let js = tex
    .replace(/\\left|\\right/g, '')
    .replace(/\\times|\\cdot/g, '*')
    .replace(/\\div/g, '/')
    .replace(/\\,/g, '')
    .replace(/(\d+(?:\.\d+)?)\\%/g, '($1/100)');
  while (/\\frac/.test(js)) {
    const next = js.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
    if (next === js) return null;
    js = next;
  }
  js = js.replace(/\^\{([^{}]*)\}/g, '**($1)').replace(/\^/g, '**');
  return /^[\d\s+\-*/().]+$/.test(js) && /\d/.test(js) ? js : null;
}

const evaluate = (js) => {
  try {
    const value = new Function(`return (${js});`)();
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
};

function checkArithmetic(text, where) {
  const formulas = String(text).replace(/\\\$/g, '').match(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g) || [];
  for (const formula of formulas) {
    const sides = formula.replace(/\$/g, '').split('=').map((side) => evaluate(toJs(side) ?? 'x'));
    for (let i = 0; i + 1 < sides.length; i++) {
      if (sides[i] === null || sides[i + 1] === null) continue;
      counts.arithmetic++;
      if (Math.abs(sides[i] - sides[i + 1]) > 1e-9) {
        errors.push(`${where}: wrong arithmetic in ${formula.trim()}`);
      }
    }
  }
}

// ---- Shared check: does the verify code agree with the answer key? ----
function checkVerify(code, expected, where) {
  if (!code) {
    counts.unchecked++;
    warnings.push(`${where}: no verify code, so only a person has checked this answer`);
    return;
  }
  try {
    const result = runVerify(code);
    if (normalize(result) !== normalize(expected)) {
      errors.push(`${where}: answer key says "${normalize(expected)}" but verify code computed "${normalize(result)}"`);
    } else {
      counts.checked++;
    }
  } catch (error) {
    errors.push(`${where}: verify code failed to run (${error.message})`);
  }
}

// ---- Shared check: numeric choices go from smallest to largest, like the real AMC ----
function checkChoiceOrder(choices, where) {
  if (numericChoicesOutOfOrder(choices || [])) errors.push(where + ': the answer choices are numbers, so list them from smallest to largest');
}

// ---- The writing standard ----
const BANNED_WORDS = /\b(obviously|clearly|simply|just)\b/gi;
// TODO and FIXME only count in capitals, since "todo" is an everyday Spanish word.
const PLACEHOLDER_PATTERNS = [/\b(TODO|FIXME)\b/, /\b(placeholder|lorem ipsum)\b/i];
const PLACEHOLDER = { test: (text) => PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(text)) };

/** Text a reader sees, without settings, math, tags or picture addresses. */
const readableText = (source) =>
  source
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/\$\$[\s\S]+?\$\$/g, ' ')
    .replace(/\\\$/g, 'USD')
    .replace(/\$[^$\n]+\$/g, ' x ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ');

function checkAllWriting(source, where) {
  if (PLACEHOLDER.test(source)) errors.push(where + ': contains unfinished placeholder text');
  return [...readableText(source).matchAll(BANNED_WORDS)].map((match) => where + ': avoid the word "' + match[0] + '"');
}

const sectionsOf = (body) => {
  const parts = body.split(/^## (Hint 2|Hint|Solution|Another way)\s*$/m);
  const sections = { question: parts[0] };
  for (let i = 1; i < parts.length; i += 2) sections[parts[i]] = parts[i + 1];
  return sections;
};

// ---- Lessons (one Markdown file each) ----
const lessonsSeen = {};

function checkLesson(file, unitPath) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const data = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!data) return errors.push(where + ': missing the --- settings block at the top');
  const settings = parse(data[1]);
  for (const field of ['title', 'summary', 'minutes']) {
    if (!settings[field]) errors.push(where + ': missing ' + field);
  }
  checkArithmetic(source, where);
  (lessonsSeen[unitPath] ??= []).push(file.replace(/\\/g, '/').split('/').pop().replace(/\.md$/, ''));

  const found = checkAllWriting(source, where);
  // Translations run longer than English, so other languages get more room.
  const english = !/[\\/]content[\\/](?!en[\\/])[a-z]{2}[\\/]/.test(file);
  // Lessons with a Challenge problem box can run longer, so the limit is 2,000 words in English.
  const maxWords = english ? 2000 : 2400;
  const words = readableText(source).split(/\s+/).filter(Boolean).length;
  if (words < 900 || words > maxWords) found.push(where + ': has ' + words + ' words, and a lesson should have 900 to ' + maxWords.toLocaleString('en'));
  if (!/\*\*(The big idea|La gran idea)/.test(source)) found.push(where + ': needs a "**The big idea" statement');
  const examples = (source.match(/^##+ (Example|Ejemplo)/gm) || []).length;
  if (examples < 3 || examples > 5) found.push(where + ': has ' + examples + ' worked examples, and a lesson should have 3 to 5');
  if (!/<details class="check">/.test(source)) found.push(where + ': needs a check-yourself question');
  for (const box of ['deeper', 'traps', 'strategy', 'connections', 'summary']) {
    if (!source.includes('<section data-box="' + box + '">')) found.push(where + ': needs a <section data-box="' + box + '">');
  }
  for (const picture of source.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)) {
    if (picture[1].length < 40) found.push(where + ': picture ' + picture[2] + ' needs a fuller description');
  }
  return found;
}

// A "from" names a lesson, such as counting/03-overcount-then-divide. It has to exist.
function checkFrom(from, file, where) {
  const language = file.replace(/\\/g, '/').match(/^(.*?\/[^/]+)\/(?:units|contests)\//)?.[1];
  const [unit, lesson] = String(from).split('/');
  if (!language || !existsSync(language + '/units/' + unit + '/lessons/' + lesson + '.md')) {
    errors.push(where + ': from "' + from + '" doesn\'t match a lesson');
  }
}

// ---- Practice contest questions (one Markdown file each) ----
const contestsSeen = {};

function checkContestProblem(file, contest) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return errors.push(where + ': missing the --- settings block at the top');
  const data = parse(match[1]);
  const [question, solution] = match[2].split(/^## Solution\s*$/m);
  errors.push(...checkAllWriting(source, where));
  if (!question?.trim() || solution === undefined) return errors.push(where + ': needs a question and a "## Solution" section');
  // An AIME contest has no choices. Each answer is a whole number from 0 to 999, and the
  // solution ends with a line like **Answer: 42**.
  const settingsFile = join(file, '..', '..', 'contest.yaml');
  const style = existsSync(settingsFile) ? parse(readFileSync(settingsFile, 'utf8')).style : '';
  if (style === 'AIME') {
    if (data.choices) errors.push(where + ': an AIME question has no answer choices');
    if (!Number.isInteger(data.answer) || data.answer < 0 || data.answer > 999) {
      errors.push(where + ': an AIME answer must be a whole number from 0 to 999');
    }
    checkVerify(data.verify, String(data.answer), where);
    if (!data.verify) errors.push(where + ': needs verify code');
    if (!data.topic) errors.push(where + ': needs a topic');
    checkFrom(data.from, file, where);
    checkArithmetic(match[2], where);
    const line = solution.match(/\*\*Answer: (\d{1,3})\*\*/);
    if (!line || Number(line[1]) !== data.answer) errors.push(where + ': the solution must end with the answer line **Answer: ' + data.answer + '**');
    const seen = (contestsSeen[contest] ??= []);
    if (seen.some((other) => other.order === data.order)) errors.push(where + ': another question already uses order ' + data.order);
    seen.push(data);
    return;
  }
  const choices = (data.choices || []).map(normalize);
  if (choices.length !== 5) errors.push(where + ': a contest question needs exactly 5 choices');
  checkChoiceOrder(data.choices, where);
  if (new Set(choices).size !== choices.length) errors.push(where + ': two answer choices are the same');
  const correct = choices['ABCDE'.indexOf(data.answer)];
  if (correct === undefined) return errors.push(where + ': answer "' + data.answer + '" doesn\'t match any choice');
  checkVerify(data.verify, correct, where);
  if (!data.verify) errors.push(where + ': needs verify code');
  if (!data.topic) errors.push(where + ': needs a topic');
  checkFrom(data.from, file, where);
  checkArithmetic(match[2], where);
  const stated = solution.match(/\*\*Answer: \(([A-E])\) ([^*]+)\*\*/);
  if (!stated || stated[1] !== data.answer || normalize(stated[2]) !== correct) {
    errors.push(where + ': the solution must end with the answer line for (' + data.answer + ') ' + correct);
  }
  const orders = (contestsSeen[contest] ??= []);
  if (orders.some((seen) => seen.order === data.order)) errors.push(where + ': another question already uses order ' + data.order);
  orders.push(data);
}

// ---- Interactive problems (one Markdown file each) ----
function checkProblem(file) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    errors.push(where + ': missing the --- settings block at the top');
    return {};
  }

  const data = parse(match[1]);
  const body = match[2];
  const sections = sectionsOf(body);
  const { question, Hint: hint, Solution: solution } = sections;
  const gaps = checkAllWriting(source, where);

  if (hint === undefined || solution === undefined) {
    errors.push(where + ': needs "## Hint" and "## Solution" sections, in that order');
    return { data, gaps };
  }
  if (!question.trim()) errors.push(where + ': the question is empty');
  if (!hint.trim()) errors.push(where + ': the hint is empty');

  const choices = (data.choices || []).map(normalize);
  checkChoiceOrder(data.choices, where);
  const letters = 'ABCDEF';
  const correct = choices[letters.indexOf(data.answer)];
  if (correct === undefined) {
    errors.push(where + ': answer "' + data.answer + '" doesn\'t match any choice');
    return { data, gaps };
  }
  if (new Set(choices).size !== choices.length) errors.push(where + ': two answer choices are the same');

  checkVerify(data.verify, correct, where);
  checkArithmetic(body, where);
  Object.values(data.mistakes || {}).forEach((note) => checkArithmetic(note, where));

  const stated = solution.match(/\*\*(?:Answer|Respuesta): \(([A-F])\) ([^*]+)\*\*/);
  if (!stated) {
    errors.push(where + ': the solution must end with a line like **Answer: (C) 12**');
  } else if (stated[1] !== data.answer || normalize(stated[2]) !== correct) {
    errors.push(where + ': the solution says (' + stated[1] + ') ' + stated[2] + ' but the answer key says (' + data.answer + ') ' + correct);
  }
  for (const text of [hint, sections['Hint 2'] ?? '']) {
    if (text.includes('(' + data.answer + ') ' + correct)) errors.push(where + ': a hint gives away the answer');
  }

  const wrongLetters = letters.slice(0, choices.length).split('').filter((letter) => letter !== data.answer);
  const notes = data.mistakes || {};
  if (notes[data.answer]) errors.push(where + ': has a mistake note for the correct answer');
  for (const letter of Object.keys(notes)) {
    if (!wrongLetters.includes(letter)) errors.push(where + ': has a mistake note for ' + letter + ', which isn\'t a choice');
  }

  if (!sections['Hint 2']?.trim()) gaps.push(where + ': needs a "## Hint 2" section');
  if (!data.verify) gaps.push(where + ': needs verify code');
  if (!data.lesson && !data.from) gaps.push(where + ': needs a lesson: tag, or from: in a review unit');
  if (data.from) checkFrom(data.from, file, where);
  for (const letter of wrongLetters) {
    if (!notes[letter]?.trim()) gaps.push(where + ': needs a mistakes note for choice ' + letter);
  }
  return { data, gaps };
}

// ---- Printable problem sets (one YAML file each) ----
function checkProblemSet(file) {
  const where = relative('.', file);
  const data = parse(readFileSync(file, 'utf8'));
  checkArithmetic(data.teacherNote, where);
  (data.problems || []).forEach((problem, i) => {
    const label = `${where} problem ${i + 1}`;
    for (const field of ['question', 'answer', 'explanation']) {
      if (problem[field] === undefined || problem[field] === '') errors.push(`${label}: missing ${field}`);
    }
    checkVerify(problem.verify, problem.answer, label);
    checkArithmetic(problem.question, label);
    checkArithmetic(problem.explanation, label);
  });
}

// ---- Placement quiz and strategy questions (one YAML file each) ----
// Each question needs a verify line, an answer that's one of its choices, different
// choices, and (for strategy questions) a mistake note only on real, wrong choices.
function checkQuizFile(file, kind) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8');
  const data = parse(source);
  errors.push(...checkAllWriting(source, where));
  const letters = 'ABCDE';
  const levels = new Set();
  (data.questions || []).forEach((question, i) => {
    const label = where + ' question ' + (i + 1);
    const choices = (question.choices || []).map(normalize);
    checkChoiceOrder(question.choices, label);
    if (new Set(choices).size !== choices.length) errors.push(label + ': two answer choices are the same');
    const correct = choices[letters.indexOf(question.answer)];
    if (correct === undefined) return errors.push(label + ': answer "' + question.answer + '" doesn\'t match any choice');
    if (!question.verify) errors.push(label + ': needs verify code');
    checkVerify(question.verify, correct, label);
    for (const field of ['question', 'explanation', 'hint', 'solution']) {
      if (question[field]) checkArithmetic(question[field], label);
    }
    if (kind === 'placement') {
      levels.add(question.level);
      if (!question.explanation) errors.push(label + ': needs an explanation');
    } else {
      if (!question.hint || !question.solution) errors.push(label + ': needs a hint and a solution');
      const stated = String(question.solution || '').match(/\*\*Answer: \(([A-E])\) ([^*]+)\*\*/);
      if (!stated || stated[1] !== question.answer || normalize(stated[2]) !== correct) {
        errors.push(label + ': the solution must end with the answer line for (' + question.answer + ') ' + correct);
      }
      const notes = question.mistakes || {};
      if (notes[question.answer]) errors.push(label + ': has a mistake note for the correct answer');
      for (const letter of Object.keys(notes)) {
        if (!letters.slice(0, choices.length).includes(letter)) errors.push(label + ': has a mistake note for ' + letter + ', which isn\'t a choice');
        else checkArithmetic(notes[letter], label);
      }
    }
  });
  if (kind === 'placement' && levels.size < 3) errors.push(where + ': should have questions from at least 3 levels');
}

// ---- The Glossary (one YAML file) ----
// Every term needs a definition, and its word has to appear in the lesson it names,
// because that's where the lesson links to it.
function checkGlossary(file) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8');
  const folder = file.replace(/\\/g, '/').replace(/glossary\.ya?ml$/, '');
  errors.push(...checkAllWriting(source, where));
  const seen = new Set();
  for (const entry of parse(source).terms || []) {
    const label = where + ' "' + entry.term + '"';
    if (seen.has(entry.term.toLowerCase())) errors.push(label + ': appears twice');
    seen.add(entry.term.toLowerCase());
    if (!entry.definition) errors.push(label + ': needs a definition');
    checkArithmetic(entry.definition, label);
    if (entry.example) checkArithmetic(entry.example, label);
    const lessonFile = folder + 'units/' + String(entry.lesson).replace('/', '/lessons/') + '.md';
    if (!existsSync(lessonFile)) {
      errors.push(label + ': names lesson "' + entry.lesson + '", which doesn\'t exist');
      continue;
    }
    const text = readableText(readFileSync(lessonFile, 'utf8').replace(/\r\n/g, '\n')).replace(/\[([^\]]*)\]\([^)]*\)/g, ' ').replace(/^#+ .*$/gm, ' ');
    const words = [entry.term, ...(entry.forms || [])].map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!new RegExp('(^|[^\\p{L}\\p{N}])(' + words.join('|') + ')(?![\\p{L}\\p{N}])', 'iu').test(text)) {
      errors.push(label + ': the word doesn\'t appear in ' + entry.lesson + ', so nothing can link to it');
    }
  }
}

// ---- The Formulas page (one YAML file) ----
function checkFormulas(file) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8');
  const data = parse(source);
  const folder = file.replace(/\\/g, '/').replace(/formulas\.ya?ml$/, '');
  if (PLACEHOLDER.test(source)) errors.push(where + ': contains unfinished placeholder text');
  for (const word of source.matchAll(BANNED_WORDS)) errors.push(where + ': avoid the word "' + word[0] + '"');
  for (const section of data.sections) {
    for (const group of section.groups) {
      for (const { lesson: named, title, name } of [group, ...(group.items || [])]) {
        const [unit, lesson] = String(named).split('/');
        if (named && !existsSync(folder + 'units/' + unit + '/lessons/' + lesson + '.md')) {
          errors.push(where + ': "' + (title || name) + '" names lesson "' + named + '", which doesn\'t exist');
        }
      }
      for (const item of group.items || []) if (item.note) checkArithmetic(item.note, where);
    }
    section.examples.forEach((example, i) => {
      const label = where + ' ' + section.slug + ' example ' + (i + 1);
      checkVerify(example.verify, example.answer, label);
      checkArithmetic(example.solution, label);
    });
  }
}

// ---- The Machine Learning path (src/content/<lang>/ml/) ----
// Each topic has a lesson.md and a questions.yaml with two sets, `concepts` and `math`.
// Math questions need verify code. Concept questions are checked by a person.
const ML_MIN_QUESTIONS = 6;
// The deep-thinking set mixes scenario questions with choices and open questions with a model answer.
const ML_DEEP_CHOICE = 5;
const ML_DEEP_OPEN = 2;

function checkMlLesson(file) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const data = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!data) return errors.push(where + ': missing the --- settings block at the top');
  const settings = parse(data[1]);
  for (const field of ['title', 'summary', 'minutes']) {
    if (!settings[field]) errors.push(where + ': missing ' + field);
  }
  checkArithmetic(source, where);
  errors.push(...checkAllWriting(source, where));
  const words = readableText(source).split(/\s+/).filter(Boolean).length;
  if (words < 1000 || words > 2000) errors.push(where + ': has ' + words + ' words, and an ML lesson should have 1,000 to 2,000');
  if (!/\*\*The big idea/.test(source)) errors.push(where + ': needs a "**The big idea" statement');
  if (!/<details class="check">/.test(source)) errors.push(where + ': needs a check-yourself question');
  for (const box of ['deeper', 'traps', 'connections', 'summary']) {
    if (!source.includes('<section data-box="' + box + '">')) errors.push(where + ': needs a <section data-box="' + box + '">');
  }
  if ((source.match(/<details class="check">/g) || []).length < 2) errors.push(where + ': needs at least 2 check-yourself questions');
}

function checkMlQuestions(file) {
  const where = relative('.', file);
  const source = readFileSync(file, 'utf8');
  const data = parse(source);
  errors.push(...checkAllWriting(source, where));
  if (!existsSync(file.replace(/questions\.ya?ml$/, 'lesson.md'))) errors.push(where + ': the topic needs a lesson.md next to it');
  const slugs = new Set();
  const letters = 'ABCDEF';
  for (const set of ['concepts', 'math', 'deep']) {
    const all = data[set] || [];
    const isOpen = (question) => question.kind === 'open';
    const questions = all.filter((question) => !isOpen(question));
    if (set === 'deep') {
      const open = all.length - questions.length;
      if (questions.length < ML_DEEP_CHOICE) errors.push(where + ': the deep set has ' + questions.length + ' scenario questions, and needs at least ' + ML_DEEP_CHOICE);
      if (open < ML_DEEP_OPEN) errors.push(where + ': the deep set has ' + open + ' open questions, and needs at least ' + ML_DEEP_OPEN);
      if (all.some((question) => question.difficulty === 'easy')) errors.push(where + ': deep questions should be medium or hard');
      if (all.filter((question) => question.difficulty === 'hard').length < 2) errors.push(where + ': the deep set needs at least 2 hard questions');
    } else {
      if (all.length < ML_MIN_QUESTIONS) errors.push(where + ': the ' + set + ' set has ' + all.length + ' questions, and needs at least ' + ML_MIN_QUESTIONS);
      for (const level of ['easy', 'medium', 'hard']) {
        if (!all.some((question) => question.difficulty === level)) errors.push(where + ': the ' + set + ' set needs at least one ' + level + ' question');
      }
      if (all.some(isOpen)) errors.push(where + ': only the deep set can have open questions');
    }
    checkAnswerSpread(where + ' ' + set, questions);
    all.forEach((question, i) => {
      const label = where + ' ' + set + ' question ' + (i + 1);
      if (!question.slug) errors.push(label + ': needs a slug');
      else if (slugs.has(question.slug)) errors.push(label + ': slug "' + question.slug + '" is used twice');
      slugs.add(question.slug);
      for (const field of ['question', 'hint', 'solution']) {
        if (!String(question[field] ?? '').trim()) errors.push(label + ': needs a ' + field);
      }
      if (isOpen(question)) {
        // An open question has a model answer and its key points instead of choices.
        if ((question.keyPoints || []).length < 2) errors.push(label + ': an open question needs at least 2 keyPoints');
        if (question.choices || question.answer) errors.push(label + ': an open question has no choices or answer');
        for (const field of ['question', 'hint', 'hint2', 'solution']) {
          if (question[field]) checkArithmetic(question[field], label);
        }
        (question.keyPoints || []).forEach((point) => checkArithmetic(point, label));
        return;
      }
      const choices = (question.choices || []).map(normalize);
      checkChoiceOrder(question.choices, label);
      if (new Set(choices).size !== choices.length) errors.push(label + ': two answer choices are the same');
      const correct = choices[letters.indexOf(question.answer)];
      if (correct === undefined) return errors.push(label + ': answer "' + question.answer + '" doesn\'t match any choice');
      if (set === 'math' && !question.verify) errors.push(label + ': a math question needs verify code');
      if (question.verify) checkVerify(question.verify, correct, label);
      for (const field of ['question', 'hint', 'hint2', 'solution']) {
        if (question[field]) checkArithmetic(question[field], label);
      }
      const stated = String(question.solution || '').match(/\*\*Answer: \(([A-F])\) ([^*]+)\*\*/);
      if (!stated || stated[1] !== question.answer || normalize(stated[2]) !== correct) {
        errors.push(label + ': the solution must end with the answer line for (' + question.answer + ') ' + correct);
      }
      for (const text of [question.hint, question.hint2 ?? '']) {
        if (String(text).includes('(' + question.answer + ') ' + correct)) errors.push(label + ': a hint gives away the answer');
      }
      const notes = question.mistakes || {};
      const wrongLetters = letters.slice(0, choices.length).split('').filter((letter) => letter !== question.answer);
      if (notes[question.answer]) errors.push(label + ': has a mistake note for the correct answer');
      for (const letter of Object.keys(notes)) {
        if (!wrongLetters.includes(letter)) errors.push(label + ': has a mistake note for ' + letter + ', which isn\'t a choice');
        else checkArithmetic(notes[letter], label);
      }
      for (const letter of wrongLetters) {
        if (!String(notes[letter] ?? '').trim()) errors.push(label + ': needs a mistakes note for choice ' + letter);
      }
    });
  }
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// Guessing one letter shouldn't pay off, so correct answers need to be spread out.
function checkAnswerSpread(name, problems) {
  for (const letter of 'ABCDE') {
    const share = problems.filter((problem) => problem.answer === letter).length / (problems.length || 1);
    if (share > 0.4) errors.push(name + ': ' + Math.round(share * 100) + '% of the answers are ' + letter + ', so guessing that letter would pay off');
  }
}

const units = {};
const unitOf = (name) => (units[name] ??= { lessonGaps: [], lessonCount: 0, problemGaps: [], problems: [] });

for (const file of walk(root)) {
  const path = file.replace(/\\/g, '/');
  const inUnit = path.match(/^(.*\/units\/[^/]+)\/(lessons|problems)\/[^/]+\.md$/);
  const inContest = path.match(/\/contests\/([^/]+)\/problems\/[^/]+\.md$/);
  if (/\/ml\/[^/]+\/lesson\.md$/.test(path)) {
    checkMlLesson(file);
  } else if (/\/ml\/[^/]+\/questions\.ya?ml$/.test(path)) {
    checkMlQuestions(file);
  } else if (/\/ml\/path\.ya?ml$/.test(path)) {
    const source = readFileSync(file, 'utf8');
    errors.push(...checkAllWriting(source, relative('.', file)));
    try {
      parse(source);
    } catch (error) {
      errors.push(relative('.', file) + ': is not valid YAML (' + error.message.split('\n')[0] + ')');
    }
  } else if (inContest) {
    checkContestProblem(file, inContest[1]);
  } else if (inUnit && inUnit[2] === 'lessons') {
    const unit = unitOf(inUnit[1]);
    unit.lessonCount++;
    unit.lessonGaps.push(...(checkLesson(file, inUnit[1]) || []));
  } else if (inUnit) {
    const unit = unitOf(inUnit[1]);
    const { data, gaps: found = [] } = checkProblem(file);
    unit.problemGaps.push(...found);
    if (data) unit.problems.push({ ...data, where: relative('.', file) });
  } else if (/\/problem-sets\/[^/]+\.ya?ml$/.test(path)) {
    checkProblemSet(file);
  } else if (/\/formulas\.ya?ml$/.test(path)) {
    checkFormulas(file);
  } else if (/\/glossary\.ya?ml$/.test(path)) {
    checkGlossary(file);
  } else if (/\/placement\.ya?ml$/.test(path)) {
    checkQuizFile(file, 'placement');
  } else if (/\/strategy\.ya?ml$/.test(path)) {
    checkQuizFile(file, 'strategy');
  } else if (/\.md$/.test(path)) {
    const source = readFileSync(file, 'utf8');
    checkArithmetic(source, relative('.', file));
    gaps.push(...checkAllWriting(source, relative('.', file)));
  }
}

for (const [name, orders] of Object.entries(contestsSeen)) {
  if (orders.length !== 15 && orders.length !== 25) errors.push('contest ' + name + ': has ' + orders.length + ' questions, and a contest should have 15 or 25');
  checkAnswerSpread('contest ' + name, orders);
}

for (const [name, unit] of Object.entries(units)) {
  const seen = new Set();
  for (const problem of unit.problems) {
    if (seen.has(problem.order)) errors.push(problem.where + ': another problem already uses order ' + problem.order);
    seen.add(problem.order);
    if (problem.lesson && !(lessonsSeen[name] || []).includes(problem.lesson)) {
      errors.push(problem.where + ': lesson "' + problem.lesson + '" doesn\'t match a file in lessons/');
    }
  }
  const short = name.split('/').pop();
  checkAnswerSpread(short, unit.problems);
  const isReview = !unit.lessonCount;
  const lessonsDone = unit.lessonCount >= 3;
  const minProblems = isReview ? 20 : 30;
  const problemsDone = unit.problems.length >= minProblems;
  const count = (level) => unit.problems.filter((problem) => problem.difficulty === level).length;
  const share = (level) => count(level) / (unit.problems.length || 1);

  if (!isReview && !lessonsDone) unit.lessonGaps.push(short + ': has ' + unit.lessonCount + ' lessons, and a unit should have 3 to 5');
  if (unit.lessonCount > 5) unit.lessonGaps.push(short + ': has ' + unit.lessonCount + ' lessons, and a unit should have 3 to 5');
  if (!problemsDone) unit.problemGaps.push(short + ': has ' + unit.problems.length + ' problems, and a unit should have at least ' + minProblems);
  if (share('easy') < 0.2 || share('easy') > 0.4) unit.problemGaps.push(short + ': ' + count('easy') + ' easy problems is outside the 30% target');
  if (share('medium') < 0.35 || share('medium') > 0.55) unit.problemGaps.push(short + ': ' + count('medium') + ' medium problems is outside the 45% target');
  if (share('hard') < 0.15 || share('hard') > 0.35) unit.problemGaps.push(short + ': ' + count('hard') + ' hard problems is outside the 25% target');
  for (const lesson of lessonsSeen[name] || []) {
    const tagged = unit.problems.filter((problem) => problem.lesson === lesson).length;
    if (tagged < 2) unit.problemGaps.push(short + '/' + lesson + ': has ' + tagged + ' "try it now" problems, and needs at least 2');
  }
  (lessonsDone || REQUIRE_FULL_STANDARD ? errors : gaps).push(...unit.lessonGaps);
  (problemsDone || REQUIRE_FULL_STANDARD ? errors : gaps).push(...unit.problemGaps);
}

// ---- Lesson videos (src/content/en/videos.yaml) ----
// Every English lesson needs at least one video, and every entry has to name a real lesson.
const videoFile = join(root, 'en', 'videos.yaml');
if (existsSync(videoFile)) {
  const where = relative('.', videoFile);
  const entries = parse(readFileSync(videoFile, 'utf8')).lessons || {};
  const ids = new Set();
  for (const [key, list] of Object.entries(entries)) {
    // Keys are unit/lesson for the math pathway, or ml/<topic> for the Machine Learning path.
    const [unit, lesson] = key.split('/');
    const lessonFile = unit === 'ml' ? join(root, 'en', 'ml', lesson, 'lesson.md') : join(root, 'en', 'units', unit, 'lessons', lesson + '.md');
    if (!existsSync(lessonFile)) errors.push(where + ': "' + key + '" doesn\'t match a lesson');
    for (const video of list || []) {
      if (!/^[\w-]{11}$/.test(String(video.id))) errors.push(where + ': "' + key + '" has a video id that isn\'t 11 characters');
      if (!video.title || !video.channel) errors.push(where + ': "' + key + '" needs a title and channel for every video');
      if (ids.has(key + video.id)) errors.push(where + ': "' + key + '" lists the same video twice');
      ids.add(key + video.id);
    }
  }
  const mlFolder = join(root, 'en', 'ml');
  for (const topic of existsSync(mlFolder) ? readdirSync(mlFolder) : []) {
    if (existsSync(join(mlFolder, topic, 'lesson.md')) && !entries['ml/' + topic]?.length) errors.push(where + ': ML lesson ' + topic + ' needs a video');
  }
  for (const [name, lessons] of Object.entries(lessonsSeen)) {
    const unit = name.split('/').pop();
    if (!/\/en\/units\//.test(name.replace(/\\/g, '/'))) continue;
    for (const lesson of lessons) {
      if (!entries[unit + '/' + lesson]?.length) errors.push(where + ': lesson ' + unit + '/' + lesson + ' needs a video');
    }
  }
}

// ---- Lesson diagrams: each one draws at every slider position, and each one a lesson asks for exists ----
const diagrams = await checkDiagrams();
errors.push(...diagrams.errors);
for (const file of walk(root).filter((name) => name.endsWith('.md'))) {
  for (const [, alt, id] of readFileSync(file, 'utf8').matchAll(/!\[([^\]]*)\]\(\/diagrams\/([^)\s]*)\)/g)) {
    if (!diagrams.ids.has(id)) errors.push(`${relative('.', file)}: no diagram called ${id} in src/diagrams/`);
    if (alt.length < 30) errors.push(`${relative('.', file)}: diagram ${id} needs a longer description between the brackets`);
  }
}

warnings.forEach((warning) => console.warn(`WARNING  ${warning}`));
if (listGaps) gaps.forEach((gap) => console.log(`GAP      ${gap}`));
errors.forEach((error) => console.error(`ERROR    ${error}`));
console.log(
  `\nAnswer check: ${counts.checked} answers confirmed by code, ${counts.unchecked} without verify code, ` +
    `${counts.arithmetic} formulas checked, ${diagrams.ids.size} diagrams drawn, ${errors.length} errors, ` +
    `${gaps.length} gaps in units still being upgraded.`,
);
if (errors.length) process.exit(1);
