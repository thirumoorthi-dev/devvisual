import { useState } from 'react';
import { CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QuizQuestion } from '@devvisual/shared';

interface QuizPanelProps {
  questions: QuizQuestion[];
  savedScore?: number;
  onComplete: (score: number, total: number) => void;
}

export function QuizPanel({ questions, savedScore, onComplete }: QuizPanelProps) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((q) => Boolean(selected[q.id]));
  const score = questions.reduce(
    (acc, q) => acc + (selected[q.id] === q.correctOptionId ? 1 : 0),
    0
  );

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score, questions.length);
  };

  const handleRetry = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-semibold text-white">
            Knowledge Assessment
          </h3>
        </div>
        {typeof savedScore === 'number' && !submitted && (
          <span className="text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            Best saved score: {savedScore}/{questions.length}
          </span>
        )}
      </div>

      {questions.map((q, qIdx) => {
        const chosenId = selected[q.id];
        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-3"
          >
            <div className="text-sm font-semibold text-white">
              <span className="text-violet-400 mr-2">Q{qIdx + 1}.</span>
              {q.question}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((opt) => {
                const isChosen = chosenId === opt.id;
                const isCorrect = opt.id === q.correctOptionId;

                let style =
                  'border-slate-800 bg-surface-850 text-slate-200 hover:border-slate-600';
                if (submitted) {
                  if (isCorrect) {
                    style =
                      'border-emerald-500/50 bg-emerald-500/10 text-emerald-200';
                  } else if (isChosen && !isCorrect) {
                    style = 'border-rose-500/50 bg-rose-500/10 text-rose-200';
                  } else {
                    style = 'border-slate-800/70 bg-surface-900 text-slate-500';
                  }
                } else if (isChosen) {
                  style =
                    'border-violet-500/60 bg-violet-500/15 text-violet-100';
                }

                return (
                  <button
                    key={opt.id}
                    disabled={submitted}
                    onClick={() =>
                      setSelected((prev) => ({ ...prev, [q.id]: opt.id }))
                    }
                    className={`flex items-start justify-between gap-2 text-left rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${style}`}
                  >
                    <span>
                      <span className="uppercase font-mono text-[11px] opacity-70 mr-1.5">
                        {opt.id}.
                      </span>
                      {opt.label}
                    </span>
                    {submitted && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    )}
                    {submitted && isChosen && !isCorrect && (
                      <XCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="rounded-lg bg-surface-950 border border-slate-800 px-3 py-2 text-xs text-slate-300 leading-relaxed">
                <span className="font-semibold text-cyan-300 mr-1">
                  Explanation:
                </span>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {submitted ? (
          <>
            <div className="text-sm font-semibold text-white">
              Score:{' '}
              <span className="text-emerald-400">
                {score} / {questions.length}
              </span>{' '}
              ({Math.round((score / questions.length) * 100)}%)
            </div>
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Quiz
            </button>
          </>
        ) : (
          <button
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Check Answers
          </button>
        )}
      </div>
    </div>
  );
}
