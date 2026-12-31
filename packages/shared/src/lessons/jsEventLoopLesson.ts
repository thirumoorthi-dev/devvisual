import { Lesson } from '../types';

export const jsEventLoopLesson: Lesson = {
  id: 'js-event-loop',
  slug: 'js-event-loop-promises',
  moduleId: 'javascript',
  title: 'Event Loop, Promises & Async/Await Execution Order',
  summary:
    'Discover why JavaScript stays responsive while single-threaded and why Promise callbacks always run before setTimeout(..., 0).',
  difficulty: 'intermediate',
  estimatedMinutes: 20,
  demoType: 'js-event-loop',
  isInteractive: true,
  objectives: [
    'Distinguish the Call Stack, Web APIs, Microtask Queue, and Macrotask Queue.',
    'Explain why Promise.then() and await continuations run before setTimeout(fn, 0).',
    'Predict console output order for mixed synchronous and asynchronous code.',
  ],
  whatIsIt:
    'JavaScript runs on a single main thread with one Call Stack. The Event Loop is the coordinator that moves finished async callbacks (from Promises and timers) back onto the Call Stack only when the stack is completely empty.',
  whyDoWeNeedIt:
    'If network requests or timers froze the single thread, your entire UI would stop responding to clicks and scrolling. The Event Loop lets JavaScript kick off slow work and handle results cleanly later.',
  problemItSolves:
    'Developers often expect setTimeout(fn, 0) to run immediately or think async/await runs on another thread. Visualizing the queues removes the guesswork behind subtle ordering bugs.',
  howItWorksInternally: [
    'Synchronous code executes immediately on the Call Stack, line by line.',
    'setTimeout() registers its timer in Web APIs and queues its callback in the Macrotask Queue once done.',
    'Resolved Promises place their .then() callbacks (and code after await) in the Microtask Queue.',
    'When the Call Stack becomes empty, the Event Loop drains ALL Microtasks first.',
    'Only after the Microtask Queue is empty does it pick the next Macrotask.',
  ],
  realWorldAnalogy: {
    title: 'A Single Chef With Two Ticket Rails',
    description:
      'The chef (Call Stack) cooks one dish at a time. VIP quick orders (Microtasks / Promises) go on the priority rail right in front. Regular orders (Macrotasks / setTimeout) wait on the standard rail until all VIP tickets are cleared.',
  },
  realWorldExample:
    'When a React app fires a fetch() call and a setTimeout spinner fallback, the Promise continuation runs on the microtask queue right after the current render work completes.',
  flowNodes: [
    {
      id: 'el-stack',
      label: 'Call Stack',
      subtitle: 'Runs sync code LIFO',
      kind: 'action',
      x: 40,
      y: 120,
    },
    {
      id: 'el-webapi',
      label: 'Web APIs',
      subtitle: 'Timers, fetch, DOM',
      kind: 'network',
      x: 260,
      y: 40,
    },
    {
      id: 'el-micro',
      label: 'Microtask Queue',
      subtitle: 'Promises & await',
      kind: 'reducer',
      x: 480,
      y: 40,
    },
    {
      id: 'el-macro',
      label: 'Macrotask Queue',
      subtitle: 'setTimeout / events',
      kind: 'event',
      x: 480,
      y: 205,
    },
    {
      id: 'el-loop',
      label: 'Event Loop',
      subtitle: 'Priority: Micro -> Macro',
      kind: 'store',
      x: 260,
      y: 205,
    },
    {
      id: 'el-console',
      label: 'Console Output',
      subtitle: 'Final execution order',
      kind: 'ui',
      x: 700,
      y: 120,
    },
  ],
  flowEdges: [
    { id: 'el-e1', source: 'el-stack', target: 'el-webapi', label: 'schedule' },
    { id: 'el-e2', source: 'el-webapi', target: 'el-micro', label: 'Promise' },
    { id: 'el-e3', source: 'el-webapi', target: 'el-macro', label: 'timer' },
    { id: 'el-e4', source: 'el-micro', target: 'el-loop', label: '1st priority' },
    { id: 'el-e5', source: 'el-macro', target: 'el-loop', label: '2nd priority' },
    { id: 'el-e6', source: 'el-loop', target: 'el-console', label: 'execute' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Sync console.log("Start") runs',
      description: 'First line enters Call Stack and prints immediately.',
      activeNodeId: 'el-stack',
      highlightedLines: [1],
      stateSnapshotLabel: 'Console',
      stateSnapshot: { output: ['Start'] },
    },
    {
      stepIndex: 1,
      title: '2. setTimeout schedules a macrotask',
      description: 'Even with 0ms delay, its callback waits in the Macrotask Queue.',
      activeNodeId: 'el-macro',
      activeEdgeId: 'el-e3',
      highlightedLines: [3, 4, 5],
      stateSnapshotLabel: 'Queues',
      stateSnapshot: { microtasks: [], macrotasks: ['Timeout'] },
    },
    {
      stepIndex: 2,
      title: '3. Promise.then() enters Microtask Queue',
      description: 'Resolved Promise queues its handler in the higher-priority Microtask Queue.',
      activeNodeId: 'el-micro',
      activeEdgeId: 'el-e2',
      highlightedLines: [7, 8, 9],
      stateSnapshotLabel: 'Queues',
      stateSnapshot: { microtasks: ['Promise'], macrotasks: ['Timeout'] },
    },
    {
      stepIndex: 3,
      title: '4. Sync console.log("End") runs',
      description: 'Call Stack finishes all top-level synchronous code.',
      activeNodeId: 'el-stack',
      highlightedLines: [11],
      stateSnapshotLabel: 'Console',
      stateSnapshot: { output: ['Start', 'End'] },
    },
    {
      stepIndex: 4,
      title: '5. Event Loop runs Microtask first',
      description: 'Stack is empty, so "Promise" runs before "Timeout".',
      activeNodeId: 'el-loop',
      activeEdgeId: 'el-e4',
      highlightedLines: [8],
      stateSnapshotLabel: 'Console',
      stateSnapshot: { output: ['Start', 'End', 'Promise'] },
    },
    {
      stepIndex: 5,
      title: '6. Finally Macrotask runs',
      description: 'Microtask Queue is empty, so "Timeout" moves to the Call Stack and logs.',
      activeNodeId: 'el-console',
      activeEdgeId: 'el-e6',
      highlightedLines: [4],
      stateSnapshotLabel: 'Final Output',
      stateSnapshot: { output: ['Start', 'End', 'Promise', 'Timeout'] },
    },
  ],
  codeExamples: [
    {
      id: 'event-loop-code',
      title: 'eventLoop.js',
      filename: 'eventLoop.js',
      language: 'javascript',
      code: `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');`,
      output: 'Start -> End -> Promise -> Timeout',
      lineExplanations: [
        {
          lines: [1, 11],
          title: 'Synchronous logs run first',
          explanation: 'Top-level code occupies the Call Stack immediately.',
          keywords: ['Call Stack', 'synchronous'],
        },
        {
          lines: [3, 4, 5],
          title: 'Macrotask queued',
          explanation: 'setTimeout always defers to the Macrotask Queue even when delay is 0ms.',
          keywords: ['setTimeout', 'Macrotask Queue'],
        },
        {
          lines: [7, 8, 9],
          title: 'Microtask has higher priority',
          explanation: 'Promises drain completely before the next macrotask starts.',
          keywords: ['Promise', 'Microtask Queue'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-timeout-zero',
      title: 'Assuming setTimeout(fn, 0) runs immediately',
      wrongCode: `setTimeout(() => log('First'), 0);\nlog('Second');`,
      rightCode: `// 'Second' always prints before 'First' because setTimeout is queued.`,
      whyItMatters:
        'A 0ms delay means "at least 0ms after the current call stack and microtasks finish."',
    },
  ],
  exercises: [
    {
      id: 'ex-predict-order',
      title: 'Predict async/await order',
      difficulty: 'intermediate',
      prompt:
        'If an async function runs console.log("A"), then await Promise.resolve(), then console.log("B"), what prints if console.log("C") is right after calling it?',
      hints: [
        'Everything before the first await runs synchronously.',
        'Everything after await runs as a microtask.',
      ],
      solutionCode: `// Output order: A -> C -> B`,
    },
  ],
  quiz: [
    {
      id: 'q-js-el-1',
      question: 'Which queue does the Event Loop empty first when the Call Stack clears?',
      options: [
        { id: 'a', label: 'Macrotask Queue (setTimeout)' },
        { id: 'b', label: 'Microtask Queue (Promises)' },
        { id: 'c', label: 'Both run randomly' },
        { id: 'd', label: 'It waits 1 second before running either' },
      ],
      correctOptionId: 'b',
      explanation: 'Microtasks always have higher priority than macrotasks.',
    },
  ],
};
