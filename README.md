# MD Resume

A browser-based resume editor that lets you write your resume in Markdown and preview it in real time. Export to PDF or download as a `.md` file.

## Features

- **Markdown editor** — powered by CodeMirror with syntax highlighting and autocomplete
- **Live preview** — rendered HTML preview side-by-side with the editor
- **PDF export** — print-optimized layout via `Ctrl+P` / `Cmd+P` or the toolbar button
- **Download as Markdown** — save your resume as a `.md` file
- **Auto-save** — content is persisted to localStorage automatically
- **Sample resume** — start with a pre-built template, reset anytime

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (v1.3.9 or later)

### Install dependencies

```bash
bun install
```

### Run the dev server

```bash
bun run dev
```

### Build for production

```bash
bun run build
```

### Preview the production build

```bash
bun run preview
```

## Tech Stack

- **React 19** — UI framework
- **Vite** — build tool and dev server
- **CodeMirror 6** — Markdown editor
- **Marked** — Markdown-to-HTML parser
- **DOMPurify** — HTML sanitization
- **TypeScript** — type safety
