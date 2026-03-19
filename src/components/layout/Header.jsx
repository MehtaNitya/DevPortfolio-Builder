import { Download, Laptop, Moon, Sparkles, Sun, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const themes = [
  { id: 'minimal', label: 'Minimal' },
  { id: 'dark', label: 'Dark' },
  { id: 'card', label: 'Card' },
];

export function Header({
  completion,
  mode,
  theme,
  device,
  onThemeChange,
  onModeToggle,
  onDeviceChange,
  onExport,
  onGenerateAi,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-white/35 bg-white/75 px-4 py-4 shadow-panel backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75 sm:px-6"
    >
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
            Startup-grade portfolio builder
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              DevPortfolio Builder
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Design, reorder, and export a polished developer portfolio with live editing and theme control.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 xl:items-end">
          <div className="flex flex-wrap items-center gap-2">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onThemeChange(item.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition',
                  theme === item.id
                    ? 'bg-slate-950 text-white shadow-glow dark:bg-white dark:text-slate-950'
                    : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-full bg-slate-200/70 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => onDeviceChange('desktop')}
                className={cn(
                  'rounded-full px-3 py-2 transition',
                  device === 'desktop' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500',
                )}
              >
                <Laptop size={16} />
              </button>
              <button
                type="button"
                onClick={() => onDeviceChange('mobile')}
                className={cn(
                  'rounded-full px-3 py-2 transition',
                  device === 'mobile' ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500',
                )}
              >
                <Smartphone size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={onModeToggle}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-slate-950"
            >
              {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              {mode === 'dark' ? 'Light UI' : 'Dark UI'}
            </button>

            <button
              type="button"
              onClick={onGenerateAi}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              <Sparkles size={16} />
              Generate AI Draft
            </button>

            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              <Download size={16} />
              Export HTML
            </button>
          </div>

          <div className="w-full max-w-xs">
            <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              <span>Portfolio completion</span>
              <span>{completion}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                animate={{ width: `${completion}%` }}
                className="h-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-400"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
