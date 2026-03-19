import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, PenLine } from 'lucide-react';
import { themeClasses } from '../../data/themes';
import { sectionLabels } from '../../data/defaultPortfolio';
import { cn } from '../../utils/cn';

function InlineEditable({ value, onSave, className, multiline = false, placeholder }) {
  const Component = multiline ? 'textarea' : 'input';

  return (
    <Component
      value={value}
      placeholder={placeholder}
      onChange={(event) => onSave(event.target.value)}
      className={cn(
        'w-full bg-transparent outline-none placeholder:text-inherit/50',
        multiline ? 'min-h-[90px] resize-none' : '',
        className,
      )}
    />
  );
}

function SectionShell({ eyebrow, title, hint, children, cardMode }) {
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={cn(
        'rounded-[28px] border p-6 sm:p-8',
        cardMode
          ? 'border-white/15 bg-white/10 shadow-glow backdrop-blur-xl'
          : 'border-current/10 bg-black/[0.02] dark:bg-white/[0.03]',
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] opacity-65">{eyebrow}</p>
          <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-current/10 px-3 py-2 text-xs opacity-65">
          <PenLine size={14} />
          {hint}
        </div>
      </div>
      {children}
    </motion.section>
  );
}

export function PreviewPanel({ portfolio, onInlineUpdate }) {
  const { profile, skills, projects, socials, sectionOrder, visibleSections, theme, device } = portfolio;
  const palette = themeClasses[theme];
  const cardMode = theme === 'card';
  const contentWidth = device === 'mobile' ? 'max-w-[390px]' : 'max-w-[1100px]';

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Live Preview
          </p>
          <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">Edit directly on canvas</h2>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {device} mode
        </div>
      </div>

      <motion.div
        layout
        className={cn(
          'mx-auto overflow-hidden rounded-[36px] border border-white/20 shadow-panel transition-all duration-300',
          contentWidth,
          palette.shell,
        )}
      >
        <div className={cn('relative overflow-hidden p-6 sm:p-8', palette.hero)}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.24),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.18),_transparent_25%)]" />
          <div className="relative flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-current/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
                Interactive Portfolio
              </span>
              <span className="rounded-full border border-current/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] opacity-75">
                {sectionLabels.hero}
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
              <div className="space-y-5">
                <InlineEditable
                  value={profile.name}
                  placeholder="Your name"
                  onSave={(value) => onInlineUpdate('profile', 'name', value)}
                  className="font-display text-4xl font-semibold tracking-tight sm:text-6xl"
                />
                <InlineEditable
                  value={profile.title}
                  placeholder="Your title"
                  onSave={(value) => onInlineUpdate('profile', 'title', value)}
                  className="text-lg opacity-80 sm:text-2xl"
                />
                <InlineEditable
                  value={profile.bio}
                  placeholder="Your short bio"
                  multiline
                  onSave={(value) => onInlineUpdate('profile', 'bio', value)}
                  className="max-w-2xl text-base leading-7 opacity-80 sm:text-lg"
                />
              </div>

              <div className="rounded-[28px] border border-white/20 bg-white/10 p-5 backdrop-blur-md">
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] opacity-65">Quick facts</div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm opacity-85">
                    <MapPin size={16} />
                    <InlineEditable
                      value={profile.location}
                      placeholder="Location"
                      onSave={(value) => onInlineUpdate('profile', 'location', value)}
                      className="text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {socials.filter((social) => social.label || social.url).map((social, index) => (
                      <a
                        key={`${social.label}-${index}`}
                        href={social.url || '#'}
                        className="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-white/10"
                      >
                        {social.label || 'Link'}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={cn('space-y-6 p-4 sm:p-6', palette.body)}>
          <AnimatePresence>
            {sectionOrder.map((sectionId) => {
              if (!visibleSections[sectionId] || sectionId === 'hero') {
                return null;
              }

              if (sectionId === 'skills') {
                return (
                  <SectionShell key={sectionId} eyebrow="Capabilities" title="Skills & tools" hint="Inline editable" cardMode={cardMode}>
                    <div className="flex flex-wrap gap-3">
                      {skills.filter(Boolean).map((skill, index) => (
                        <InlineEditable
                          key={`${skill}-${index}`}
                          value={skill}
                          placeholder="Skill"
                          onSave={(value) => onInlineUpdate('skills', index, value)}
                          className="w-auto min-w-[120px] rounded-full border border-current/10 px-4 py-3 text-sm font-medium"
                        />
                      ))}
                    </div>
                  </SectionShell>
                );
              }

              if (sectionId === 'projects') {
                return (
                  <SectionShell key={sectionId} eyebrow="Selected work" title="Projects" hint="Edit cards directly" cardMode={cardMode}>
                    <div className="grid gap-4">
                      {projects.map((project, index) => (
                        <motion.div
                          layout
                          key={`${project.name}-${index}`}
                          className="rounded-[24px] border border-current/10 bg-white/5 p-5"
                        >
                          <InlineEditable
                            value={project.name}
                            placeholder="Project title"
                            onSave={(value) => onInlineUpdate('projects', index, value, 'name')}
                            className="mb-3 font-display text-2xl font-semibold"
                          />
                          <InlineEditable
                            value={project.summary}
                            multiline
                            placeholder="Project summary"
                            onSave={(value) => onInlineUpdate('projects', index, value, 'summary')}
                            className="mb-4 text-sm leading-7 opacity-80"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <InlineEditable
                              value={project.stack}
                              placeholder="Tech stack"
                              onSave={(value) => onInlineUpdate('projects', index, value, 'stack')}
                              className="rounded-full border border-current/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
                            />
                            <InlineEditable
                              value={project.link}
                              placeholder="https://project-link.com"
                              onSave={(value) => onInlineUpdate('projects', index, value, 'link')}
                              className="text-sm underline decoration-current/30 underline-offset-4"
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </SectionShell>
                );
              }

              if (sectionId === 'socials') {
                return (
                  <SectionShell key={sectionId} eyebrow="Find me" title="Social links" hint="Update labels and URLs" cardMode={cardMode}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {socials.map((social, index) => (
                        <div key={`${social.label}-${index}`} className="rounded-[24px] border border-current/10 p-4">
                          <InlineEditable
                            value={social.label}
                            placeholder="Platform"
                            onSave={(value) => onInlineUpdate('socials', index, value, 'label')}
                            className="mb-3 font-semibold"
                          />
                          <InlineEditable
                            value={social.url}
                            placeholder="https://..."
                            onSave={(value) => onInlineUpdate('socials', index, value, 'url')}
                            className="text-sm opacity-75"
                          />
                        </div>
                      ))}
                    </div>
                  </SectionShell>
                );
              }

              return null;
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
