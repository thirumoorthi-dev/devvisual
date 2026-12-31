import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Compass,
  FlaskConical,
  LayoutDashboard,
  Menu,
  Settings,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  getOverallCompletionStats,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../../store/hooks';
import { ModuleIcon } from '../common/ModuleIcon';

const PRIMARY_NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/modules', label: 'Modules', icon: BookOpen },
  { to: '/playground', label: 'Playground', icon: FlaskConical },
  { to: '/quizzes', label: 'Quizzes', icon: Trophy },
  { to: '/progress', label: 'Progress', icon: Compass },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const progress = useAppSelector((state) => state.progress);
  const stats = getOverallCompletionStats(LESSONS, progress);

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-800/80">
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white">
              DevVisual
            </div>
            <div className="text-[10px] text-slate-400 font-medium">
              Interactive Learning Lab
            </div>
          </div>
        </NavLink>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <nav className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </div>
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-500/15 text-violet-200 border border-violet-500/25'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <nav className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Learning Modules
          </div>
          {LEARNING_MODULES.map((mod) => {
            const liveCount = LESSONS.filter((l) => l.moduleId === mod.id).length;
            return (
              <NavLink
                key={mod.id}
                to={`/modules/${mod.id}`}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  }`
                }
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ModuleIcon
                    name={mod.icon}
                    className="w-4 h-4 shrink-0"
                    style={{ color: mod.color }}
                  />
                  <span className="truncate">{mod.shortTitle}</span>
                </div>
                {liveCount > 0 ? (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                    {liveCount} live
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-500">Soon</span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800/80">
        <div className="rounded-xl bg-surface-850 border border-slate-800 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-400 font-medium">Course Progress</span>
            <span className="text-violet-300 font-semibold">{stats.percent}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            {stats.completedLessons} of {stats.totalLessons} interactive lessons done
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface-950 text-slate-100">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/80 bg-surface-900">
        {renderSidebarContent()}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-surface-900 border-r border-slate-800">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-slate-800/80 bg-surface-950/85 backdrop-blur-md flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs font-medium text-slate-400 truncate">
              {location.pathname === '/'
                ? 'Welcome back — see how code actually executes'
                : 'DevVisual · Interactive Programming Lab'}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-xs font-medium text-violet-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Real Redux Toolkit Store
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
