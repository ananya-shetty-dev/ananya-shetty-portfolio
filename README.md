# Ananya Shetty · Portfolio

React 19 + TypeScript + Vite. Requires Node 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript check only
npm run build      # typecheck, then build to ./dist
npm run preview    # serve the production build
```

## Structure
- `src/data/` your jobs, skills and demo tasks (edit content here)
- `src/components/` small components grouped by section: ui, layout, hero, stats, performance, tasks, experience, skills, contact
- `src/hooks/` useInView, useCountUp, useLoadRace, useTaskSelection
- `src/lib/` motion helper and task actions
- `src/index.css` colors and layout (light theme)

## Deploy
Netlify or Vercel: build command `npm run build`, output directory `dist`.
