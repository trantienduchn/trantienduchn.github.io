# trantienduchn.github.io

Personal engineering blog built with Astro, deployed automatically to GitHub Pages.

## Writing a New Post

Create a `.md` file inside `src/content/posts/`:

```markdown
---
title: "Your Post Title"
description: "One-sentence summary shown on the home page and social previews."
pubDate: 2026-12-23
tags: ["distributed-systems", "databases"]
---

Your Markdown content here. Supports Mermaid diagrams (` ```mermaid `), LaTeX math (`$O(1)$`), tables, and code blocks.
```

Push to `main` and GitHub Actions builds and deploys automatically.

## Local Development

```bash
npm install
npm run dev      # Preview at http://localhost:4321
npm run build    # Production build to dist/
npm run preview  # Serve built dist/ locally
```
