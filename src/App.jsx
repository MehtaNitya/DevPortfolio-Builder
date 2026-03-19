import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BuilderLayout } from './components/layout/BuilderLayout';
import { Header } from './components/layout/Header';
import { BuilderForm } from './components/panels/BuilderForm';
import { PreviewPanel } from './components/panels/PreviewPanel';
import { usePortfolioBuilder } from './hooks/usePortfolioBuilder';
import { exportPortfolioHtml } from './utils/exportPortfolio';

const loadingSteps = ['Preparing canvas', 'Applying theme', 'Syncing preview'];

export default function App() {
  const {
    portfolio,
    setTheme,
    setMode,
    setDevice,
    updateField,
    updateListItem,
    addListItem,
    removeListItem,
    reorderSections,
    toggleSection,
    inlineUpdateSection,
    generateAiDraft,
  } = usePortfolioBuilder();

  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  const completion = useMemo(() => {
    const required = [
      portfolio.profile.name,
      portfolio.profile.title,
      portfolio.profile.bio,
      portfolio.skills.filter(Boolean).join(''),
      portfolio.projects[0]?.name,
      portfolio.socials[0]?.label,
    ];

    const filled = required.filter(Boolean).length;
    return Math.round((filled / required.length) * 100);
  }, [portfolio]);

  const handleExport = () => {
    const html = exportPortfolioHtml(portfolio);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${portfolio.profile.name || 'devportfolio'}-portfolio.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={portfolio.mode}>
      <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(249,115,22,0.16),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(249,115,22,0.12),_transparent_25%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)]">
          <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:72px_72px] opacity-40" />
          <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col px-4 pb-6 pt-4 sm:px-6 lg:px-8">
            <Header
              completion={completion}
              mode={portfolio.mode}
              theme={portfolio.theme}
              device={portfolio.device}
              onThemeChange={setTheme}
              onModeToggle={() => setMode(portfolio.mode === 'dark' ? 'light' : 'dark')}
              onDeviceChange={setDevice}
              onExport={handleExport}
              onGenerateAi={() => generateAiDraft()}
            />

            <AnimatePresence mode="wait">
              {booting ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid flex-1 gap-6 py-6 lg:grid-cols-[420px_minmax(0,1fr)]"
                >
                  <div className="space-y-4 rounded-[32px] border border-white/30 bg-white/70 p-6 shadow-panel backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
                    {loadingSteps.map((step, index) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.15 }}
                        className="space-y-2"
                      >
                        <div className="h-3 w-32 rounded-full bg-slate-300/70 dark:bg-slate-700/70" />
                        <div className="h-10 rounded-2xl bg-slate-200/80 dark:bg-slate-800/80" />
                        <p className="text-sm text-slate-500 dark:text-slate-400">{step}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="rounded-[32px] border border-white/30 bg-white/70 p-6 shadow-panel backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
                    <div className="h-full min-h-[600px] animate-pulse rounded-[28px] bg-slate-200/70 dark:bg-slate-800/70" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="builder"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="flex-1 py-6"
                >
                  <BuilderLayout
                    formPanel={
                      <BuilderForm
                        portfolio={portfolio}
                        onFieldChange={updateField}
                        onListChange={updateListItem}
                        onListAdd={addListItem}
                        onListRemove={removeListItem}
                        onSectionToggle={toggleSection}
                        onSectionReorder={reorderSections}
                      />
                    }
                    previewPanel={<PreviewPanel portfolio={portfolio} onInlineUpdate={inlineUpdateSection} />}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
