import { Lesson } from '../types';

export const reactPropsLiftingLesson: Lesson = {
  id: 'react-props-lifting',
  slug: 'react-components-props-lifting-state',
  moduleId: 'react',
  title: 'Components, Props & Lifting State Up',
  summary:
    'Master how React components pass data downward via props and how lifting state up lets sibling components stay in sync — the exact foundation you need before learning Redux.',
  difficulty: 'beginner',
  estimatedMinutes: 16,
  demoType: 'react-props-lifting',
  isInteractive: true,
  objectives: [
    'Explain why props are read-only inputs flowing from parent to child.',
    'Recognize when two sibling components need shared state.',
    'Lift state up to the closest common parent and pass updater callbacks via props.',
    'Understand why deep prop drilling motivates Context API and Redux Toolkit.',
  ],
  whatIsIt:
    'React apps are trees of reusable components. Props are the arguments you pass into a child component. Lifting state up means moving a piece of useState from a child up to the nearest parent so multiple siblings can read and update the same value.',
  whyDoWeNeedIt:
    'Before you ever touch Redux Toolkit, you must understand React’s own one-way data flow. Most small sharing needs are solved cleanly by lifting state up a single level.',
  problemItSolves:
    'Two sibling components (like a SearchBox and a ResultsList, or a Celsius and Fahrenheit input) cannot directly read each other’s local useState. Moving that state into their shared parent keeps both synchronized automatically.',
  howItWorksInternally: [
    'Parent component owns const [query, setQuery] = useState("").',
    'Parent passes value={query} and onChange={setQuery} down to Child A.',
    'Parent passes query={query} down to Child B.',
    'When the user interacts with Child A, it invokes the parent callback.',
    'Parent re-renders with the new value and sends updated props to both children.',
  ],
  realWorldAnalogy: {
    title: 'A Team Whiteboard',
    description:
      'Instead of two teammates whispering separate notes that fall out of sync, they write the latest count on one shared whiteboard (Parent State). Both read from the board (Props), and either can ask to update it (Callback Prop).',
  },
  realWorldExample:
    'A product filter bar and a product table share one filter state owned by the page component so changing a dropdown immediately filters the table rows.',
  flowNodes: [
    {
      id: 'pl-parent',
      label: 'Parent Component',
      subtitle: 'Owns useState()',
      kind: 'store',
      x: 310,
      y: 35,
    },
    {
      id: 'pl-child-a',
      label: 'Child A (Controls)',
      subtitle: 'Calls onChange prop',
      kind: 'event',
      x: 100,
      y: 170,
    },
    {
      id: 'pl-child-b',
      label: 'Child B (Display)',
      subtitle: 'Reads value prop',
      kind: 'ui',
      x: 520,
      y: 170,
    },
  ],
  flowEdges: [
    { id: 'pl-e1', source: 'pl-child-a', target: 'pl-parent', label: 'callback()' },
    { id: 'pl-e2', source: 'pl-parent', target: 'pl-child-a', label: 'props' },
    { id: 'pl-e3', source: 'pl-parent', target: 'pl-child-b', label: 'props' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Parent holds the single source of truth',
      description: 'App owns const [count, setCount] = useState(0) so both siblings stay aligned.',
      activeNodeId: 'pl-parent',
      highlightedLines: [2],
      stateSnapshotLabel: 'Parent State',
      stateSnapshot: { count: 0 },
    },
    {
      stepIndex: 1,
      title: '2. Child A invokes callback prop',
      description: 'Clicking Increment inside CounterControls calls props.onIncrement().',
      activeNodeId: 'pl-child-a',
      activeEdgeId: 'pl-e1',
      highlightedLines: [5, 11],
      stateSnapshotLabel: 'Callback Fired',
      stateSnapshot: { caller: 'CounterControls', event: 'onIncrement()' },
    },
    {
      stepIndex: 2,
      title: '3. Parent re-renders both children with new prop',
      description: 'CounterDisplay receives count={1} and updates immediately.',
      activeNodeId: 'pl-child-b',
      activeEdgeId: 'pl-e3',
      highlightedLines: [6, 15],
      stateSnapshotLabel: 'Synced Siblings',
      stateSnapshot: { controlsProp: 1, displayProp: 1 },
    },
  ],
  codeExamples: [
    {
      id: 'lifting-state-code',
      title: 'SharedCounter.tsx',
      filename: 'SharedCounter.tsx',
      language: 'tsx',
      code: `export function SharedCounter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <CounterControls onIncrement={() => setCount((c) => c + 1)} />
      <CounterDisplay value={count} />
    </>
  );
}

function CounterControls({ onIncrement }: { onIncrement: () => void }) {
  return <button onClick={onIncrement}>Add 1</button>;
}

function CounterDisplay({ value }: { value: number }) {
  return <div>Shared value: {value}</div>;
}`,
      output: 'Click Add 1 -> Parent updates count -> CounterDisplay renders new value',
      lineExplanations: [
        {
          lines: [2],
          title: 'State lives in the common parent',
          explanation: 'Both children need this value, so the nearest shared parent owns it.',
          keywords: ['useState', 'lifting state up'],
        },
        {
          lines: [6, 12],
          title: 'Callback prop sends events upward',
          explanation: 'Props flow down, so children trigger parent state updates by calling functions passed as props.',
          keywords: ['callback prop', 'one-way data flow'],
        },
        {
          lines: [7, 16],
          title: 'Read-only prop flows down',
          explanation: 'CounterDisplay never edits value — it simply renders whatever prop it receives.',
          keywords: ['props', 'read-only'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-mutate-props',
      title: 'Trying to modify a prop inside a child component',
      wrongCode: `function CounterDisplay(props) {\n  props.value = props.value + 1;\n}`,
      rightCode: `function CounterDisplay({ value, onIncrement }) {\n  return <button onClick={onIncrement}>{value}</button>;\n}`,
      whyItMatters:
        'Props are immutable inputs. Always ask the parent to update state through a callback.',
    },
  ],
  exercises: [
    {
      id: 'ex-add-reset-prop',
      title: 'Add a Reset button callback',
      difficulty: 'beginner',
      prompt: 'Pass an onReset={() => setCount(0)} prop to CounterControls and wire it to a Reset button.',
      hints: ['Add onReset: () => void to CounterControls props.'],
      solutionCode: `<CounterControls\n  onIncrement={() => setCount((c) => c + 1)}\n  onReset={() => setCount(0)}\n/>`,
    },
  ],
  quiz: [
    {
      id: 'q-react-pl-1',
      question: 'When two sibling components need to stay synchronized on the same value, where should useState live?',
      options: [
        { id: 'a', label: 'Duplicate useState in both siblings' },
        { id: 'b', label: 'In their closest common parent component' },
        { id: 'c', label: 'Inside a CSS file' },
        { id: 'd', label: 'Inside index.html' },
      ],
      correctOptionId: 'b',
      explanation: 'Lifting state up to the nearest shared parent keeps both siblings reading one source of truth.',
    },
  ],
};
