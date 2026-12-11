// Interface text for the Machine Learning path at /ml/. The path is English only for
// now (see `untranslated` in config.ts), so this file has no Spanish twin yet.
export const mlText = {
  title: 'Machine Learning Path',
  description:
    'A free path from the math behind machine learning to neural networks, transformers, and generative models, with concept and math questions for every topic.',
  intro:
    'This path teaches how machine learning works, one topic at a time. Every topic has an in-depth lesson and three sets of practice questions:',
  setsIntro: [
    { name: 'Concepts', text: 'what the ideas mean, when to use them, and what goes wrong.' },
    { name: 'Math', text: 'the calculations behind them, worked out by hand with small numbers.' },
    {
      name: 'Deep thinking',
      text: 'realistic situations with no textbook answer, plus open questions to reason through before you compare with a model answer.',
    },
  ],
  prereq:
    'The math questions use algebra, a little probability, and some derivatives. Level 1 teaches the pieces you need, so start there if those words are new.',
  sources:
    'The topic order follows the Machine Learning Terms & Concepts glossary and the chapters of Understanding Deep Learning by Simon J. D. Prince, which is free to read at udlbook.com. Every lesson and question here is original.',
  listLabel: (level: string) => `Topics in ${level}, in order`,
  start: 'Start this topic',
  comingSoon: 'Coming soon',
  levelStatus: (solved: string, total: string) => `${solved} of ${total} questions solved`,
  setName: { concepts: 'Concept', math: 'Math', deep: 'Deep thinking' },
  setTitle: (set: string, unit: string) => `${unit}: ${set} questions`,
  setDescription: (set: 'concepts' | 'math' | 'deep', unit: string) =>
    ({
      concepts: `Practice questions about what the ideas in ${unit} mean and when to use them, with hints and full explanations.`,
      math: `Practice questions on the math behind ${unit}, worked out by hand, with hints and full solutions.`,
      deep: `Real-world scenarios and open questions about ${unit} that test how deeply you understand it, with model answers.`,
    })[set],
  setBlurb: {
    concepts: 'Check that you understand what each idea means and when to use it.',
    math: 'Work out the numbers by hand. Scratch paper helps.',
    deep: 'Situations from real projects, plus open questions with no single right answer. Reason it through before you look.',
  },
  open: {
    pill: 'Open question',
    notesLabel: 'Your thinking (stays on this page, nothing is saved or sent)',
    showAnswer: 'Show a model answer',
    hideAnswer: 'Hide the model answer',
    keyPoints: 'A strong answer covers:',
    markDone: 'I thought it through',
    done: 'Done',
    doneFeedback: 'Marked as done. Compare your thinking with the key points if you have not yet.',
    alreadyDone: 'You already marked this one as done.',
  },
  practiceTitle: 'Practice',
  toSet: (set: string) => `${set} questions`,
  reading: 'Read more:',
  backToPath: 'Back to the Machine Learning Path',
  backToTopic: (unit: string) => `Back to the lesson: ${unit}`,
  otherSet: (set: string) => `Try the ${set} questions`,
  noScriptOpen: 'Marking open questions as done needs JavaScript, but the model answers still work.',
  nextTopic: (unit: string) => `Next topic: ${unit}`,
  finishedTitle: 'Set finished!',
  finishedText: 'You solved every question in this set.',
  eyebrow: (level: string) => `Machine Learning Path · ${level}`,
  intoTheSet: 'Answer each question, then check it. Wrong answers explain what probably went wrong, and every question has hints and a full explanation.',
  sitemapHeading: 'Machine Learning Path',
};
