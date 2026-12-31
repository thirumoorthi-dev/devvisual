import { Lesson } from '../types';

export const jsDestructuringSpreadLesson: Lesson = {
  id: 'js-destructuring-spread',
  slug: 'js-destructuring-spread-immutability',
  moduleId: 'javascript',
  title: 'Destructuring, Spread & Rest: Immutable Updates',
  summary:
    'Learn how ...spread creates new object/array references that React and Redux detect, and how destructuring extracts props and API fields cleanly.',
  difficulty: 'beginner',
  estimatedMinutes: 14,
  demoType: 'js-destructuring-spread',
  isInteractive: true,
  objectives: [
    'Unpack object properties and array items concisely with destructuring.',
    'Copy and update objects/arrays immutably using the spread operator (...).',
    'Explain why React and Redux care about oldRef !== newRef equality checks.',
  ],
  whatIsIt:
    'Destructuring pulls values out of objects or arrays into variables. Spread (...) copies elements into a brand-new object or array. Rest (...) collects remaining items into one variable.',
  whyDoWeNeedIt:
    'React and Redux compare object references using Object.is(oldState, newState). If you mutate an object in place, the reference stays the same and the UI fails to update.',
  problemItSolves:
    'Instead of verbose Object.assign() calls or repetitive user.name, user.email lines, destructuring and spread make immutable updates one crisp line.',
  howItWorksInternally: [
    'const next = { ...prev, role: "Dev" } allocates a brand-new object in memory.',
    'All own enumerable properties from prev are copied into next.',
    'Later keys (role: "Dev") override earlier copied keys.',
    'prev !== next is true, so React/Redux detects the update immediately.',
  ],
  realWorldAnalogy: {
    title: 'Photocopying a Contract Before Editing',
    description:
      'Mutation scribbles on the original signed contract (same document ID). Spread photocopies the contract onto a fresh sheet and writes the change there — both versions remain clean and easy to compare.',
  },
  realWorldExample:
    'Every React props signature ({ title, onClick }), Redux update, and API payload override uses destructuring and spread.',
  flowNodes: [
    { id: 'ds-orig', label: 'Original Object', subtitle: 'Memory ref #A1', kind: 'store', x: 40, y: 120 },
    { id: 'ds-spread', label: '{ ...user, role }', subtitle: 'Shallow copy + override', kind: 'action', x: 300, y: 45 },
    { id: 'ds-mutate', label: 'user.role = ...', subtitle: 'Same ref #A1', kind: 'event', x: 300, y: 205 },
    { id: 'ds-check', label: 'oldRef === newRef?', subtitle: 'React change check', kind: 'selector', x: 560, y: 120 },
  ],
  flowEdges: [
    { id: 'ds-e1', source: 'ds-orig', target: 'ds-spread', label: 'copy' },
    { id: 'ds-e2', source: 'ds-orig', target: 'ds-mutate', label: 'edit' },
    { id: 'ds-e3', source: 'ds-spread', target: 'ds-check', label: 'false (re-render!)' },
    { id: 'ds-e4', source: 'ds-mutate', target: 'ds-check', label: 'true (ignored!)' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Start with original user object (#A1)',
      description: 'Object sits at memory reference #A1.',
      activeNodeId: 'ds-orig',
      highlightedLines: [1],
      stateSnapshotLabel: 'Reference',
      stateSnapshot: { ref: '#A1', role: 'Intern' },
    },
    {
      stepIndex: 1,
      title: '2. Spread creates brand-new object (#B2)',
      description: '{ ...user, role: "Junior Dev" } copies properties into #B2.',
      activeNodeId: 'ds-spread',
      activeEdgeId: 'ds-e1',
      highlightedLines: [3],
      stateSnapshotLabel: 'New Reference',
      stateSnapshot: { originalRef: '#A1', updatedRef: '#B2' },
    },
    {
      stepIndex: 2,
      title: '3. Equality check sees change',
      description: 'Because #A1 !== #B2, React knows the data changed and re-renders.',
      activeNodeId: 'ds-check',
      activeEdgeId: 'ds-e3',
      highlightedLines: [5],
      stateSnapshotLabel: 'Result',
      stateSnapshot: { sameReference: false, reactUpdates: true },
    },
  ],
  codeExamples: [
    {
      id: 'spread-code',
      title: 'spreadAndDestructure.ts',
      filename: 'spreadAndDestructure.ts',
      language: 'typescript',
      code: `const user = { name: 'Ananya', role: 'Intern', city: 'Chennai' };

const promoted = { ...user, role: 'Junior Dev' };

const { name, ...rest } = promoted;

console.log(user === promoted);`,
      output: 'false (brand-new object reference created safely)',
      lineExplanations: [
        {
          lines: [3],
          title: 'Immutable object update',
          explanation: 'Spreads all keys into a new object, overriding only role.',
          keywords: ['spread', 'immutability'],
        },
        {
          lines: [5],
          title: 'Rest collects remaining keys',
          explanation: 'name is extracted while rest holds { role, city }.',
          keywords: ['destructuring', 'rest'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-mutate-react-state',
      title: 'Mutating an object before calling setUser(user)',
      wrongCode: `user.role = 'Senior';\nsetUser(user);`,
      rightCode: `setUser((prev) => ({ ...prev, role: 'Senior' }));`,
      whyItMatters: 'Same reference means React skips re-rendering completely.',
    },
  ],
  exercises: [
    {
      id: 'ex-array-append',
      title: 'Append an item without push()',
      difficulty: 'beginner',
      prompt: 'Create a new array containing all items in tags plus "typescript".',
      hints: ['const nextTags = [...tags, "typescript"];'],
      solutionCode: `const nextTags = [...tags, 'typescript'];`,
    },
  ],
  quiz: [
    {
      id: 'q-js-ds-1',
      question: 'What does const updated = { ...user, role: "Dev" } evaluate user === updated to?',
      options: [
        { id: 'a', label: 'false — spread creates a new object reference' },
        { id: 'b', label: 'true — it edits user in place' },
        { id: 'c', label: 'undefined' },
        { id: 'd', label: 'Throws a TypeError' },
      ],
      correctOptionId: 'a',
      explanation: 'Spread always allocates a new object so reference equality detects the update.',
    },
  ],
};
