export function BuilderLayout({ formPanel, previewPanel }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
      <aside className="min-h-[calc(100vh-160px)] rounded-[32px] border border-white/35 bg-white/75 shadow-panel backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75">
        {formPanel}
      </aside>
      <main className="min-h-[calc(100vh-160px)] rounded-[32px] border border-white/35 bg-white/55 shadow-panel backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55">
        {previewPanel}
      </main>
    </div>
  );
}
