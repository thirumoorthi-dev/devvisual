import { Lesson } from '../types';

export const reactUseEffectLesson: Lesson = {
  id: 'react-useeffect-lifecycle',
  slug: 'react-useeffect-lifecycle',
  moduleId: 'react',
  title: 'useEffect Lifecycle: Dependencies & Cleanup',
  summary:
    'Control exactly when side effects run, when React skips them, and why cleanup functions prevent memory leaks and stale listeners.',
  difficulty: 'beginner',
  estimatedMinutes: 18,
  demoType: 'react-useeffect-lifecycle',
  isInteractive: true,
  objectives: [
    'Predict when useEffect runs with [], [dep], and no dependency array.',
    'Watch the cleanup function execute before re-running an effect or unmounting.',
    'Avoid infinite loops caused by updating a dependency inside the effect.',
  ],
  whatIsIt:
    'useEffect lets a React component synchronize with systems outside React — such as timers, event listeners, subscriptions, or document titles — after the UI commits to the screen.',
  whyDoWeNeedIt:
    'Rendering should stay pure (same props and state produce the same JSX). Starting timers or listeners directly inside the component body would duplicate them on every single render.',
  problemItSolves:
    'useEffect ties side effects directly to component lifecycle and dependency changes, automatically cleaning up old timers or subscriptions when values change or the component unmounts.',
  howItWorksInternally: [
    'Component renders JSX and commits changes to the real DOM.',
    'React checks if any item in the dependency array changed using Object.is().',
    'If changed (or on initial mount), React runs the previous cleanup function (if any).',
    'Then React executes your new effect callback.',
    'When the component unmounts, React runs the cleanup function one last time.',
  ],
  realWorldAnalogy: {
    title: 'Tuning a Radio Station',
    description:
      'When you switch stations (dependency changes), you first disconnect from the old signal (cleanup) and then tune into the new station (effect). When you turn the radio off (unmount), you disconnect cleanly.',
  },
  realWorldExample:
    'Subscribing to a window resize listener or WebSocket chat room, then unsubscribing in the cleanup function so duplicate listeners never pile up.',
  flowNodes: [
    {
      id: 'ue-mount',
      label: 'Commit / Render',
      subtitle: 'DOM updated first',
      kind: 'ui',
      x: 40,
      y: 120,
    },
    {
      id: 'ue-deps',
      label: 'Compare Deps',
      subtitle: 'Object.is(old, new)',
      kind: 'cache',
      x: 245,
      y: 45,
    },
    {
      id: 'ue-cleanup',
      label: 'Run Cleanup',
      subtitle: 'Clear old timer/sub',
      kind: 'event',
      x: 455,
      y: 45,
    },
    {
      id: 'ue-effect',
      label: 'Run Effect',
      subtitle: 'Start new side effect',
      kind: 'action',
      x: 660,
      y: 120,
    },
    {
      id: 'ue-skip',
      label: 'Effect Skipped',
      subtitle: 'Deps unchanged',
      kind: 'selector',
      x: 455,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 'ue-e1', source: 'ue-mount', target: 'ue-deps', label: 'after paint' },
    { id: 'ue-e2', source: 'ue-deps', target: 'ue-cleanup', label: 'changed' },
    { id: 'ue-e3', source: 'ue-cleanup', target: 'ue-effect', label: 'then' },
    { id: 'ue-e4', source: 'ue-deps', target: 'ue-skip', label: 'same' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Component mounts to the screen',
      description: 'React paints the initial UI before firing useEffect.',
      activeNodeId: 'ue-mount',
      highlightedLines: [3, 4],
      stateSnapshotLabel: 'Lifecycle',
      stateSnapshot: { mounted: true, userId: 1 },
    },
    {
      stepIndex: 1,
      title: '2. Dependency userId changes (1 -> 2)',
      description: 'React compares old [1] with new [2] and detects a change.',
      activeNodeId: 'ue-deps',
      activeEdgeId: 'ue-e1',
      highlightedLines: [10],
      stateSnapshotLabel: 'Deps Check',
      stateSnapshot: { prevDeps: [1], nextDeps: [2], changed: true },
    },
    {
      stepIndex: 2,
      title: '3. Cleanup clears previous subscription',
      description: 'Before running the new effect, React cleans up userId 1.',
      activeNodeId: 'ue-cleanup',
      activeEdgeId: 'ue-e2',
      highlightedLines: [7, 8, 9],
      stateSnapshotLabel: 'Cleanup',
      stateSnapshot: { action: 'cleanup(userId: 1)' },
    },
    {
      stepIndex: 3,
      title: '4. New effect runs for userId 2',
      description: 'Effect starts cleanly for the updated dependency.',
      activeNodeId: 'ue-effect',
      activeEdgeId: 'ue-e3',
      highlightedLines: [5, 6],
      stateSnapshotLabel: 'Effect Active',
      stateSnapshot: { action: 'subscribe(userId: 2)' },
    },
  ],
  codeExamples: [
    {
      id: 'useeffect-code',
      title: 'UserStatus.tsx',
      filename: 'UserStatus.tsx',
      language: 'tsx',
      code: `import { useEffect } from 'react';

export function UserStatus({ userId }: { userId: number }) {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Polling user', userId);
    }, 3000);

    return () => {
      clearInterval(timer);
    };
  }, [userId]);

  return <div>Watching user #{userId}</div>;
}`,
      output: 'mount -> start timer(1) -> userId=2 -> cleanup(1) -> start timer(2)',
      lineExplanations: [
        {
          lines: [4, 12],
          title: 'Dependency array controls re-runs',
          explanation: 'Passing [userId] runs the effect on mount and only when userId changes.',
          keywords: ['useEffect', 'dependencies'],
        },
        {
          lines: [9, 10, 11],
          title: 'Cleanup prevents leaks',
          explanation: 'clearInterval cancels the previous timer before starting a new one or unmounting.',
          keywords: ['cleanup', 'clearInterval'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-no-cleanup',
      title: 'Starting setInterval without returning clearInterval',
      wrongCode: `useEffect(() => {\n  setInterval(tick, 1000);\n}, [rate]);`,
      rightCode: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, [rate]);`,
      whyItMatters:
        'Without cleanup, every dependency change stacks another running timer in memory.',
    },
  ],
  exercises: [
    {
      id: 'ex-doc-title',
      title: 'Sync document.title with count',
      difficulty: 'beginner',
      prompt: 'Write a useEffect that sets document.title to `Count: ${count}` whenever count changes.',
      hints: ['Include count in the dependency array [count].'],
      solutionCode: `useEffect(() => {\n  document.title = \`Count: \${count}\`;\n}, [count]);`,
    },
  ],
  quiz: [
    {
      id: 'q-react-ue-1',
      question: 'When does a useEffect with an empty dependency array [] run?',
      options: [
        { id: 'a', label: 'After every single state update' },
        { id: 'b', label: 'Once after initial mount (and cleanup on unmount)' },
        { id: 'c', label: 'Never' },
        { id: 'd', label: 'Only when the user clicks a button' },
      ],
      correctOptionId: 'b',
      explanation: 'An empty dependency array tells React the effect depends on no reactive values, so it runs once on mount.',
    },
  ],
};
