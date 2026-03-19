# DevPortfolio Builder

Production-style React portfolio builder with live preview, inline editing, theme switching, drag-and-drop section ordering, local persistence, AI-assisted draft generation, device preview mode, and static HTML export.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Folder structure

```text
.
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
`-- src
    |-- App.jsx
    |-- main.jsx
    |-- components
    |   |-- layout
    |   |   |-- BuilderLayout.jsx
    |   |   `-- Header.jsx
    |   `-- panels
    |       |-- BuilderForm.jsx
    |       `-- PreviewPanel.jsx
    |-- data
    |   |-- defaultPortfolio.js
    |   `-- themes.js
    |-- hooks
    |   `-- usePortfolioBuilder.js
    |-- styles
    |   `-- index.css
    `-- utils
        |-- cn.js
        `-- exportPortfolio.js
```

## Architecture

- `App.jsx` composes the shell, loading skeletons, top controls, form panel, and live preview.
- `usePortfolioBuilder.js` centralizes builder state, localStorage persistence, inline updates, list mutations, reorder logic, and AI draft generation.
- `components/panels` contains the editing surface and the live preview canvas.
- `data` keeps seed content and preview theme tokens separate from UI code.
- `utils/exportPortfolio.js` generates a downloadable static HTML portfolio from the current builder state.

## Notes

- Theme options: `minimal`, `dark`, `card`
- Preview modes: `desktop`, `mobile`
- Data persists automatically in `localStorage`
- Export creates a standalone `.html` file
