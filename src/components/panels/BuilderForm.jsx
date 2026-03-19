import { GripVertical, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { sectionLabels } from '../../data/defaultPortfolio';
import { cn } from '../../utils/cn';

function Field({ label, ...props }) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      <input
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
    </label>
  );
}

function Textarea({ label, ...props }) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      <textarea
        {...props}
        className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
    </label>
  );
}

export function BuilderForm({
  portfolio,
  onFieldChange,
  onListChange,
  onListAdd,
  onListRemove,
  onSectionToggle,
  onSectionReorder,
}) {
  const { profile, skills, projects, socials, sectionOrder, visibleSections } = portfolio;

  const handleDragStart = (event, index) => {
    event.dataTransfer.setData('text/plain', String(index));
  };

  const handleDrop = (event, newIndex) => {
    const oldIndex = Number(event.dataTransfer.getData('text/plain'));
    if (!Number.isNaN(oldIndex)) {
      onSectionReorder(oldIndex, newIndex);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-5 sm:p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300">
            Content Studio
          </p>
          <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">Build your narrative</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Every field updates the portfolio instantly. Drag sections to change layout priority.
          </p>
        </div>

        <section className="space-y-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Profile
          </h3>
          <Field
            label="Name"
            value={profile.name}
            placeholder="Ada Lovelace"
            onChange={(event) => onFieldChange('profile', 'name', event.target.value)}
          />
          <Field
            label="Title"
            value={profile.title}
            placeholder="Frontend Engineer and Design Systems Advocate"
            onChange={(event) => onFieldChange('profile', 'title', event.target.value)}
          />
          <Textarea
            label="Bio"
            value={profile.bio}
            placeholder="Write a concise bio that balances craft, product thinking, and impact."
            onChange={(event) => onFieldChange('profile', 'bio', event.target.value)}
          />
          <Field
            label="Location"
            value={profile.location}
            placeholder="Bangalore, India"
            onChange={(event) => onFieldChange('profile', 'location', event.target.value)}
          />
        </section>

        <section className="space-y-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Skills
            </h3>
            <button
              type="button"
              onClick={() => onListAdd('skills', '')}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
            >
              <Plus size={14} />
              Add Skill
            </button>
          </div>
          <div className="space-y-3">
            {skills.map((skill, index) => (
              <div key={`${skill}-${index}`} className="flex items-center gap-2">
                <input
                  value={skill}
                  onChange={(event) => onListChange('skills', index, 'value', event.target.value)}
                  placeholder="React"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => onListRemove('skills', index)}
                  className="rounded-2xl border border-slate-200 p-3 text-slate-500 transition hover:text-rose-500 dark:border-slate-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Projects
            </h3>
            <button
              type="button"
              onClick={() =>
                onListAdd('projects', {
                  name: '',
                  summary: '',
                  stack: '',
                  link: '',
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
            >
              <Plus size={14} />
              Add Project
            </button>
          </div>
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div key={`${project.name}-${index}`} className="space-y-3 rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                <Field
                  label={`Project ${index + 1} Name`}
                  value={project.name}
                  placeholder="Realtime Analytics Dashboard"
                  onChange={(event) => onListChange('projects', index, 'name', event.target.value)}
                />
                <Textarea
                  label="Summary"
                  value={project.summary}
                  placeholder="What problem it solves and the outcome."
                  onChange={(event) => onListChange('projects', index, 'summary', event.target.value)}
                />
                <Field
                  label="Tech Stack"
                  value={project.stack}
                  placeholder="React, TypeScript, Node.js"
                  onChange={(event) => onListChange('projects', index, 'stack', event.target.value)}
                />
                <Field
                  label="Link"
                  value={project.link}
                  placeholder="https://example.com"
                  onChange={(event) => onListChange('projects', index, 'link', event.target.value)}
                />
                <button
                  type="button"
                  onClick={() => onListRemove('projects', index)}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 dark:border-rose-900/60"
                >
                  <Trash2 size={14} />
                  Remove Project
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Social Links
            </h3>
            <button
              type="button"
              onClick={() => onListAdd('socials', { label: '', url: '' })}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
            >
              <Plus size={14} />
              Add Link
            </button>
          </div>
          <div className="space-y-4">
            {socials.map((social, index) => (
              <div key={`${social.label}-${index}`} className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
                <Field
                  label="Label"
                  value={social.label}
                  placeholder="GitHub"
                  onChange={(event) => onListChange('socials', index, 'label', event.target.value)}
                />
                <Field
                  label="URL"
                  value={social.url}
                  placeholder="https://github.com/username"
                  onChange={(event) => onListChange('socials', index, 'url', event.target.value)}
                />
                <button
                  type="button"
                  onClick={() => onListRemove('socials', index)}
                  className="mb-1 rounded-2xl border border-slate-200 p-3 text-slate-500 transition hover:text-rose-500 dark:border-slate-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[28px] border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Section Order
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Drag to reorder. Toggle visibility instantly.</p>
          </div>

          <div className="space-y-2">
            {sectionOrder.map((sectionId, index) => (
              <motion.div
                key={sectionId}
                layout
                draggable
                onDragStart={(event) => handleDragStart(event, index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, index)}
                className={cn(
                  'flex items-center justify-between rounded-2xl border px-4 py-3 transition',
                  visibleSections[sectionId]
                    ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                    : 'border-slate-200/70 bg-slate-100/70 opacity-60 dark:border-slate-800 dark:bg-slate-950',
                )}
              >
                <div className="flex items-center gap-3">
                  <GripVertical size={16} className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                    {sectionLabels[sectionId]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSectionToggle(sectionId)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-semibold',
                    visibleSections[sectionId]
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                  )}
                >
                  {visibleSections[sectionId] ? 'Visible' : 'Hidden'}
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
