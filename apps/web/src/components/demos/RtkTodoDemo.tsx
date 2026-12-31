import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  addTodo,
  deleteTodo,
  resetTodosDemo,
  toggleTodo,
  updateTodo,
} from '../../store/todoDemoSlice';
import { StateInspector } from '../common/StateInspector';

interface RtkTodoDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RtkTodoDemo({ onTriggerStepSequence }: RtkTodoDemoProps) {
  const dispatch = useAppDispatch();
  const { items, lastActionType, history } = useAppSelector(
    (state) => state.todoDemo
  );
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const completedCount = items.filter((item) => item.completed).length;

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    dispatch(addTodo(newTitle));
    setNewTitle('');
    onTriggerStepSequence?.();
  };

  const handleSaveEdit = (id: string) => {
    if (!editingTitle.trim()) return;
    dispatch(updateTodo({ id, title: editingTitle }));
    setEditingId(null);
    setEditingTitle('');
    onTriggerStepSequence?.();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold text-white">
                Interactive Redux Todo List
              </h4>
              <p className="text-xs text-slate-400">
                {completedCount} of {items.length} tasks completed
              </p>
            </div>
            <button
              onClick={() => dispatch(resetTodosDemo())}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
          </div>

          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add a task (dispatches todos/addTodo)..."
              className="flex-1 rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          <div className="space-y-2">
            {items.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-800 p-6 text-center text-xs text-slate-500">
                All tasks removed. Add a new one to see todos/addTodo execute.
              </div>
            ) : (
              items.map((todo) => {
                const isEditing = editingId === todo.id;
                return (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 rounded-lg border border-slate-800 bg-surface-850/70 px-3.5 py-2.5"
                  >
                    <button
                      onClick={() => {
                        dispatch(toggleTodo(todo.id));
                        onTriggerStepSequence?.();
                      }}
                      className="shrink-0 text-slate-400 hover:text-emerald-400 transition-colors"
                      aria-label="Toggle completed"
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    {isEditing ? (
                      <div className="flex-1 flex items-center gap-2">
                        <input
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="flex-1 rounded bg-surface-950 border border-violet-500/60 px-2.5 py-1 text-sm text-white focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveEdit(todo.id)}
                          className="p-1.5 rounded bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <span
                          className={`flex-1 text-sm ${
                            todo.completed
                              ? 'line-through text-slate-500'
                              : 'text-slate-100'
                          }`}
                        >
                          {todo.title}
                        </span>
                        <button
                          onClick={() => {
                            setEditingId(todo.id);
                            setEditingTitle(todo.title);
                          }}
                          className="p-1.5 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition-colors"
                          aria-label="Edit todo"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            dispatch(deleteTodo(todo.id));
                            onTriggerStepSequence?.();
                          }}
                          className="p-1.5 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                          aria-label="Delete todo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-800 bg-surface-850/70 text-xs font-semibold uppercase tracking-wider text-slate-300">
            Action Stream
          </div>
          <div className="max-h-48 overflow-y-auto divide-y divide-slate-800/70">
            {history.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 text-center">
                Add, toggle, edit, or delete a todo to record Redux actions here.
              </div>
            ) : (
              history.map((log) => (
                <div
                  key={log.id}
                  className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono font-semibold text-violet-300">
                      {log.type}
                    </span>
                    <div className="text-[11px] font-mono text-slate-400 truncate">
                      payload: {JSON.stringify(log.payload)}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {log.timestamp}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <StateInspector
          title="Redux Store: state.todoDemo"
          badgeText={`${items.length} items`}
          data={{
            lastActionType,
            totalItems: items.length,
            completedCount,
            items,
          }}
        />
      </div>
    </div>
  );
}
