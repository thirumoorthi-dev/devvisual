import { Lesson } from '../types';

export const reactUseRefLesson: Lesson = {
  id: 'react-useref',
  slug: 'react-useref-dom-and-mutable-values',
  moduleId: 'react',
  title: 'useRef: DOM Access & Values Without Re-rendering',
  summary:
    'Learn the two superpowers of useRef: grabbing real DOM elements (like focusing an input) and storing values across renders without triggering a UI repaint.',
  difficulty: 'beginner',
  estimatedMinutes: 14,
  demoType: 'react-useref',
  isInteractive: true,
  objectives: [
    'Use ref.current.focus() to interact directly with a real DOM input element.',
    'Explain why updating ref.current never triggers a React re-render.',
    'Store timer IDs or previous values safely across renders using useRef.',
  ],
  whatIsIt:
    'useRef returns a plain mutable object { current: initialValue } that survives every re-render of your component. Unlike useState, changing ref.current does not tell React to re-render.',
  whyDoWeNeedIt:
    'Sometimes you need to imperatively touch the browser DOM (focus an input, scroll to bottom) or remember a value (like a setInterval ID or render counter) without causing extra UI renders.',
  problemItSolves:
    'A plain let variable resets on every render, while useState causes an unnecessary re-render on every change. useRef sits right in the middle: persistent memory with zero re-render cost.',
  howItWorksInternally: [
    'On initial mount, React creates one { current: initialValue } box attached to that component instance.',
    'Passing ref={inputRef} to a JSX element tells React to assign the real DOM node to inputRef.current after commit.',
    'On later renders, React hands back the exact same { current } object reference.',
    'Mutating ref.current updates the stored value immediately without queuing a render pass.',
  ],
  realWorldAnalogy: {
    title: 'A Sticky Note Inside Your Pocket',
    description:
      'useState is an announcement over the office loudspeaker — everyone stops and updates their screens (re-render). useRef is a sticky note in your pocket — you remember the number quietly across the day without interrupting anyone.',
  },
  realWorldExample:
    'Auto-focusing a search box when a modal opens, scrolling a chat window to the latest message, or storing a debounce timeout ID.',
  flowNodes: [
    { id: 'ur-init', label: 'useRef(0)', subtitle: '{ current: 0 }', kind: 'store', x: 40, y: 120 },
    { id: 'ur-mutate', label: 'ref.current++', subtitle: 'Updates quietly', kind: 'event', x: 280, y: 45 },
    { id: 'ur-dom', label: 'inputRef.current.focus()', subtitle: 'Real DOM node', kind: 'ui', x: 280, y: 205 },
    { id: 'ur-no-render', label: 'No Re-render', subtitle: 'UI waits for state', kind: 'selector', x: 560, y: 120 },
  ],
  flowEdges: [
    { id: 'ur-e1', source: 'ur-init', target: 'ur-mutate', label: 'mutable' },
    { id: 'ur-e2', source: 'ur-init', target: 'ur-dom', label: 'DOM ref' },
    { id: 'ur-e3', source: 'ur-mutate', target: 'ur-no-render', label: '0 renders' },
    { id: 'ur-e4', source: 'ur-dom', target: 'ur-no-render', label: 'imperative' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Create a persistent ref box',
      description: 'useRef(0) returns { current: 0 } and keeps that exact object across renders.',
      activeNodeId: 'ur-init',
      highlightedLines: [2, 3],
      stateSnapshotLabel: 'Ref Object',
      stateSnapshot: { countRef: { current: 0 } },
    },
    {
      stepIndex: 1,
      title: '2. Mutate ref.current quietly',
      description: 'countRef.current increments in memory, but React does not schedule a re-render.',
      activeNodeId: 'ur-mutate',
      activeEdgeId: 'ur-e1',
      highlightedLines: [6],
      stateSnapshotLabel: 'After Mutation',
      stateSnapshot: { countRef: { current: 1 }, reRendered: false },
    },
    {
      stepIndex: 2,
      title: '3. Focus real DOM element',
      description: 'inputRef.current?.focus() puts the cursor directly inside the input box.',
      activeNodeId: 'ur-dom',
      activeEdgeId: 'ur-e2',
      highlightedLines: [10],
      stateSnapshotLabel: 'DOM Action',
      stateSnapshot: { focused: true },
    },
  ],
  codeExamples: [
    {
      id: 'useref-code',
      title: 'SearchFocus.tsx',
      filename: 'SearchFocus.tsx',
      language: 'tsx',
      code: `import { useRef } from 'react';

export function SearchFocus() {
  const inputRef = useRef<HTMLInputElement>(null);
  const clicksRef = useRef(0);

  const handleTrack = () => {
    clicksRef.current += 1;
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Search..." />
      <button onClick={() => inputRef.current?.focus()}>Focus Input</button>
      <button onClick={handleTrack}>Track Silently</button>
    </div>
  );
}`,
      output: 'Focus Input -> cursor jumps into <input> | Track Silently -> 0 re-renders',
      lineExplanations: [
        {
          lines: [4],
          title: 'Typed DOM ref',
          explanation: 'Start with null because the DOM node only exists after the first render commits.',
          keywords: ['useRef', 'HTMLInputElement'],
        },
        {
          lines: [8],
          title: 'Silent mutation',
          explanation: 'Updating clicksRef.current never triggers a React re-render.',
          keywords: ['ref.current'],
        },
        {
          lines: [14],
          title: 'Optional chaining for safety',
          explanation: 'Use inputRef.current?.focus() in case the element has not mounted yet.',
          keywords: ['focus', '?.'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-ref-for-ui',
      title: 'Using useRef for text that must update visually on screen',
      wrongCode: `const countRef = useRef(0);\nreturn <p>{countRef.current}</p>;`,
      rightCode: `const [count, setCount] = useState(0);\nreturn <p>{count}</p>;`,
      whyItMatters: 'Changing ref.current never repaints the screen; use useState for visible UI data.',
    },
  ],
  exercises: [
    {
      id: 'ex-prev-value',
      title: 'Store the previous count value',
      difficulty: 'beginner',
      prompt: 'Use a prevRef and useEffect to store the previous value of a count state after each render.',
      hints: ['Inside useEffect(() => { prevRef.current = count; }, [count]);'],
      solutionCode: `const prevRef = useRef(0);\nuseEffect(() => {\n  prevRef.current = count;\n}, [count]);`,
    },
  ],
  quiz: [
    {
      id: 'q-react-ref-1',
      question: 'What happens when you update ref.current inside a click handler?',
      options: [
        { id: 'a', label: 'The value persists, and React does NOT re-render the component' },
        { id: 'b', label: 'React always re-renders the entire app' },
        { id: 'c', label: 'The value resets to initialValue immediately' },
        { id: 'd', label: 'React throws an immutability error' },
      ],
      correctOptionId: 'a',
      explanation: 'useRef provides persistent mutable storage without scheduling a re-render.',
    },
  ],
};
