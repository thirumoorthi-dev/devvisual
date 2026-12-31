import { Lesson } from '../types';

export const reactUseStateLesson: Lesson = {
  id: 'react-usestate-render',
  slug: 'react-usestate-reconciliation',
  moduleId: 'react',
  title: 'useState, Virtual DOM & How React Re-renders',
  summary:
    'Understand why React ignores plain variable edits, how setState schedules a new render, and how reconciliation updates only the changed DOM nodes.',
  difficulty: 'beginner',
  estimatedMinutes: 18,
  demoType: 'react-usestate-render',
  isInteractive: true,
  objectives: [
    'See why changing a plain let variable does not trigger a React re-render.',
    'Watch a component tree re-render from the state owner downward.',
    'Understand React Virtual DOM diffing (reconciliation) in plain English.',
  ],
  whatIsIt:
    'useState is a React hook that stores memory between renders and gives you a setter function. Calling that setter tells React: "My data changed — call my component function again and update only the parts of the DOM that differ."',
  whyDoWeNeedIt:
    'Normal local variables reset every time a function runs, and changing them gives React zero signal to repaint the screen. useState solves both persistence and reactivity.',
  problemItSolves:
    'Directly updating DOM elements with document.getElementById becomes brittle fast. React lets you describe the UI as a function of state and handles minimal DOM updates automatically.',
  howItWorksInternally: [
    'Initial render calls your component and builds a lightweight Virtual DOM tree in memory.',
    'When you call setCount(prev => prev + 1), React queues a state update.',
    'React re-invokes the component with the new state to produce a new Virtual DOM tree.',
    'Reconciliation compares the old Virtual DOM tree with the new one.',
    'React commits only the minimal changed text/attributes to the real browser DOM.',
  ],
  realWorldAnalogy: {
    title: 'An Architect Comparing Blueprints',
    description:
      'Instead of knocking down and rebuilding an entire house when you move a window, the architect compares the old blueprint (previous Virtual DOM) with the new blueprint (next Virtual DOM) and tells the crew to move only that one window.',
  },
  realWorldExample:
    'Opening a dropdown menu or updating a live search input updates just that component subtree without wiping unrelated layout sections.',
  flowNodes: [
    {
      id: 'rs-event',
      label: 'User Event',
      subtitle: 'Clicks button / types',
      kind: 'event',
      x: 40,
      y: 120,
    },
    {
      id: 'rs-setter',
      label: 'setState()',
      subtitle: 'Queues new value',
      kind: 'action',
      x: 245,
      y: 45,
    },
    {
      id: 'rs-render',
      label: 'Re-render',
      subtitle: 'Calls component fn',
      kind: 'reducer',
      x: 455,
      y: 45,
    },
    {
      id: 'rs-vdom',
      label: 'Virtual DOM Diff',
      subtitle: 'Finds changed nodes',
      kind: 'cache',
      x: 660,
      y: 120,
    },
    {
      id: 'rs-dom',
      label: 'Real DOM Commit',
      subtitle: 'Patches minimal UI',
      kind: 'ui',
      x: 455,
      y: 205,
    },
    {
      id: 'rs-skip',
      label: 'Unchanged Nodes',
      subtitle: 'Left untouched',
      kind: 'selector',
      x: 245,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 'rs-e1', source: 'rs-event', target: 'rs-setter', label: 'triggers' },
    { id: 'rs-e2', source: 'rs-setter', target: 'rs-render', label: 'schedules' },
    { id: 'rs-e3', source: 'rs-render', target: 'rs-vdom', label: 'new tree' },
    { id: 'rs-e4', source: 'rs-vdom', target: 'rs-dom', label: 'diff' },
    { id: 'rs-e5', source: 'rs-vdom', target: 'rs-skip', label: 'same' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. User triggers onClick handler',
      description: 'Handler calls setCount(count + 1).',
      activeNodeId: 'rs-event',
      highlightedLines: [7],
      stateSnapshotLabel: 'Event',
      stateSnapshot: { currentState: 0, action: 'onClick' },
    },
    {
      stepIndex: 1,
      title: '2. React queues state update',
      description: 'React stores the pending state update for the next render pass.',
      activeNodeId: 'rs-setter',
      activeEdgeId: 'rs-e1',
      highlightedLines: [3, 7],
      stateSnapshotLabel: 'Queued Update',
      stateSnapshot: { prev: 0, next: 1 },
    },
    {
      stepIndex: 2,
      title: '3. Component function re-executes',
      description: 'React calls Counter() again with count = 1.',
      activeNodeId: 'rs-render',
      activeEdgeId: 'rs-e2',
      highlightedLines: [2, 6],
      stateSnapshotLabel: 'Render Pass',
      stateSnapshot: { renderCount: 2, count: 1 },
    },
    {
      stepIndex: 3,
      title: '4. Reconciliation diffs old vs new Virtual DOM',
      description: 'Only the <span> showing the count changed. The header stays identical.',
      activeNodeId: 'rs-vdom',
      activeEdgeId: 'rs-e3',
      highlightedLines: [6],
      stateSnapshotLabel: 'Diff Result',
      stateSnapshot: { changedNodes: ['<span id="count">'], untouched: ['<header>'] },
    },
    {
      stepIndex: 4,
      title: '5. Minimal real DOM patch committed',
      description: 'React updates only the text node from "0" to "1".',
      activeNodeId: 'rs-dom',
      activeEdgeId: 'rs-e4',
      highlightedLines: [6],
      stateSnapshotLabel: 'Committed DOM',
      stateSnapshot: { domText: '1', repaintedWholePage: false },
    },
  ],
  codeExamples: [
    {
      id: 'usestate-code',
      title: 'ProfileCard.tsx',
      filename: 'ProfileCard.tsx',
      language: 'tsx',
      code: `import { useState } from 'react';

export function CounterCard() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h3>Likes: {count}</h3>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Like
      </button>
    </section>
  );
}`,
      output: 'setCount triggers re-render -> only {count} text node updates in the real DOM',
      lineExplanations: [
        {
          lines: [4],
          title: 'Declare reactive state',
          explanation: 'useState returns [currentValue, setterFunction].',
          keywords: ['useState', 'destructuring'],
        },
        {
          lines: [9],
          title: 'Functional updater',
          explanation: 'Passing (prev) => prev + 1 guarantees the latest value even with rapid batched clicks.',
          keywords: ['prev', 'batching'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-plain-var',
      title: 'Mutating a plain variable instead of calling setState',
      wrongCode: `let count = 0;\nconst inc = () => { count += 1; };`,
      rightCode: `const [count, setCount] = useState(0);\nconst inc = () => setCount((c) => c + 1);`,
      whyItMatters:
        'React only knows to re-render when a state setter is called.',
    },
  ],
  exercises: [
    {
      id: 'ex-toggle-state',
      title: 'Add a Like/Unlike toggle',
      difficulty: 'beginner',
      prompt:
        'Add a boolean isLiked state that toggles between true and false when a button is clicked.',
      hints: [
        'const [isLiked, setIsLiked] = useState(false);',
        'Call setIsLiked((prev) => !prev).',
      ],
      solutionCode: `const [isLiked, setIsLiked] = useState(false);\n<button onClick={() => setIsLiked((prev) => !prev)}>\n  {isLiked ? 'Unlike' : 'Like'}\n</button>`,
    },
  ],
  quiz: [
    {
      id: 'q-react-usestate-1',
      question: 'Why should you pass (prev) => prev + 1 when calling setCount multiple times in one handler?',
      options: [
        { id: 'a', label: 'It skips Virtual DOM reconciliation' },
        { id: 'b', label: 'Each update receives the latest queued value during React batching' },
        { id: 'c', label: 'It stores the state in localStorage automatically' },
        { id: 'd', label: 'React throws an error without arrow functions' },
      ],
      correctOptionId: 'b',
      explanation: 'React batches updates inside event handlers; the functional updater reads the most recent pending state.',
    },
  ],
};
