import { Lesson } from '../types';

export const rnCoreBasicsLesson: Lesson = {
  id: 'rn-core-basics',
  slug: 'react-native-web-vs-mobile-flexbox',
  moduleId: 'react-native',
  title: 'React Native Essentials: Web vs Mobile, Flexbox & FlatList',
  summary:
    'Bridge your React web skills to native mobile apps. Compare HTML vs React Native primitives, experiment with mobile Flexbox defaults, and learn why FlatList beats ScrollView for long lists.',
  difficulty: 'beginner',
  estimatedMinutes: 18,
  demoType: 'rn-core-basics',
  isInteractive: true,
  objectives: [
    'Map common web HTML elements to React Native core components.',
    'Remember that React Native Flexbox defaults to flexDirection: "column".',
    'Know when to choose FlatList over ScrollView for smooth mobile performance.',
  ],
  whatIsIt:
    'React Native lets you write mobile UIs for Android and iOS using the same React components, hooks, Redux Toolkit, and RTK Query logic you already know from the web — rendered to real native platform views instead of HTML DOM nodes.',
  whyDoWeNeedIt:
    'Anyone coming from React Web often writes <div> or expects Flexbox items to sit side-by-side by default. Learning these core differences early prevents layout bugs and sluggish scrolling.',
  problemItSolves:
    'Rendering 500 items inside a ScrollView mounts every single native view at once and slows down phones. FlatList virtualizes the list so only the visible items on screen are rendered in memory.',
  howItWorksInternally: [
    'React Native maps <View>, <Text>, <Image>, and <Pressable> to real Android/iOS native UI components.',
    'The Yoga layout engine computes Flexbox positions — defaulting to column (top-to-bottom) for portrait phone screens.',
    'FlatList tracks scroll offset and renders only visible items plus a small buffer window.',
    'Business logic (Redux slices, RTK Query hooks, shared types) stays identical across Web and Mobile.',
  ],
  realWorldAnalogy: {
    title: 'A Stage Crew vs Building Every Set at Once',
    description:
      'ScrollView builds all 500 movie scenes backstage before the movie starts (heavy memory). FlatList is a smart stage crew that builds only the scene currently on camera and recycles off-screen sets.',
  },
  realWorldExample:
    'Order history lists, chat threads, and customer directories in mobile ERP and consumer apps always use FlatList for 60fps scrolling.',
  flowNodes: [
    {
      id: 'rn-react',
      label: 'React + RTK Logic',
      subtitle: 'Shared hooks & slices',
      kind: 'store',
      x: 40,
      y: 120,
    },
    {
      id: 'rn-primitives',
      label: 'RN Components',
      subtitle: 'View / Text / FlatList',
      kind: 'ui',
      x: 270,
      y: 45,
    },
    {
      id: 'rn-yoga',
      label: 'Yoga Flexbox',
      subtitle: 'Default: column',
      kind: 'reducer',
      x: 270,
      y: 205,
    },
    {
      id: 'rn-native',
      label: 'Native iOS / Android',
      subtitle: 'True native views',
      kind: 'server',
      x: 540,
      y: 120,
    },
  ],
  flowEdges: [
    { id: 'rn-e1', source: 'rn-react', target: 'rn-primitives', label: 'renders' },
    { id: 'rn-e2', source: 'rn-primitives', target: 'rn-yoga', label: 'layout' },
    { id: 'rn-e3', source: 'rn-yoga', target: 'rn-native', label: 'commits' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Write familiar React components',
      description: 'Use the exact same useState, useEffect, Redux Toolkit, and RTK Query hooks.',
      activeNodeId: 'rn-react',
      highlightedLines: [1, 2],
      stateSnapshotLabel: 'Shared Layer',
      stateSnapshot: { hooks: 'identical to web', sharedPackage: '@devvisual/shared' },
    },
    {
      stepIndex: 1,
      title: '2. Return native primitives instead of HTML',
      description: 'Replace <div> with <View>, <p> with <Text>, and <button> with <Pressable>.',
      activeNodeId: 'rn-primitives',
      activeEdgeId: 'rn-e1',
      highlightedLines: [4, 5, 6],
      stateSnapshotLabel: 'UI Primitives',
      stateSnapshot: { div: 'View', p: 'Text', button: 'Pressable' },
    },
    {
      stepIndex: 2,
      title: '3. Yoga calculates mobile Flexbox',
      description: 'Every View is already display: flex with flexDirection: "column" by default.',
      activeNodeId: 'rn-yoga',
      activeEdgeId: 'rn-e2',
      highlightedLines: [12, 13],
      stateSnapshotLabel: 'Layout Default',
      stateSnapshot: { flexDirection: 'column' },
    },
    {
      stepIndex: 3,
      title: '4. Native platform renders the screen',
      description: 'Android and iOS render smooth, real native views.',
      activeNodeId: 'rn-native',
      activeEdgeId: 'rn-e3',
      highlightedLines: [4],
      stateSnapshotLabel: 'Target',
      stateSnapshot: { android: 'ViewGroup', ios: 'UIView' },
    },
  ],
  codeExamples: [
    {
      id: 'rn-basics-code',
      title: 'OrderListScreen.tsx',
      filename: 'OrderListScreen.tsx',
      language: 'tsx',
      code: `import { FlatList, StyleSheet, Text, View } from 'react-native';

export function OrderList({ orders }: { orders: { id: string; title: string }[] }) {
  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 14, borderBottomWidth: 1 },
  title: { fontSize: 14, fontWeight: '600' },
});`,
      output: 'Virtualizes rows so only visible items stay mounted on Android/iOS',
      lineExplanations: [
        {
          lines: [5, 6, 7, 8],
          title: 'FlatList virtualizes long lists',
          explanation: 'Pass data, keyExtractor, and renderItem instead of calling .map() inside a ScrollView.',
          keywords: ['FlatList', 'keyExtractor'],
        },
        {
          lines: [9, 10],
          title: 'All text must live inside <Text>',
          explanation: 'Unlike web HTML, placing raw text directly inside <View> throws a runtime error in React Native.',
          keywords: ['View', 'Text'],
        },
        {
          lines: [17, 18],
          title: 'StyleSheet + Flexbox',
          explanation: 'Override flexDirection: "row" explicitly whenever you want items side-by-side.',
          keywords: ['StyleSheet', 'flexDirection'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-raw-text-in-view',
      title: 'Placing raw text directly inside <View>',
      wrongCode: `<View>Hello Mobile</View>`,
      rightCode: `<View><Text>Hello Mobile</Text></View>`,
      whyItMatters: 'React Native throws a red-screen error if text is not wrapped inside a <Text> component.',
    },
  ],
  exercises: [
    {
      id: 'ex-rn-row-card',
      title: 'Convert a stacked layout to a horizontal row',
      difficulty: 'beginner',
      prompt: 'Update a View style so its two Text children appear on opposite ends of the same horizontal line.',
      hints: ['Use flexDirection: "row" and justifyContent: "space-between".'],
      solutionCode: `row: {\n  flexDirection: 'row',\n  justifyContent: 'space-between',\n  alignItems: 'center',\n}`,
    },
  ],
  quiz: [
    {
      id: 'q-rn-1',
      question: 'What is the default flexDirection in React Native?',
      options: [
        { id: 'a', label: 'row' },
        { id: 'b', label: 'column' },
        { id: 'c', label: 'grid' },
        { id: 'd', label: 'inline' },
      ],
      correctOptionId: 'b',
      explanation: 'Mobile screens are typically portrait, so React Native Flexbox defaults to column (top to bottom).',
    },
    {
      id: 'q-rn-2',
      question: 'Which component should you use for rendering 200+ scrollable records in React Native?',
      options: [
        { id: 'a', label: '<div> with overflow: scroll' },
        { id: 'b', label: 'FlatList' },
        { id: 'c', label: 'Plain View with .map()' },
        { id: 'd', label: 'Text' },
      ],
      correctOptionId: 'b',
      explanation: 'FlatList virtualizes rows, rendering only items near the viewport for smooth scrolling and low memory.',
    },
  ],
};
