# Agent Guidelines for Kroz Development

## Getting Started

### Running the Project

```bash
npm install
npm start     # Development server at http://localhost:5173
npm run build # Production build
```

### Key Files and Directories

- **`src/main.ts`** - Entry point
- **`src/modules/`** - Core game modules (engine, levels, world, screen, etc.)
- **`src/data/`** - Game data (levels, tilesets, colors)
- **`src/utils/`** - Utilities (procgen, kroz parsing, tiled)
- **`src/constants/`** - Game constants
- **`src/systems/`** - Game systems (player, mobs, effects)
- **`levels/`** - Level files (txt, json)

### Adding a New Level/Game

1. **Create level file** in `levels/<game>/level-name.txt`:

```text
[PF]
# Your ASCII map here (64x22)
# Characters: #=wall, space=floor, P=player, S=stairs, +=door, etc.

[ST]
##FlashEntity
Your intro message here!
```

2. **Create game module** in `src/data/<game>/index.ts`:

```typescript
export const title = 'Game Name';

export const LEVELS = [
  async () => (await import('./level-1.txt?raw')).default
];

export async function readLevel(i: number): Promise<Level> { ... }
export function findNextLevel(i: number) { return ++i; }
export function findPrevLevel(i: number) { return Math.max(--i, 0); }
export async function start() { ... }
```

3. **Register game** in `src/modules/games.ts`:

- Import your game module
- Add to `Games` enum
- Add to `games` object

4. **Set starting game** in `src/constants/constants.ts`:

```typescript
export const STARTING_GAME = Games.YOUR_GAME;
```

### ASCII Tile Reference

| Char | Tile       |
| ---- | ---------- |
| `#`  | Wall       |
| ` `  | Floor      |
| `P`  | Player     |
| `>`  | Stairs     |
| `+`  | Door       |
| `K`  | Key        |
| `*`  | Gem        |
| `$`  | Nugget     |
| `W`  | Whip       |
| `C`  | Chest      |
| `T`  | Teleport   |
| `S`  | Slow mob   |
| `M`  | Medium mob |
| `F`  | Fast mob   |

### Procedural Generation

The project uses BSP (Binary Space Partitioning) and Brogue algorithms in `src/utils/procgen.ts`. Levels are defined with layers:

- `LayerType.BSP` - Room generation
- `LayerType.Brogue` - Rogue-like room generation
- `LayerType.CA` - Cellular automata
- `LayerType.Generator` - Entity placement

### Common Tile Types (from `src/constants/types.ts`)

- `Type.Floor`, `Type.Wall`, `Type.Block`
- `Type.Player`, `Type.Stairs`, `Type.Door`, `Type.Key`
- `Type.Gem`, `Type.Nugget`, `Type.Whip`, `Type.Chest`
- `Type.Slow`, `Type.Medium`, `Type.Fast` (mobs)
- `Type.SlowTime`, `Type.SpeedTime`, `Type.Freeze` (spells)

### Testing

- Run `npm start` to test in browser
- Use debug mode (enabled in dev) to access debug controls
- Check console for errors

### Code Style

- ESLint + Prettier enforced on commit
- Use TypeScript types from `src/constants/types.ts`
- Follow existing patterns in similar modules

### Commit Process

```bash
git checkout -b feature-branch
# Make changes
git add .
git commit -m "Description"
git push -u origin feature-branch
gh pr create --title "..." --body "..."
```
