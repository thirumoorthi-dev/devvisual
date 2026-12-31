import { Lesson } from '../types';

export const jsClosuresLesson: Lesson = {
  id: 'js-closures',
  slug: 'js-closures-lexical-environment',
  moduleId: 'javascript',
  title: 'Closures: How Functions Remember Their Backpack',
  summary:
    'See how a function returned from another function keeps private access to outer variables long after the outer function finished running.',
  difficulty: 'intermediate',
  estimatedMinutes: 16,
  demoType: 'js-closures',
  isInteractive: true,
  objectives: [
    'Define a closure in simple terms using the lexical backpack analogy.',
    'Explain how two counters created by makeCounter() maintain independent private counts.',
    'Connect closures directly to React hooks and stale-closure bugs in useEffect.',
  ],
  whatIsIt:
    'A closure is created whenever an inner function remembers variables from its outer function even after the outer function has already returned.',
  whyDoWeNeedIt:
    'Closures power private state, factory functions, debouncers, event handlers, and almost every React hook callback you write.',
  problemItSolves:
    'Without closures, every counter or event handler would need messy global variables that overwrite each other.',
  howItWorksInternally: [
    'Calling makeCounter() creates a fresh lexical environment containing let count = 0.',
    'The returned inner function carries a hidden reference (backpack) to that exact environment.',
    'Even after makeCounter() pops off the Call Stack, JS garbage collection keeps count alive because the inner function still references it.',
    'Calling makeCounter() a second time creates a completely separate backpack.',
  ],
  realWorldAnalogy: {
    title: 'A Backpack Attached to a Function',
    description:
      'When an inner function leaves home (outer function returns), it packs the outer variables it needs into a private backpack. Two calls to makeCounter() produce two functions with two separate backpacks.',
  },
  realWorldExample:
    'Event listeners, debounce/throttle helpers, and React state updaters inside useEffect rely on closures every day.',
  flowNodes: [
    { id: 'cl-outer', label: 'makeCounter()', subtitle: 'Creates count = 0', kind: 'action', x: 40, y: 120 },
    { id: 'cl-backpack', label: 'Lexical Backpack', subtitle: 'Private count kept alive', kind: 'store', x: 290, y: 45 },
    { id: 'cl-fn', label: 'Returned Function', subtitle: '() => ++count', kind: 'ui', x: 290, y: 205 },
    { id: 'cl-call', label: 'counter()', subtitle: 'Reads & updates backpack', kind: 'event', x: 560, y: 120 },
  ],
  flowEdges: [
    { id: 'cl-e1', source: 'cl-outer', target: 'cl-backpack', label: 'allocates' },
    { id: 'cl-e2', source: 'cl-outer', target: 'cl-fn', label: 'returns' },
    { id: 'cl-e3', source: 'cl-fn', target: 'cl-call', label: 'invoked' },
    { id: 'cl-e4', source: 'cl-backpack', target: 'cl-call', label: 'remembers' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Call makeCounter()',
      description: 'Outer function creates private let count = 0.',
      activeNodeId: 'cl-outer',
      highlightedLines: [1, 2],
      stateSnapshotLabel: 'Scope',
      stateSnapshot: { count: 0 },
    },
    {
      stepIndex: 1,
      title: '2. Return inner function with backpack',
      description: 'Returned function retains a private reference to count.',
      activeNodeId: 'cl-backpack',
      activeEdgeId: 'cl-e1',
      highlightedLines: [3, 4, 5],
      stateSnapshotLabel: 'Backpack',
      stateSnapshot: { counterA_backpack: { count: 0 } },
    },
    {
      stepIndex: 2,
      title: '3. Invoke counter() later',
      description: 'Even though makeCounter() already finished, count increments cleanly.',
      activeNodeId: 'cl-call',
      activeEdgeId: 'cl-e4',
      highlightedLines: [4],
      stateSnapshotLabel: 'Updated',
      stateSnapshot: { counterA_backpack: { count: 1 } },
    },
  ],
  codeExamples: [
    {
      id: 'closure-code',
      title: 'closures.js',
      filename: 'closures.js',
      language: 'javascript',
      code: `function makeCounter(start = 0) {
  let count = start;
  return function increment() {
    count += 1;
    return count;
  };
}

const counterA = makeCounter(0);
const counterB = makeCounter(10);

console.log(counterA());
console.log(counterB());`,
      output: '1 and 11 (two independent private backpacks)',
      lineExplanations: [
        {
          lines: [2],
          title: 'Private outer variable',
          explanation: 'No external code can touch count directly — only increment() can.',
          keywords: ['lexical scope', 'privacy'],
        },
        {
          lines: [9, 10],
          title: 'Independent closure instances',
          explanation: 'Each call to makeCounter creates a separate lexical environment.',
          keywords: ['closure', 'factory'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-stale-closure',
      title: 'Stale closure inside useEffect interval',
      wrongCode: `useEffect(() => {\n  setInterval(() => setCount(count + 1), 1000);\n}, []);`,
      rightCode: `useEffect(() => {\n  const id = setInterval(() => setCount((c) => c + 1), 1000);\n  return () => clearInterval(id);\n}, []);`,
      whyItMatters: 'An empty dependency array traps the initial count (0) forever inside the closure.',
    },
  ],
  exercises: [
    {
      id: 'ex-multiplier',
      title: 'Create a multiplyBy(factor) closure',
      difficulty: 'beginner',
      prompt: 'Write a function multiplyBy(factor) that returns a new function multiplying its input by factor.',
      hints: ['return (num) => num * factor;'],
      solutionCode: `const multiplyBy = (factor) => (num) => num * factor;\nconst double = multiplyBy(2);`,
    },
  ],
  quiz: [
    {
      id: 'q-js-cl-1',
      question: 'If counterA = makeCounter(0) and counterB = makeCounter(10), what happens when you call counterA() twice?',
      options: [
        { id: 'a', label: 'counterA returns 1 then 2; counterB is still 10' },
        { id: 'b', label: 'Both counters share the same variable and become 12' },
        { id: 'c', label: 'count is deleted after makeCounter returns' },
        { id: 'd', label: 'JavaScript throws a ReferenceError' },
      ],
      correctOptionId: 'a',
      explanation: 'Each makeCounter() invocation creates its own independent closure environment.',
    },
  ],
};
