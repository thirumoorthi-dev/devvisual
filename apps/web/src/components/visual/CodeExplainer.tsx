import { useRef, useState } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { Check, Copy, Terminal } from 'lucide-react';
import { CodeExample } from '@devvisual/shared';

interface CodeExplainerProps {
  example: CodeExample;
  highlightedLines?: number[];
}

export function CodeExplainer({
  example,
  highlightedLines = [],
}: CodeExplainerProps) {
  const [copied, setCopied] = useState(false);
  const [activeExpIndex, setActiveExpIndex] = useState<number>(0);
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const decorationsRef = useRef<string[]>([]);

  const applyHighlights = (lines: number[]) => {
    const editor = editorRef.current;
    if (!editor) return;
    const model = editor.getModel();
    if (!model) return;
    decorationsRef.current = editor.deltaDecorations(
      decorationsRef.current,
      lines.map((lineNumber) => ({
        range: {
          startLineNumber: lineNumber,
          startColumn: 1,
          endLineNumber: lineNumber,
          endColumn: model.getLineMaxColumn(Math.min(lineNumber, model.getLineCount())),
        },
        options: {
          isWholeLine: true,
          className: 'devvisual-highlight-line',
        },
      }))
    );
  };

  const handleMount: OnMount = (editor) => {
    editorRef.current = editor;
    const linesToShow =
      highlightedLines.length > 0
        ? highlightedLines
        : example.lineExplanations[0]?.lines ?? [];
    applyHighlights(linesToShow);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const languageMap: Record<CodeExample['language'], string> = {
    tsx: 'typescript',
    typescript: 'typescript',
    javascript: 'javascript',
    json: 'json',
    sql: 'sql',
    csharp: 'csharp',
  };

  return (
    <div className="space-y-4">
      <style>{`
        .devvisual-highlight-line {
          background-color: rgba(124, 58, 237, 0.22) !important;
          border-left: 3px solid #a78bfa !important;
        }
      `}</style>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-xl border border-slate-800 bg-surface-900 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-surface-850">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <span className="text-xs font-mono text-slate-300 ml-2">
                {example.filename}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="h-[360px] w-full">
            <Editor
              height="100%"
              language={languageMap[example.language]}
              value={example.code}
              theme="vs-dark"
              onMount={handleMount}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: 'JetBrains Mono, monospace',
                lineHeight: 22,
                scrollBeyondLastLine: false,
                renderLineHighlight: 'none',
                padding: { top: 12, bottom: 12 },
              }}
            />
          </div>

          {example.output && (
            <div className="border-t border-slate-800 bg-surface-950 px-4 py-2.5 flex items-center gap-2 text-xs font-mono text-emerald-300 overflow-x-auto">
              <Terminal className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
              <span>{example.output}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">
            Line-by-Line Explanation
          </div>
          {example.lineExplanations.map((item, idx) => {
            const isSelected = activeExpIndex === idx;
            return (
              <button
                key={item.title}
                onClick={() => {
                  setActiveExpIndex(idx);
                  applyHighlights(item.lines);
                }}
                className={`w-full text-left rounded-xl border p-3.5 transition-all ${
                  isSelected
                    ? 'border-violet-500/50 bg-violet-500/10'
                    : 'border-slate-800 bg-surface-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-white">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                    L{item.lines[0]}
                    {item.lines.length > 1
                      ? `–${item.lines[item.lines.length - 1]}`
                      : ''}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.explanation}
                </p>
                {item.keywords && item.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
