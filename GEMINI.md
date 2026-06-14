# NexusKit - Project Instructions

NexusKit is a minimalist, high-performance link directory for developers, designers, and creatives. Built with Astro and Tailwind CSS, it serves as a curated workspace toolkit.

## Project Overview

- **Goal:** Provide a lightning-fast, single-page landing page for discovering curated resources (images, icons, tools, etc.).
- **Tech Stack:**
  - **Framework:** [Astro](https://astro.build/) (v6+)
  - **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v4.0 with `@tailwindcss/vite`)
  - **UI Library:** [React](https://react.dev/) (v19+)
  - **Icons:** [Lucide React](https://lucide.dev/)
  - **Components:** [Shadcn UI](https://ui.shadcn.com/) (adapted for Tailwind v4)
  - **Data:** Local JSON (`src/data/links.json`)

## Architecture

- **`src/pages/index.astro`**: The main entry point and single-page layout.
- **`src/layouts/Layout.astro`**: Global layout component managing metadata and base styles.
- **`src/components/ui/`**: Reusable UI components (Shadcn/ui).
- **`src/data/links.json`**: Source of truth for all resource links.
- **`src/styles/global.css`**: Global CSS and Tailwind v4 configuration.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Installs project dependencies. |
| `npm run dev` | Starts the local development server at `localhost:4321`. |
| `npm run build` | Builds the production-ready static site to `./dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run astro ...` | Runs Astro CLI commands. |

## Development Conventions

### Styling (Tailwind CSS v4)
- This project uses **Tailwind CSS v4**. Configuration is primarily done in `src/styles/global.css` using CSS variables and `@theme` blocks.
- Avoid using legacy `tailwind.config.js` unless necessary for specific plugins not yet compatible with v4.
- Use utility classes directly in `.astro` and `.tsx` files.

### Components
- **Astro Components**: Use for static parts of the page and layouts.
- **React Components**: Use for interactive elements (search, filters, etc.). Note: Integration is via `@astrojs/react`.
- **Shadcn UI**: Follow the existing pattern in `src/components/ui/`. Components use `data-slot` attributes for styling.

### Data Management
- All links are managed in `src/data/links.json`.
- When adding new resources, ensure they fit the existing schema:
  ```json
  {
    "category": "Category Name",
    "links": [
      { "name": "Resource Name", "url": "https://example.com" }
    ]
  }
  ```

### Performance & Accessibility
- Maintain high Lighthouse scores.
- Ensure all external links use `target="_blank" rel="noopener noreferrer"`.
- Use descriptive `alt` tags and ARIA labels where appropriate.
