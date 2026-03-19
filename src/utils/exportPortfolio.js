function escapeHtml(value = '') {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function exportPortfolioHtml(portfolio) {
  const skills = portfolio.skills.filter(Boolean).map((skill) => `<span class="pill">${escapeHtml(skill)}</span>`).join('');
  const projects = portfolio.projects
    .map(
      (project) => `
        <article class="card">
          <h3>${escapeHtml(project.name)}</h3>
          <p>${escapeHtml(project.summary)}</p>
          <div class="meta">
            <span class="pill">${escapeHtml(project.stack)}</span>
            <a href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">${escapeHtml(project.link)}</a>
          </div>
        </article>`,
    )
    .join('');
  const socials = portfolio.socials
    .map((social) => `<a class="pill" href="${escapeHtml(social.url)}" target="_blank" rel="noreferrer">${escapeHtml(social.label)}</a>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(portfolio.profile.name)} | Portfolio</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; background: linear-gradient(180deg, #020617 0%, #0f172a 100%); color: white; }
    .container { max-width: 1100px; margin: 0 auto; padding: 40px 20px 80px; }
    .hero, .section, .card { border: 1px solid rgba(255,255,255,0.1); border-radius: 28px; background: rgba(255,255,255,0.04); backdrop-filter: blur(12px); }
    .hero { padding: 36px; margin-bottom: 24px; }
    .section { padding: 28px; margin-bottom: 20px; }
    h1, h2, h3 { margin: 0 0 12px; }
    h1 { font-size: 56px; line-height: 1; }
    h2 { font-size: 26px; }
    p { margin: 0; color: rgba(255,255,255,0.8); line-height: 1.7; }
    .eyebrow { text-transform: uppercase; letter-spacing: 0.24em; font-size: 12px; color: rgba(255,255,255,0.6); margin-bottom: 12px; }
    .projects { display: grid; gap: 16px; }
    .card { padding: 20px; }
    .pill { display: inline-block; margin: 6px 8px 0 0; border: 1px solid rgba(255,255,255,0.12); border-radius: 999px; padding: 10px 14px; color: white; text-decoration: none; font-size: 13px; font-weight: 600; }
    .meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; }
    .meta a { color: #7dd3fc; text-decoration: none; }
    @media (max-width: 640px) { h1 { font-size: 40px; } .hero, .section { padding: 24px; } }
  </style>
</head>
<body>
  <div class="container">
    <section class="hero">
      <div class="eyebrow">Developer portfolio</div>
      <h1>${escapeHtml(portfolio.profile.name)}</h1>
      <h2>${escapeHtml(portfolio.profile.title)}</h2>
      <p>${escapeHtml(portfolio.profile.bio)}</p>
      <div style="margin-top: 18px">${socials}</div>
    </section>
    ${portfolio.visibleSections.skills ? `<section class="section"><div class="eyebrow">Capabilities</div><h2>Skills & tools</h2><div>${skills}</div></section>` : ''}
    ${portfolio.visibleSections.projects ? `<section class="section"><div class="eyebrow">Selected work</div><h2>Projects</h2><div class="projects">${projects}</div></section>` : ''}
  </div>
</body>
</html>`;
}
