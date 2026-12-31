import { FormEvent, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { StateInspector } from '../common/StateInspector';

function useFormField(
  initial: string,
  validate: (value: string) => string | null
) {
  const [value, setValue] = useState(initial);
  const error = validate(value);
  return {
    value,
    error,
    onChange: (next: string) => setValue(next),
    reset: () => setValue(initial),
  };
}

interface ReactFormsCustomHooksDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactFormsCustomHooksDemo({
  onTriggerStepSequence,
}: ReactFormsCustomHooksDemoProps) {
  const nameField = useFormField('', (v) =>
    v.trim().length < 2 ? 'Enter at least 2 characters' : null
  );
  const emailField = useFormField('', (v) =>
    !v.includes('@') ? 'Must include @ symbol' : null
  );
  const [submitted, setSubmitted] = useState<string | null>(null);

  const isValid = !nameField.error && !emailField.error;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitted(`Submitted: ${nameField.value} (${emailField.value})`);
    onTriggerStepSequence?.();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-white">
            Controlled Form (useFormField)
          </div>
          <button
            type="button"
            onClick={() => {
              nameField.reset();
              emailField.reset();
              setSubmitted(null);
            }}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-slate-300">Full Name</span>
          <input
            value={nameField.value}
            onChange={(e) => {
              nameField.onChange(e.target.value);
              setSubmitted(null);
            }}
            placeholder="Ananya Rao"
            className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          {nameField.error && (
            <span className="text-[11px] text-amber-300">{nameField.error}</span>
          )}
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-slate-300">Email</span>
          <input
            value={emailField.value}
            onChange={(e) => {
              emailField.onChange(e.target.value);
              setSubmitted(null);
            }}
            placeholder="ananya@devvisual.dev"
            className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          {emailField.error && (
            <span className="text-[11px] text-amber-300">{emailField.error}</span>
          )}
        </label>

        <button
          type="submit"
          disabled={!isValid}
          className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white transition-colors"
        >
          Submit Controlled Form
        </button>

        {submitted && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {submitted}
          </div>
        )}
      </form>

      <div className="lg:col-span-6">
        <StateInspector
          title="Live Controlled State"
          badgeText={isValid ? 'VALID' : 'INVALID'}
          data={{
            name: { value: nameField.value, error: nameField.error },
            email: { value: emailField.value, error: emailField.error },
            canSubmit: isValid,
          }}
        />
      </div>
    </div>
  );
}
