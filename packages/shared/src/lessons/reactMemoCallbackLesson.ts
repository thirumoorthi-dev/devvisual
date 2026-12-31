import { Lesson } from '../types';

export const reactMemoCallbackLesson: Lesson = {
  id: 'react-memo-callback',
  slug: 'react-usememo-usecallback',
  moduleId: 'react',
  title: 'useMemo & useCallback: Preventing Wasted Work',
  summary:
    'Watch how unrelated state changes trigger expensive recalculations and new function references — and how useMemo and useCallback cache them cleanly.',
  difficulty: 'intermediate',
  estimatedMinutes: 18,
  demoType: 'react-memo-callback',
  isInteractive: true,
  objectives: [
    'Use useMemo to cache expensive derived calculations until dependencies change.',
    'Use useCallback to stabilize function references passed to memoized children.',
    'Know when NOT to overuse memoization on trivial code.',
  ],
  whatIsIt:
    'useMemo caches a computed VALUE between renders. useCallback caches a FUNCTION reference between renders. Both re-compute only when an item in their dependency array changes.',
  whyDoWeNeedIt:
    'Every time a component re-renders, all code inside it runs again and every inline function creates a brand-new reference. On heavy lists or memoized child trees, that causes wasted CPU work and unnecessary child re-renders.',
  problemItSolves:
    'Changing a theme toggle should not re-sort 5,000 table rows or force a React.memo child component to re-render when its inputs did not actually change.',
  howItWorksInternally: [
    'React stores the previous result and previous dependency array on the component fiber.',
    'On the next render, React compares each dependency with Object.is().',
    'If all dependencies match, useMemo returns the cached value and useCallback returns the same function reference.',
    'If any dependency changed, React computes the new value or creates the new function and updates the cache.',
  ],
  realWorldAnalogy: {
    title: 'A Sticky Cheat Sheet on Your Desk',
    description:
      'If someone asks you for the sum of 10,000 invoices (expensive work) and no invoices changed, you read the answer off your cheat sheet (useMemo) instead of recalculating from scratch.',
  },
  realWorldExample:
    'Filtering/sorting a large ERP report grid or stabilizing event handler props passed to memoized list rows.',
  flowNodes: [
    { id: 'mc-render', label: 'Parent Re-renders', subtitle: 'e.g. theme toggled', kind: 'event', x: 40, y: 120 },
    { id: 'mc-check', label: 'Compare Deps', subtitle: 'Object.is(old, new)', kind: 'cache', x: 260, y: 120 },
    { id: 'mc-hit', label: 'Cache Hit', subtitle: 'Reuse value / fn', kind: 'store', x: 520, y: 45 },
    { id: 'mc-miss', label: 'Recompute', subtitle: 'Run expensive fn', kind: 'reducer', x: 520, y: 205 },
  ],
  flowEdges: [
    { id: 'mc-e1', source: 'mc-render', target: 'mc-check', label: 'checks' },
    { id: 'mc-e2', source: 'mc-check', target: 'mc-hit', label: 'same deps' },
    { id: 'mc-e3', source: 'mc-check', target: 'mc-miss', label: 'changed' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Unrelated state updates in parent',
      description: 'Toggling dark/light mode causes the parent component to re-render.',
      activeNodeId: 'mc-render',
      highlightedLines: [4],
      stateSnapshotLabel: 'Trigger',
      stateSnapshot: { themeChanged: true, queryChanged: false },
    },
    {
      stepIndex: 1,
      title: '2. React checks useMemo dependencies',
      description: 'React compares old [query] with new [query] — identical!',
      activeNodeId: 'mc-check',
      activeEdgeId: 'mc-e1',
      highlightedLines: [6, 7],
      stateSnapshotLabel: 'Comparison',
      stateSnapshot: { prev: ['abc'], next: ['abc'], match: true },
    },
    {
      stepIndex: 2,
      title: '3. Cached value reused instantly',
      description: 'No expensive loop ran! The exact previous filtered array is returned.',
      activeNodeId: 'mc-hit',
      activeEdgeId: 'mc-e2',
      highlightedLines: [6],
      stateSnapshotLabel: 'Result',
      stateSnapshot: { recomputed: false, cacheHit: true },
    },
  ],
  codeExamples: [
    {
      id: 'memo-callback-code',
      title: 'FilteredReport.tsx',
      filename: 'FilteredReport.tsx',
      language: 'tsx',
      code: `const filteredRows = useMemo(() => {
  return rows.filter((row) => row.name.includes(query));
}, [rows, query]);

const handleSelect = useCallback((id: string) => {
  setSelectedId(id);
}, []);`,
      output: 'Toggle theme -> filteredRows cache hit & handleSelect reference stays identical',
      lineExplanations: [
        {
          lines: [1, 2, 3],
          title: 'useMemo caches derived data',
          explanation: 'The filter runs only when rows or query changes.',
          keywords: ['useMemo', 'dependencies'],
        },
        {
          lines: [5, 6, 7],
          title: 'useCallback caches the function reference',
          explanation: 'Pairs with React.memo(Child) so the child does not re-render due to a new inline function.',
          keywords: ['useCallback', 'referential equality'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-memo-everything',
      title: 'Wrapping tiny primitive math in useMemo everywhere',
      wrongCode: `const fullName = useMemo(() => first + ' ' + last, [first, last]);`,
      rightCode: `const fullName = \`\${first} \${last}\`;`,
      whyItMatters:
        'Memoization adds memory and dependency comparison overhead. Reserve it for genuinely expensive work or referential stability.',
    },
  ],
  exercises: [
    {
      id: 'ex-memo-total',
      title: 'Memoize cart subtotal calculation',
      difficulty: 'beginner',
      prompt: 'Wrap items.reduce((sum, i) => sum + i.price, 0) in useMemo with [items] as the dependency.',
      hints: ['Return the reduced number from useMemo(() => ..., [items]).'],
      solutionCode: `const total = useMemo(\n  () => items.reduce((sum, item) => sum + item.price, 0),\n  [items]\n);`,
    },
  ],
  quiz: [
    {
      id: 'q-react-mc-1',
      question: 'What is the difference between useMemo and useCallback?',
      options: [
        { id: 'a', label: 'useMemo caches a computed value; useCallback caches a function reference' },
        { id: 'b', label: 'useMemo fetches APIs; useCallback updates CSS' },
        { id: 'c', label: 'They are completely identical with different names' },
        { id: 'd', label: 'useCallback replaces useState' },
      ],
      correctOptionId: 'a',
      explanation: 'useMemo returns the memoized result of calling a function; useCallback returns the memoized function itself.',
    },
  ],
};
