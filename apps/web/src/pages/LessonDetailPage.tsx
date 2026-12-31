import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Code2,
  Lightbulb,
  Target,
} from 'lucide-react';
import {
  getLessonBySlug,
  getModuleById,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  markLessonViewed,
  saveQuizScore,
  toggleBookmark,
  toggleLessonCompleted,
} from '../store/progressSlice';
import { FlowDiagram } from '../components/visual/FlowDiagram';
import { StepExecutionController } from '../components/visual/StepExecutionController';
import { CodeExplainer } from '../components/visual/CodeExplainer';
import { QuizPanel } from '../components/visual/QuizPanel';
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

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'flow', label: 'Visual Flow & Steps' },
  { id: 'playground', label: 'Interactive Demo' },
  { id: 'code', label: 'Code Explained' },
  { id: 'mistakes', label: 'Common Mistakes' },
  { id: 'exercise', label: 'Practice Exercise' },
  { id: 'quiz', label: 'Quiz' },
];

export function LessonDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const progress = useAppSelector((state) => state.progress);
  const lesson = slug ? getLessonBySlug(LESSONS, slug) : undefined;

  const [stepIndex, setStepIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    if (lesson) {
      dispatch(markLessonViewed(lesson.id));
      setStepIndex(0);
      setShowSolution(false);
    }
  }, [lesson?.id, dispatch]);

  if (!lesson) {
    return (
      <div className="rounded-xl border border-slate-800 bg-surface-900 p-8 text-center space-y-3">
        <h2 className="text-lg font-bold text-white">Lesson not found</h2>
        <Link to="/" className="text-sm text-violet-400 hover:underline">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const mod = getModuleById(LEARNING_MODULES, lesson.moduleId);
  const lessonProgress = progress.lessons[lesson.id];
  const isCompleted = lessonProgress?.status === 'completed';
  const isBookmarked = progress.bookmarks.includes(lesson.id);
  const activeStep = lesson.defaultSteps[stepIndex] ?? lesson.defaultSteps[0];

  const triggerStepPulse = () => {
    setStepIndex((prev) => (prev + 1) % lesson.defaultSteps.length);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-12">
      <div className="xl:col-span-9 space-y-8 min-w-0">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/modules/${lesson.moduleId}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              {mod?.title ?? 'Back to Module'}
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(toggleBookmark(lesson.id))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  isBookmarked
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : 'bg-surface-900 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              <button
                onClick={() =>
                  dispatch(
                    toggleLessonCompleted({
                      lessonId: lesson.id,
                      minutes: lesson.estimatedMinutes,
                    })
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isCompleted
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-violet-600 hover:bg-violet-500 text-white border-transparent'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCompleted ? 'Completed' : 'Mark as Completed'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  color: mod?.color ?? '#a78bfa',
                  backgroundColor: mod?.accentBg ?? 'rgba(124,58,237,0.14)',
                }}
              >
                {mod?.shortTitle}
              </span>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                {lesson.difficulty}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                · {lesson.estimatedMinutes} min
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {lesson.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
              {lesson.summary}
            </p>
          </div>
        </div>

        <section id="overview" className="space-y-4 scroll-mt-20">
          <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Target className="w-4 h-4 text-violet-400" />
              Learning Objectives
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {lesson.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                1. What is it?
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lesson.whatIsIt}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                2. Why do we need it?
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lesson.whyDoWeNeedIt}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                3. Problem it solves
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lesson.problemItSolves}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Lightbulb className="w-4 h-4" />
                Real-World Analogy: {lesson.realWorldAnalogy.title}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lesson.realWorldAnalogy.description}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Real-World Example
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lesson.realWorldExample}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              4. How it works internally
            </div>
            <ol className="space-y-1.5 list-decimal list-inside text-xs text-slate-300 leading-relaxed">
              {lesson.howItWorksInternally.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </div>

          {lesson.comparison && (
            <div className="rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-800 bg-surface-850/70 text-sm font-semibold text-white">
                {lesson.comparison.title}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-surface-950 text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-2.5">Aspect</th>
                      <th className="px-4 py-2.5 text-violet-300">Redux Toolkit</th>
                      <th className="px-4 py-2.5 text-emerald-300">RTK Query</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {lesson.comparison.rows.map((row) => (
                      <tr key={row.aspect}>
                        <td className="px-4 py-2.5 font-semibold text-slate-200">
                          {row.aspect}
                        </td>
                        <td className="px-4 py-2.5 text-slate-300">
                          {row.reduxToolkit}
                        </td>
                        <td className="px-4 py-2.5 text-slate-300">
                          {row.rtkQuery}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        <section id="flow" className="space-y-4 scroll-mt-20">
          <div>
            <h2 className="text-lg font-bold text-white">
              Visual Execution Flow
            </h2>
            <p className="text-xs text-slate-400">
              Use the playback controls to step through how each part activates internally.
            </p>
          </div>
          <FlowDiagram
            nodes={lesson.flowNodes}
            edges={lesson.flowEdges}
            activeNodeId={activeStep?.activeNodeId}
            activeEdgeId={activeStep?.activeEdgeId}
            height={330}
          />
          <StepExecutionController
            steps={lesson.defaultSteps}
            currentIndex={stepIndex}
            onChangeIndex={setStepIndex}
          />
        </section>

        <section id="playground" className="space-y-4 scroll-mt-20">
          <div>
            <h2 className="text-lg font-bold text-white">
              Interactive Demonstration
            </h2>
            <p className="text-xs text-slate-400">
              Interact with real controls below and watch both the live Redux store and the flow diagram react.
            </p>
          </div>
          {lesson.demoType === 'rtk-counter' && (
            <RtkCounterDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'rtk-todo' && (
            <RtkTodoDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'rtk-multi-slice' && (
            <RtkMultiSliceDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'rtk-query-users' && (
            <RtkQueryUsersDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'rtk-query-advanced' && (
            <RtkQueryAdvancedDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'js-array-methods' && (
            <JsArrayMethodsDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'js-scope-hoisting' && (
            <JsScopeHoistingDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'js-closures' && (
            <JsClosuresDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'js-destructuring-spread' && (
            <JsDestructuringSpreadDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'js-event-loop' && (
            <JsEventLoopDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-usestate-render' && (
            <ReactUseStateDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-useeffect-lifecycle' && (
            <ReactUseEffectDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-useref' && (
            <ReactUseRefDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-memo-callback' && (
            <ReactMemoCallbackDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-forms-custom-hooks' && (
            <ReactFormsCustomHooksDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-props-lifting' && (
            <ReactPropsLiftingDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'react-context' && (
            <ReactContextDemo onTriggerStepSequence={triggerStepPulse} />
          )}
          {lesson.demoType === 'rn-core-basics' && (
            <RnFlexboxCompareDemo onTriggerStepSequence={triggerStepPulse} />
          )}
        </section>

        <section id="code" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">
              Code Explanation (Line by Line)
            </h2>
          </div>
          {lesson.codeExamples.map((ex) => (
            <CodeExplainer
              key={ex.id}
              example={ex}
              highlightedLines={activeStep?.highlightedLines}
            />
          ))}
        </section>

        <section id="mistakes" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-400" />
            <h2 className="text-lg font-bold text-white">Common Mistakes</h2>
          </div>
          <div className="grid gap-4">
            {lesson.commonMistakes.map((mistake) => (
              <div
                key={mistake.id}
                className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-3"
              >
                <div className="text-sm font-semibold text-white">
                  {mistake.title}
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-rose-400 mb-1.5">
                      Avoid
                    </div>
                    <pre className="text-xs font-mono text-rose-100 overflow-x-auto">
                      {mistake.wrongCode}
                    </pre>
                  </div>
                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                      Do This Instead
                    </div>
                    <pre className="text-xs font-mono text-emerald-100 overflow-x-auto">
                      {mistake.rightCode}
                    </pre>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {mistake.whyItMatters}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="exercise" className="space-y-4 scroll-mt-20">
          <h2 className="text-lg font-bold text-white">Practice Exercise</h2>
          {lesson.exercises.map((ex) => (
            <div
              key={ex.id}
              className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{ex.title}</h3>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-violet-500/15 text-violet-300">
                  {ex.difficulty}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {ex.prompt}
              </p>
              <ul className="text-xs text-slate-400 list-disc list-inside space-y-1">
                {ex.hints.map((hint) => (
                  <li key={hint}>{hint}</li>
                ))}
              </ul>
              <button
                onClick={() => setShowSolution((prev) => !prev)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200"
              >
                {showSolution ? 'Hide Solution' : 'Reveal Solution'}
              </button>
              {showSolution && (
                <pre className="rounded-lg bg-surface-950 border border-emerald-500/25 p-3 text-xs font-mono text-emerald-200 overflow-x-auto">
                  {ex.solutionCode}
                </pre>
              )}
            </div>
          ))}
        </section>

        <section id="quiz" className="scroll-mt-20">
          <QuizPanel
            questions={lesson.quiz}
            savedScore={lessonProgress?.quizScore}
            onComplete={(score, total) =>
              dispatch(saveQuizScore({ lessonId: lesson.id, score, total }))
            }
          />
        </section>
      </div>

      <aside className="hidden xl:block xl:col-span-3">
        <div className="sticky top-24 rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            On This Lesson
          </div>
          <nav className="space-y-1">
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="block rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
              >
                {sec.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}
