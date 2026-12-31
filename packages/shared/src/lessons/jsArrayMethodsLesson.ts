import { Lesson } from '../types';

export const jsArrayMethodsLesson: Lesson = {
  id: 'js-array-methods',
  slug: 'js-map-filter-reduce',
  moduleId: 'javascript',
  title: 'map(), filter(), and reduce(): Visualizing Array Transforms',
  summary:
    'Watch an array transform item by item without mutating the original data. Step through each iteration to understand callbacks, boolean tests, and accumulators.',
  difficulty: 'beginner',
  estimatedMinutes: 18,
  demoType: 'js-array-methods',
  isInteractive: true,
  objectives: [
    'Visualize how map() transforms every element into a brand-new array of the same length.',
    'See how filter() keeps only items where the callback returns true.',
    'Trace how reduce() folds an entire array into one single value using an accumulator.',
    'Know when to use each method instead of a manual for loop.',
  ],
  whatIsIt:
    'map(), filter(), and reduce() are built-in JavaScript array methods that accept a callback function. Instead of writing manual index loops and pushing into temporary arrays, they express your intent clearly and return new results without mutating the original array.',
  whyDoWeNeedIt:
    'React, Redux, and modern JavaScript rely heavily on immutable data transforms. Rendering lists uses map(), searching or removing items uses filter(), and computing totals (like a shopping cart sum) uses reduce().',
  problemItSolves:
    'Manual for loops mix iteration boilerplate (let i = 0; i < arr.length; i++) with business logic and make it easy to accidentally mutate arrays in place. These methods separate what you want to do from how the loop runs.',
  howItWorksInternally: [
    'JavaScript allocates a new result array (for map/filter) or initializes an accumulator value (for reduce).',
    'It loops from index 0 to array.length - 1.',
    'On each iteration, it invokes your callback with (item, index, array) — or (acc, item, index) for reduce.',
    'map() pushes the returned transformed value into the new array.',
    'filter() checks truthiness of the returned value; if true, it pushes the original item.',
    'reduce() replaces the accumulator with whatever your callback returns.',
    'The original array remains completely unchanged.',
  ],
  realWorldAnalogy: {
    title: 'An Assembly Line',
    description:
      'map() is a paint booth: every car enters and leaves transformed. filter() is quality control: only cars that pass inspection move forward. reduce() is a shipping clerk counting the total value of all cars into one single number.',
  },
  realWorldExample:
    'In an e-commerce checkout page: filter() keeps only in-stock cart items, map() renders each product card row, and reduce() calculates the final subtotal.',
  flowNodes: [
    {
      id: 'arr-input',
      label: 'Original Array',
      subtitle: 'Never mutated',
      kind: 'store',
      x: 40,
      y: 120,
    },
    {
      id: 'arr-loop',
      label: 'Iteration Loop',
      subtitle: 'index = 0 .. length-1',
      kind: 'event',
      x: 245,
      y: 45,
    },
    {
      id: 'arr-callback',
      label: 'Callback Runs',
      subtitle: 'Transform / Test / Fold',
      kind: 'action',
      x: 455,
      y: 45,
    },
    {
      id: 'arr-output',
      label: 'New Result',
      subtitle: 'Array or single value',
      kind: 'ui',
      x: 660,
      y: 120,
    },
    {
      id: 'arr-acc',
      label: 'Accumulator',
      subtitle: 'Tracks running output',
      kind: 'reducer',
      x: 455,
      y: 205,
    },
    {
      id: 'arr-immutable',
      label: 'Original Safe',
      subtitle: 'Same values as start',
      kind: 'selector',
      x: 245,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 'ae-1', source: 'arr-input', target: 'arr-loop', label: 'reads' },
    { id: 'ae-2', source: 'arr-loop', target: 'arr-callback', label: 'item' },
    { id: 'ae-3', source: 'arr-callback', target: 'arr-acc', label: 'returns' },
    { id: 'ae-4', source: 'arr-acc', target: 'arr-output', label: 'final' },
    { id: 'ae-5', source: 'arr-input', target: 'arr-immutable', label: 'unchanged' },
    { id: 'ae-6', source: 'arr-immutable', target: 'arr-output', label: 'immutable' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Start with an immutable input array',
      description: 'We begin with prices = [10, 25, 40, 15]. None of these values will be edited in place.',
      activeNodeId: 'arr-input',
      highlightedLines: [1],
      stateSnapshotLabel: 'Original Array',
      stateSnapshot: { prices: [10, 25, 40, 15], result: [] },
    },
    {
      stepIndex: 1,
      title: '2. Engine picks the next element',
      description: 'JavaScript passes element at index 0 (value 10) into your callback.',
      activeNodeId: 'arr-loop',
      activeEdgeId: 'ae-1',
      highlightedLines: [3],
      stateSnapshotLabel: 'Iteration 0',
      stateSnapshot: { index: 0, item: 10 },
    },
    {
      stepIndex: 2,
      title: '3. Callback executes transformation',
      description: 'For map((n) => n * 2), 10 becomes 20. For filter((n) => n >= 20), 10 returns false.',
      activeNodeId: 'arr-callback',
      activeEdgeId: 'ae-2',
      highlightedLines: [3, 6],
      stateSnapshotLabel: 'Callback Return',
      stateSnapshot: { input: 10, mapOutput: 20, filterKeep: false },
    },
    {
      stepIndex: 3,
      title: '4. Accumulator records running output',
      description: 'For reduce((sum, n) => sum + n, 0), sum updates from 0 to 10.',
      activeNodeId: 'arr-acc',
      activeEdgeId: 'ae-3',
      highlightedLines: [9],
      stateSnapshotLabel: 'Running State',
      stateSnapshot: { sum: 10, remainingItems: 3 },
    },
    {
      stepIndex: 4,
      title: '5. Final result returned safely',
      description: 'A brand-new array or single total is returned while prices remains [10, 25, 40, 15].',
      activeNodeId: 'arr-output',
      activeEdgeId: 'ae-4',
      highlightedLines: [11],
      stateSnapshotLabel: 'Completed',
      stateSnapshot: {
        original: [10, 25, 40, 15],
        doubled: [20, 50, 80, 30],
        overTwenty: [25, 40],
        total: 90,
      },
    },
  ],
  codeExamples: [
    {
      id: 'array-methods-code',
      title: 'arrayMethods.ts',
      filename: 'arrayMethods.ts',
      language: 'typescript',
      code: `const prices = [10, 25, 40, 15];

const doubled = prices.map((price) => price * 2);

const premium = prices.filter((price) => price >= 20);

const total = prices.reduce((sum, price) => sum + price, 0);

console.log({ prices, doubled, premium, total });`,
      output: '{ prices: [10, 25, 40, 15], doubled: [20, 50, 80, 30], premium: [25, 40], total: 90 }',
      lineExplanations: [
        {
          lines: [1],
          title: 'Source array',
          explanation: 'Original data stays intact across all three operations.',
          keywords: ['const', 'immutability'],
        },
        {
          lines: [3],
          title: 'map() transforms every item',
          explanation: 'Always returns a new array with the exact same length as prices.',
          keywords: ['map', 'callback'],
        },
        {
          lines: [5],
          title: 'filter() keeps matching items',
          explanation: 'Expects a boolean return value. Items returning false are skipped.',
          keywords: ['filter', 'predicate'],
        },
        {
          lines: [7],
          title: 'reduce() folds into one value',
          explanation: 'Takes a callback (accumulator, current) and an initial value (0).',
          keywords: ['reduce', 'accumulator'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-map-no-return',
      title: 'Forgetting return inside map() curly braces',
      wrongCode: `const doubled = prices.map((p) => { p * 2; });`,
      rightCode: `const doubled = prices.map((p) => p * 2);`,
      whyItMatters:
        'Using curly braces without an explicit return produces an array full of undefined values.',
    },
    {
      id: 'cm-reduce-no-init',
      title: 'Omitting the initial value in reduce()',
      wrongCode: `items.reduce((sum, item) => sum + item.price);`,
      rightCode: `items.reduce((sum, item) => sum + item.price, 0);`,
      whyItMatters:
        'Without an initial value, reduce throws a TypeError on empty arrays and starts with an object instead of a number.',
    },
  ],
  exercises: [
    {
      id: 'ex-chain-filter-map',
      title: 'Chain filter() and map()',
      difficulty: 'beginner',
      prompt:
        'From prices = [10, 25, 40, 15], keep only items >= 20 and apply a 10% discount to each kept item.',
      hints: [
        'Start with prices.filter((p) => p >= 20).',
        'Chain .map((p) => p * 0.9) on the filtered result.',
      ],
      solutionCode: `const discounted = prices\n  .filter((p) => p >= 20)\n  .map((p) => p * 0.9);`,
    },
  ],
  quiz: [
    {
      id: 'q-js-arr-1',
      question: 'Which method always returns a new array of the exact same length?',
      options: [
        { id: 'a', label: 'filter()' },
        { id: 'b', label: 'map()' },
        { id: 'c', label: 'reduce()' },
        { id: 'd', label: 'find()' },
      ],
      correctOptionId: 'b',
      explanation: 'map() invokes your callback once per element and collects every returned value.',
    },
    {
      id: 'q-js-arr-2',
      question: 'What is the second argument passed to reduce(callback, initialValue)?',
      options: [
        { id: 'a', label: 'The starting value of the accumulator' },
        { id: 'b', label: 'The maximum number of iterations' },
        { id: 'c', label: 'The index to stop looping at' },
        { id: 'd', label: 'Whether to mutate the original array' },
      ],
      correctOptionId: 'a',
      explanation: 'The initialValue seeds the accumulator before iteration 0 runs.',
    },
  ],
};
