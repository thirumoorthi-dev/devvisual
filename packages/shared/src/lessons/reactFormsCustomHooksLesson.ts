import { Lesson } from '../types';

export const reactFormsCustomHooksLesson: Lesson = {
  id: 'react-forms-custom-hooks',
  slug: 'react-controlled-forms-custom-hooks',
  moduleId: 'react',
  title: 'Controlled Forms & Reusable Custom Hooks',
  summary:
    'Make React state the single source of truth for form inputs, validate live on change, and extract repeating logic into a clean custom hook.',
  difficulty: 'beginner',
  estimatedMinutes: 16,
  demoType: 'react-forms-custom-hooks',
  isInteractive: true,
  objectives: [
    'Build a controlled input using value={state} and onChange={handler}.',
    'Show instant validation feedback derived directly from React state.',
    'Extract repeated input/validation logic into a reusable custom hook (useField).',
  ],
  whatIsIt:
    'In a controlled form, React state holds the input’s exact current text. A custom hook is simply a reusable JavaScript function starting with "use" that bundles hooks like useState or useEffect so multiple components can share logic cleanly.',
  whyDoWeNeedIt:
    'When you read values straight from the DOM, live validation, button disabling, and resetting forms become messy. Extracting form field logic into a custom hook eliminates duplicate code across Login, Register, and Profile screens.',
  problemItSolves:
    'Uncontrolled inputs let the DOM hold one value while React thinks it has another. Controlled components + custom hooks keep UI, validation errors, and submit payloads perfectly synchronized.',
  howItWorksInternally: [
    'Input receives value={name} and onChange={(e) => setName(e.target.value)}.',
    'Every keystroke triggers setName, updating React state and re-rendering the input with the new character.',
    'Validation errors are derived right from the state (no duplicate error state needed for simple rules).',
    'A custom hook like useFormField() returns { value, onChange, error, reset } so any form can reuse it.',
  ],
  realWorldAnalogy: {
    title: 'A Live Form Check-In Kiosk',
    description:
      'Instead of waiting until you mail a paper form to tell you an email is missing "@", the kiosk checks each keystroke immediately and keeps the Submit button locked until every rule passes.',
  },
  realWorldExample:
    'Login screens, customer onboarding forms, and ERP order entry modals all rely on controlled inputs (or libraries like React Hook Form built on top of these fundamentals).',
  flowNodes: [
    { id: 'rf-type', label: 'User Types', subtitle: 'onChange event', kind: 'event', x: 40, y: 120 },
    { id: 'rf-hook', label: 'useFormField()', subtitle: 'Updates useState', kind: 'action', x: 255, y: 120 },
    { id: 'rf-validate', label: 'Live Validation', subtitle: 'Derived error msg', kind: 'reducer', x: 475, y: 45 },
    { id: 'rf-input', label: 'Input value={val}', subtitle: 'Single source of truth', kind: 'ui', x: 475, y: 205 },
  ],
  flowEdges: [
    { id: 'rf-e1', source: 'rf-type', target: 'rf-hook', label: 'e.target.value' },
    { id: 'rf-e2', source: 'rf-hook', target: 'rf-validate', label: 'checks rule' },
    { id: 'rf-e3', source: 'rf-hook', target: 'rf-input', label: 'binds value' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Keystroke fires onChange',
      description: 'React captures e.target.value and passes it into the custom hook setter.',
      activeNodeId: 'rf-type',
      highlightedLines: [3, 4],
      stateSnapshotLabel: 'Event',
      stateSnapshot: { keystroke: 'a', nextValue: 'ananya' },
    },
    {
      stepIndex: 1,
      title: '2. Custom hook updates state & runs rule',
      description: 'useFormField stores the new value and immediately computes whether an error exists.',
      activeNodeId: 'rf-validate',
      activeEdgeId: 'rf-e2',
      highlightedLines: [5, 6],
      stateSnapshotLabel: 'Validation',
      stateSnapshot: { value: 'ananya', isValid: true, error: null },
    },
    {
      stepIndex: 2,
      title: '3. Controlled input displays state value',
      description: 'value={field.value} ensures React state always matches what the user sees.',
      activeNodeId: 'rf-input',
      activeEdgeId: 'rf-e3',
      highlightedLines: [12],
      stateSnapshotLabel: 'Synced Input',
      stateSnapshot: { domValue: 'ananya', stateValue: 'ananya' },
    },
  ],
  codeExamples: [
    {
      id: 'custom-hook-code',
      title: 'useFormField.ts',
      filename: 'useFormField.ts',
      language: 'typescript',
      code: `export function useFormField(
  initial: string,
  validate: (v: string) => string | null
) {
  const [value, setValue] = useState(initial);
  const error = validate(value);

  return {
    value,
    error,
    onChange: (next: string) => setValue(next),
    reset: () => setValue(initial),
  };
}`,
      output: 'Reuse useFormField() across Name, Email, and Search inputs cleanly',
      lineExplanations: [
        {
          lines: [1, 2, 3, 4],
          title: 'Name custom hooks with "use"',
          explanation: 'The "use" prefix tells React and ESLint that hook rules apply inside this function.',
          keywords: ['custom hook', 'use prefix'],
        },
        {
          lines: [6],
          title: 'Derive validation instead of duplicating state',
          explanation: 'Computing error directly from value guarantees it can never go out of sync.',
          keywords: ['derived state', 'validation'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-no-onchange',
      title: 'Passing value={state} without an onChange handler',
      wrongCode: `<input value={email} />`,
      rightCode: `<input value={email} onChange={(e) => setEmail(e.target.value)} />`,
      whyItMatters: 'Without onChange, the input becomes frozen and ignores all typing.',
    },
  ],
  exercises: [
    {
      id: 'ex-email-rule',
      title: 'Add a minimum password rule',
      difficulty: 'beginner',
      prompt: 'Pass a validator to useFormField that returns "Min 6 chars" when value.length < 6.',
      hints: ['(v) => (v.length < 6 ? "Min 6 chars" : null)'],
      solutionCode: `const password = useFormField('', (v) =>\n  v.length < 6 ? 'Min 6 chars' : null\n);`,
    },
  ],
  quiz: [
    {
      id: 'q-react-form-1',
      question: 'What makes a React input a "controlled component"?',
      options: [
        { id: 'a', label: 'Its value is driven by React state and updated through onChange' },
        { id: 'b', label: 'It uses a CSS class named .controlled' },
        { id: 'c', label: 'It has no onChange handler' },
        { id: 'd', label: 'It reads its value with document.querySelector' },
      ],
      correctOptionId: 'a',
      explanation: 'Controlled inputs keep React state as the single source of truth for the input value.',
    },
  ],
};
