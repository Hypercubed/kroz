# AGENTS.md - Developer Guide for The Forgotten Adventures of Kroz

## Project Overview

This is a tribute/reimplementation of the classic Kroz text adventure games (originally by Scott Miller/Apogee Software) built with TypeScript, Vite, and ROT.js.

## Tech Stack

- **Language**: TypeScript
- **Build Tool**: Vite
- **Game Engine**: ROT.js (rogue-like library)
- **Level Editor**: Tiled (JSON map format)
- **Package Manager**: npm

## Available Scripts

```bash
npm start        # Start development server
npm run build   # Build for production
npm run preview # Preview production build
npm run check   # Run linting and prettier checks
npm run fix     # Fix linting and formatting issues
npm run docs    # Generate documentation from code
npm run publish # Build and deploy to gh-pages
```

## Project Structure

```
src/           # TypeScript source code
levels/        # Game level definitions (JSON from Tiled)
docs/          # Generated documentation
tiled/         # Tiled editor files (tilesets, maps)
expanso/       # Expanso configuration files
public/        # Static assets
screenshots/   # Game screenshots
```

## Key Source Files

- `src/main.ts` - Entry point
- `src/modules/effects.ts` - Game effects system
- `src/classes/components.ts` - UI components
- Levels are defined in Tiled JSON format using `kroz.tileset.json`

## Development Notes

- Run `npm run check` before committing to ensure code quality
- Use `npm run docs` to generate/update documentation
- Levels can be created/modified using Tiled editor
- The project uses husky for git hooks and lint-staged for pre-commit checks
