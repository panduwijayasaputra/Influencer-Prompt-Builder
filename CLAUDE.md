# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build to ./dist
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## Architecture

Single-page React + Vite app. All logic lives in **`src/App.jsx`** — no routing, no external state libraries, no complex module structure.

The app generates AI image prompts for the **Lunadira LoRA model** on OpenArt. Users pick from 5 dropdowns; the app assembles a main prompt and auto-generates a negative prompt.

### Prompt Assembly

**Main prompt structure:**
```
lunadira, Indonesian woman, light warm olive tan skin, [OUTFIT], [MAKEUP], [SCENE], [POSE], [CAMERA], photorealistic, visible skin pores, no AI artifacts
```

**Negative prompt** = outfit negatives + makeup negatives + base negatives (always: `deformed hands, extra fingers, plastic skin, AI smooth, blurry face, double face, bad anatomy`)

The full data tables (15 outfits, 4 makeup options, 10 scenes, 8 poses, 6 camera/lens options) with their prompt values and negative contributions are in [docs/lunadira-prompt-builder.md](docs/lunadira-prompt-builder.md).

### Key Rules (from spec)
- Fixed prefix is always first and never changes
- Negative prompt is always auto-generated — user never writes it
- Scene has its own negative contributions too (e.g., `outdoor` blocked for indoor scenes)
- Pose and Camera have no negative contributions
- Styling uses inline styles — no Tailwind, no CSS frameworks
