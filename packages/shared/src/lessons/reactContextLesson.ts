import { Lesson } from '../types';

export const reactContextLesson: Lesson = {
  id: 'react-context',
  slug: 'react-context-vs-redux',
  moduleId: 'react',
  title: 'Context API vs Prop Drilling (And When to Use Redux)',
  summary:
    'See how prop drilling gets painful in deep component trees, how Context API removes middleman props, and when to graduate to Redux Toolkit.',
  difficulty: 'beginner',
  estimatedMinutes: 16,
  demoType: 'react-context',
  isInteractive: true,
  objectives: [
    'Identify prop drilling across intermediate components that never use the prop.',
    'Wrap a subtree with Context.Provider and consume values with useContext().',
    'Know the exact boundary between useState, Context API, and Redux Toolkit.',
  ],
  whatIsIt:
    'React Context API lets a parent share values (like theme, locale, or current user) with any deeply nested child without passing props manually through every layer in between.',
  whyDoWeNeedIt:
    'Passing theme={theme} through Layout → Page → Sidebar → Card → Button just so Button can style itself makes refactoring painful. Context lets Button read theme directly.',
  problemItSolves:
    'Context eliminates prop drilling for low-frequency global values. And understanding its limits (every consumer re-renders when context changes) explains why larger apps choose Redux Toolkit for complex, frequently changing state.',
  howItWorksInternally: [
    'createContext(defaultValue) creates a Context channel.',
    'Wrapping a tree in <ThemeContext.Provider value={theme}> supplies the current value.',
    'Any nested component calling useContext(ThemeContext) reads the nearest Provider value above it.',
    'Whenever the Provider value changes, React re-renders every consumer component reading that context.',
  ],
  realWorldAnalogy: {
    title: 'Building Wi-Fi vs Passing a USB Cable',
    description:
      'Prop drilling is handing a USB cable down floor by floor through people who never plug it in. Context API is Wi-Fi: the router (Provider) broadcasts on one channel, and any device that needs it (useContext) connects directly.',
  },
  realWorldExample:
    'Dark/light theme toggles, language/i18n selectors, and lightweight auth user metadata use Context cleanly. Rapidly changing carts, multi-slice workflows, and API caches belong in Redux Toolkit + RTK Query.',
  comparison: {
    title: 'useState vs Context API vs Redux Toolkit',
    rows: [
      {
        aspect: 'Best For',
        reduxToolkit: 'Complex shared state, multi-slice workflows, DevTools time-travel.',
        rtkQuery: 'Server data caching, refetching, invalidation (companion to RTK).',
      },
      {
        aspect: 'Prop Drilling',
        reduxToolkit: 'Zero — any component calls useSelector().',
        rtkQuery: 'Zero — any component calls generated query hooks.',
      },
      {
        aspect: 'Selective Re-renders',
        reduxToolkit: 'Built-in via useSelector() equality check.',
        rtkQuery: 'Built-in per endpoint subscription.',
      },
    ],
  },
  flowNodes: [
    {
      id: 'ctx-provider',
      label: 'ThemeContext.Provider',
      subtitle: 'value={{ theme }}',
      kind: 'store',
      x: 40,
      y: 120,
    },
    {
      id: 'ctx-mid',
      label: 'Layout / Sidebar',
      subtitle: 'No theme prop needed!',
      kind: 'selector',
      x: 310,
      y: 120,
    },
    {
      id: 'ctx-leaf',
      label: 'Deep Button',
      subtitle: 'useContext(ThemeContext)',
      kind: 'ui',
      x: 590,
      y: 120,
    },
  ],
  flowEdges: [
    { id: 'ctx-e1', source: 'ctx-provider', target: 'ctx-mid', label: 'wraps' },
    { id: 'ctx-e2', source: 'ctx-provider', target: 'ctx-leaf', label: 'direct broadcast' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Provider wraps the subtree',
      description: 'ThemeContext.Provider broadcasts value="dark" to every descendant.',
      activeNodeId: 'ctx-provider',
      highlightedLines: [5],
      stateSnapshotLabel: 'Context Value',
      stateSnapshot: { theme: 'dark' },
    },
    {
      stepIndex: 1,
      title: '2. Middle components stay clean',
      description: 'Layout and Sidebar do not accept or forward any theme prop.',
      activeNodeId: 'ctx-mid',
      highlightedLines: [6],
      stateSnapshotLabel: 'Prop Drilling',
      stateSnapshot: { middlemanPropsPassed: 0 },
    },
    {
      stepIndex: 2,
      title: '3. Deep child reads directly',
      description: 'useContext(ThemeContext) reads "dark" straight from the nearest Provider.',
      activeNodeId: 'ctx-leaf',
      activeEdgeId: 'ctx-e2',
      highlightedLines: [12],
      stateSnapshotLabel: 'Consumer Output',
      stateSnapshot: { buttonTheme: 'dark' },
    },
  ],
  codeExamples: [
    {
      id: 'context-code',
      title: 'ThemeContext.tsx',
      filename: 'ThemeContext.tsx',
      language: 'tsx',
      code: `const ThemeContext = createContext<'dark' | 'light'>('dark');

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  return (
    <ThemeContext.Provider value={theme}>
      <Layout />
    </ThemeContext.Provider>
  );
}

function ThemeButton() {
  const theme = useContext(ThemeContext);
  return <button data-theme={theme}>Current: {theme}</button>;
}`,
      output: 'Toggle theme -> Provider updates -> ThemeButton reads new theme with zero prop drilling',
      lineExplanations: [
        {
          lines: [1],
          title: 'Create the context channel',
          explanation: 'Provides a default value used only if no Provider wraps the consumer.',
          keywords: ['createContext'],
        },
        {
          lines: [6, 7, 8],
          title: 'Broadcast with Provider',
          explanation: 'Any component inside Layout can now read theme without prop forwarding.',
          keywords: ['Provider', 'value'],
        },
        {
          lines: [13],
          title: 'Consume with useContext',
          explanation: 'Reads the nearest Provider value directly inside the leaf component.',
          keywords: ['useContext'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-context-everything',
      title: 'Putting rapidly updating app state inside one giant Context',
      wrongCode: `<AppContext.Provider value={{ user, cart, todos, theme, filters }}>`,
      rightCode: `// Split contexts OR use Redux Toolkit for selective subscriptions.`,
      whyItMatters:
        'When one field changes, every component calling useContext(AppContext) re-renders unnecessarily.',
    },
  ],
  exercises: [
    {
      id: 'ex-lang-context',
      title: 'Create a LanguageContext',
      difficulty: 'beginner',
      prompt: 'Create a context holding "en" | "ta" | "hi" and read it inside a Greeting component.',
      hints: ['Use createContext("en") and useContext(LanguageContext).'],
      solutionCode: `const LanguageContext = createContext('en');\nconst lang = useContext(LanguageContext);`,
    },
  ],
  quiz: [
    {
      id: 'q-react-ctx-1',
      question: 'What main problem does React Context API solve?',
      options: [
        { id: 'a', label: 'Prop drilling through intermediate components that do not use the prop' },
        { id: 'b', label: 'Compiling TypeScript faster' },
        { id: 'c', label: 'Replacing SQL queries in PostgreSQL' },
        { id: 'd', label: 'Automatically caching REST API responses' },
      ],
      correctOptionId: 'a',
      explanation: 'Context passes shared values directly to descendants without threading props through every middle layer.',
    },
  ],
};
