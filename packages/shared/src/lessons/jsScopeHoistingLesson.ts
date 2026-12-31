import { Lesson } from '../types';

export const jsScopeHoistingLesson: Lesson = {
  id: 'js-scope-hoisting',
  slug: 'js-var-let-const-scope-hoisting',
  moduleId: 'javascript',
  title: 'Variables (var, let, const), Scope & Hoisting',
  summary:
    'Understand where variables live, why var leaks out of if-blocks, and why let/const throw a ReferenceError in the Temporal Dead Zone before declaration.',
  difficulty: 'beginner',
  estimatedMinutes: 15,
  demoType: 'js-scope-hoisting',
  isInteractive: true,
  objectives: [
    'Distinguish global, function, and block scope.',
    'Explain why modern JavaScript prefers const by default and let when reassigning.',
    'Visualize hoisting and the Temporal Dead Zone (TDZ) for let and const.',
  ],
  whatIsIt:
    'Scope defines where a variable is visible in your code. Hoisting is JavaScript’s creation phase where declarations are registered in memory before the first line executes.',
  whyDoWeNeedIt:
    'Most mysterious beginner bugs — like reading undefined unexpectedly or loop variables sharing the wrong value — come from misunderstanding var vs let/const scoping.',
  problemItSolves:
    'Using const and let prevents accidental overwrites, keeps variables locked inside their { } block, and fails fast if you read a variable before declaring it.',
  howItWorksInternally: [
    'Before executing code, JS enters the Creation Phase and registers declarations in scope.',
    'var is hoisted to the nearest function/global scope and initialized to undefined.',
    'let and const are hoisted to their nearest { } block but remain uninitialized in the Temporal Dead Zone (TDZ).',
    'Reading a let/const variable inside the TDZ throws a ReferenceError immediately.',
  ],
  realWorldAnalogy: {
    title: 'Glass Rooms vs Opaque Rooms',
    description:
      'const and let stay locked inside the { } block room where you created them. var ignores block walls like an open hallway and leaks into the whole function.',
  },
  realWorldExample:
    'In React components, const keeps hook outputs and handlers immutable within a render pass so nothing accidentally reassigns them mid-component.',
  flowNodes: [
    { id: 'sh-creation', label: 'Creation Phase', subtitle: 'Registers declarations', kind: 'cache', x: 40, y: 120 },
    { id: 'sh-var', label: 'var (undefined)', subtitle: 'Function scoped', kind: 'event', x: 280, y: 45 },
    { id: 'sh-let', label: 'let / const (TDZ)', subtitle: 'Block scoped', kind: 'reducer', x: 280, y: 205 },
    { id: 'sh-exec', label: 'Execution Phase', subtitle: 'Assigns real values', kind: 'ui', x: 540, y: 120 },
  ],
  flowEdges: [
    { id: 'sh-e1', source: 'sh-creation', target: 'sh-var', label: 'hoists' },
    { id: 'sh-e2', source: 'sh-creation', target: 'sh-let', label: 'TDZ' },
    { id: 'sh-e3', source: 'sh-var', target: 'sh-exec', label: 'runs' },
    { id: 'sh-e4', source: 'sh-let', target: 'sh-exec', label: 'initializes' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Creation phase scans declarations',
      description: 'JavaScript finds all var, let, and const names before executing line 1.',
      activeNodeId: 'sh-creation',
      highlightedLines: [1, 2, 3],
      stateSnapshotLabel: 'Memory',
      stateSnapshot: { varA: 'undefined', letB: '<TDZ>' },
    },
    {
      stepIndex: 1,
      title: '2. Reading var before declaration returns undefined',
      description: 'No error is thrown for var — this often hides typos and ordering bugs.',
      activeNodeId: 'sh-var',
      activeEdgeId: 'sh-e1',
      highlightedLines: [1],
      stateSnapshotLabel: 'Output',
      stateSnapshot: { result: 'undefined' },
    },
    {
      stepIndex: 2,
      title: '3. Reading let/const inside TDZ throws early',
      description: 'Safe failure: JavaScript stops you immediately with ReferenceError.',
      activeNodeId: 'sh-let',
      activeEdgeId: 'sh-e2',
      highlightedLines: [2],
      stateSnapshotLabel: 'Output',
      stateSnapshot: { error: 'ReferenceError: Cannot access before initialization' },
    },
  ],
  codeExamples: [
    {
      id: 'scope-code',
      title: 'scopeAndHoisting.js',
      filename: 'scopeAndHoisting.js',
      language: 'javascript',
      code: `console.log(oldVar);
var oldVar = 'hello';

if (true) {
  var leaked = 'visible outside block';
  let safe = 'stays inside block';
  const fixed = 'cannot reassign';
}

console.log(leaked);`,
      output: 'undefined -> "visible outside block" (safe & fixed are block-scoped)',
      lineExplanations: [
        {
          lines: [1, 2],
          title: 'var hoisting quirk',
          explanation: 'var is initialized to undefined during creation instead of throwing an error.',
          keywords: ['var', 'hoisting'],
        },
        {
          lines: [5, 6, 7],
          title: 'Block scoping',
          explanation: 'let and const stay inside the { } block; var leaks outside the if statement.',
          keywords: ['let', 'const', 'block scope'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-var-default',
      title: 'Using var instead of const/let in modern JS',
      wrongCode: `for (var i = 0; i < 3; i++) { ... }`,
      rightCode: `for (let i = 0; i < 3; i++) { ... }`,
      whyItMatters: 'var leaks i out of the loop and breaks async callbacks inside loops.',
    },
  ],
  exercises: [
    {
      id: 'ex-const-vs-let',
      title: 'Choose const or let',
      difficulty: 'beginner',
      prompt: 'Replace var in a loop counter and a fixed API base URL with the right keywords.',
      hints: ['Use const for values that never reassign; let for loop counters.'],
      solutionCode: `const API_URL = '/api';\nfor (let i = 0; i < 5; i++) {}`,
    },
  ],
  quiz: [
    {
      id: 'q-js-scope-1',
      question: 'Which keyword stays trapped inside an if { ... } block?',
      options: [
        { id: 'a', label: 'var' },
        { id: 'b', label: 'let and const' },
        { id: 'c', label: 'Only var' },
        { id: 'd', label: 'None of them' },
      ],
      correctOptionId: 'b',
      explanation: 'let and const are block-scoped, while var ignores block boundaries.',
    },
  ],
};
