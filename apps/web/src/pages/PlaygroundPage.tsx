import { useState } from 'react';
import { Atom, Code2, Globe, Layers, ListTodo, RefreshCw, Zap } from 'lucide-react';
import { RtkCounterDemo } from '../components/demos/RtkCounterDemo';
import { RtkTodoDemo } from '../components/demos/RtkTodoDemo';
import { RtkMultiSliceDemo } from '../components/demos/RtkMultiSliceDemo';
import { RtkQueryUsersDemo } from '../components/demos/RtkQueryUsersDemo';
import { RtkQueryAdvancedDemo } from '../components/demos/RtkQueryAdvancedDemo';
import { JsArrayMethodsDemo } from '../components/demos/JsArrayMethodsDemo';
import { JsScopeHoistingDemo } from '../components/demos/JsScopeHoistingDemo';
import { JsClosuresDemo } from '../components/demos/JsClosuresDemo';
import { JsDestructuringSpreadDemo } from '../components/demos/JsDestructuringSpreadDemo';
import { JsEventLoopDemo } from '../components/demos/JsEventLoopDemo';
import { ReactUseStateDemo } from '../components/demos/ReactUseStateDemo';
import { ReactUseEffectDemo } from '../components/demos/ReactUseEffectDemo';
import { ReactUseRefDemo } from '../components/demos/ReactUseRefDemo';
import { ReactMemoCallbackDemo } from '../components/demos/ReactMemoCallbackDemo';
import { ReactFormsCustomHooksDemo } from '../components/demos/ReactFormsCustomHooksDemo';
import { ReactPropsLiftingDemo } from '../components/demos/ReactPropsLiftingDemo';
import { ReactContextDemo } from '../components/demos/ReactContextDemo';
import { RnFlexboxCompareDemo } from '../components/demos/RnFlexboxCompareDemo';

type TabKey =
  | 'js-scope-hoisting'
  | 'js-closures'
  | 'js-spread'
  | 'js-arrays'
  | 'js-event-loop'
  | 'react-props-lifting'
  | 'react-usestate'
  | 'react-useeffect'
  | 'react-useref'
  | 'react-memo-callback'
  | 'react-forms'
  | 'react-context'
  | 'rn-flexbox'
  | 'counter'
  | 'todo'
  | 'multi-slice'
  | 'users-api'
  | 'rtk-query-advanced';

const TABS: { key: TabKey; label: string; icon: typeof Layers; desc: string }[] = [
  {
    key: 'js-scope-hoisting',
    label: 'JS Scope & Hoisting',
    icon: Code2,
    desc: 'var vs let vs const & Temporal Dead Zone.',
  },
  {
    key: 'js-closures',
    label: 'JS Closures',
    icon: Zap,
    desc: 'Independent lexical backpacks in memory.',
  },
  {
    key: 'js-spread',
    label: 'JS Spread & Mutability',
    icon: Code2,
    desc: 'Immutable object copies vs direct mutation.',
  },
  {
    key: 'js-arrays',
    label: 'JS map/filter/reduce',
    icon: Code2,
    desc: 'Step item by item through immutable array transformations.',
  },
  {
    key: 'js-event-loop',
    label: 'JS Event Loop',
    icon: Zap,
    desc: 'Call Stack, Microtasks, and Macrotasks execution order.',
  },
  {
    key: 'react-props-lifting',
    label: 'React Props & Lifting',
    icon: Atom,
    desc: 'One-way data flow & syncing sibling components.',
  },
  {
    key: 'react-usestate',
    label: 'React useState',
    icon: Atom,
    desc: 'setState vs plain variables & Virtual DOM patching.',
  },
  {
    key: 'react-useeffect',
    label: 'React useEffect',
    icon: RefreshCw,
    desc: 'Live mount, dependency updates, skips & cleanup log.',
  },
  {
    key: 'react-useref',
    label: 'React useRef',
    icon: Atom,
    desc: 'DOM focus & mutable storage with zero re-renders.',
  },
  {
    key: 'react-memo-callback',
    label: 'useMemo / useCallback',
    icon: Zap,
    desc: 'Cache derived values & stabilize child props.',
  },
  {
    key: 'react-forms',
    label: 'Controlled Forms',
    icon: Code2,
    desc: 'Live validation & reusable custom hooks.',
  },
  {
    key: 'react-context',
    label: 'React Context API',
    icon: Atom,
    desc: 'Prop drilling vs Context vs Redux Toolkit.',
  },
  {
    key: 'rn-flexbox',
    label: 'RN Flexbox & Map',
    icon: Layers,
    desc: 'Web vs React Native tags & column default.',
  },
  {
    key: 'counter',
    label: 'RTK Counter',
    icon: Layers,
    desc: 'Single slice, actions, Immer draft, store & selector re-render.',
  },
  {
    key: 'todo',
    label: 'RTK Todo',
    icon: ListTodo,
    desc: 'Array CRUD with typed payloads & live action history.',
  },
  {
    key: 'multi-slice',
    label: 'RTK Multi-Slice',
    icon: Layers,
    desc: 'User, Cart & Notification slices inside one store.',
  },
  {
    key: 'users-api',
    label: 'RTK Query Users API',
    icon: Globe,
    desc: 'Simulated HTTP lifecycle, caching, providesTags & invalidatesTags.',
  },
  {
    key: 'rtk-query-advanced',
    label: 'RTK Query Pro',
    icon: Globe,
    desc: 'skip, pollingInterval, transformResponse & 401 JWT refresh.',
  },
];

export function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('js-arrays');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Interactive Playground</h1>
        <p className="text-sm text-slate-400 mt-1">
          Experiment freely with JavaScript, React, Redux Toolkit, and RTK Query visualizers.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`text-left rounded-xl border p-3.5 transition-all ${
                isActive
                  ? 'border-violet-500/60 bg-violet-500/10'
                  : 'border-slate-800 bg-surface-900 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-violet-300' : 'text-slate-400'
                  }`}
                />
                {tab.label}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{tab.desc}</p>
            </button>
          );
        })}
      </div>

      {activeTab === 'js-scope-hoisting' && <JsScopeHoistingDemo />}
      {activeTab === 'js-closures' && <JsClosuresDemo />}
      {activeTab === 'js-spread' && <JsDestructuringSpreadDemo />}
      {activeTab === 'js-arrays' && <JsArrayMethodsDemo />}
      {activeTab === 'js-event-loop' && <JsEventLoopDemo />}
      {activeTab === 'react-props-lifting' && <ReactPropsLiftingDemo />}
      {activeTab === 'react-usestate' && <ReactUseStateDemo />}
      {activeTab === 'react-useeffect' && <ReactUseEffectDemo />}
      {activeTab === 'react-useref' && <ReactUseRefDemo />}
      {activeTab === 'react-memo-callback' && <ReactMemoCallbackDemo />}
      {activeTab === 'react-forms' && <ReactFormsCustomHooksDemo />}
      {activeTab === 'react-context' && <ReactContextDemo />}
      {activeTab === 'rn-flexbox' && <RnFlexboxCompareDemo />}
      {activeTab === 'counter' && <RtkCounterDemo />}
      {activeTab === 'todo' && <RtkTodoDemo />}
      {activeTab === 'multi-slice' && <RtkMultiSliceDemo />}
      {activeTab === 'users-api' && <RtkQueryUsersDemo />}
      {activeTab === 'rtk-query-advanced' && <RtkQueryAdvancedDemo />}
    </div>
  );
}
