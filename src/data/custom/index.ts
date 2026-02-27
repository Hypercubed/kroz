// Custom Game - Intro level + Procedural levels

import * as tiles from '../../modules/tiles';
import * as display from '../../modules/display';
import * as controls from '../../modules/controls';
import * as screen from '../../modules/screen';

import type { Level } from '../../modules/levels';
import { Type } from '../../constants/types';
import {
  BrogueLayer,
  generateMap,
  GeneratorLayer,
  LayerType,
  LevelDefinition
} from '../../utils/procgen';
import { HEIGHT } from '../../constants/constants';
import { Color } from '../../modules/colors';
import dedent from 'ts-dedent';
import { delay } from '../../utils/utils';

export const title = 'Custom Adventure';

const LEVELS = [async () => (await import('./intro.txt?raw')).default];

export async function readLevel(i: number): Promise<Level> {
  if (i === 0) {
    const levelData = await LEVELS[0]();
    return parseKrozTxt(levelData);
  }
  const level = Levels[i - 1] as LevelDefinition;
  const { mapData } = await generateMap(level, i);

  return {
    id: '' + i,
    data: mapData.toArray(),
    startTrigger: '##FlashEntity\nPress any key to begin this level.',
    properties: {}
  };
}

export function findNextLevel(i: number) {
  if (i === 0) return 1;
  return ++i;
}

export function findPrevLevel(i: number) {
  return Math.max(i - 1, 0);
}

function parseKrozTxt(level: string): Level {
  let data: tiles.Entity[] = [];
  let startTrigger = '';
  let lineIndex = 0;

  const lines = level
    .split(/\r?\n/)
    .filter((line) => line.length > 0)
    .map((line) => line.trimEnd());

  while (lineIndex < lines.length) {
    const line = lines[lineIndex++].trim();
    if (line === '[PF]') {
      data = readLevelMap();
    } else if (line === '[ST]') {
      startTrigger = readStartTrigger();
    }
  }

  const WIDTH = 64;
  const HEIGHT = 22;
  const SIZE = WIDTH * HEIGHT;

  for (let i = data.length; i < SIZE; i++) {
    if (!data[i]) {
      data[i] = tiles.createEntityOfType(Type.Floor);
    }
  }

  return {
    id: '0',
    data,
    startTrigger: startTrigger || undefined,
    properties: {}
  };

  function readLevelMap() {
    const result: tiles.Entity[] = [];
    for (let y = 0; y < HEIGHT; y++) {
      const line = (lines[lineIndex++] || '').trimEnd().padEnd(WIDTH, ' ');
      for (let x = 0; x < line.length; x++) {
        const char = line.charAt(x) || ' ';
        const tileId = char.charCodeAt(0);
        result.push(tiles.createEntityFromTileId(tileId, x, y));
      }
    }
    return result;
  }

  function readStartTrigger() {
    let trigger = '';
    while (lineIndex < lines.length) {
      const line = lines[lineIndex++];
      if (line.startsWith('[')) {
        lineIndex--;
        break;
      }
      trigger += line + '\n';
    }
    return trigger;
  }
}

const randomPlayer = {
  type: LayerType.Generator,
  count: 1,
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Player, x, y))
} satisfies GeneratorLayer;

const randomStairs = {
  type: LayerType.Generator,
  count: 1,
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Stairs, x, y))
} satisfies GeneratorLayer;

const gemGenerator = {
  type: LayerType.Generator,
  count: ({ depth }) => Math.max(3, 8 - depth),
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Gem, x, y))
} satisfies GeneratorLayer;

const slowMobGenerator = {
  type: LayerType.Generator,
  count: ({ depth }) => Math.max(1, 3 - Math.floor(depth / 5)),
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Slow, x, y))
} satisfies GeneratorLayer;

const Levels = [
  {
    layers: [
      {
        type: LayerType.BSP,
        min_width: 6,
        min_height: 4,
        max_width: 12,
        max_height: 8,
        keys: 0
      } as BrogueLayer,
      randomPlayer,
      randomStairs,
      gemGenerator,
      slowMobGenerator
    ]
  }
] satisfies LevelDefinition[];

export async function start() {
  await introScreen();
  await screen.renderTitle();
}

export async function introScreen() {
  display.clear(Color.Black);

  display.writeCenter(HEIGHT - 1, 'Custom Adventure', Color.HighIntensityWhite);

  display.writeCenter(HEIGHT - 1, 'Press any key to continue', Color.White);

  await controls.repeatUntilKeyPressed(async () => {
    display.drawText(
      8,
      6,
      dedent`
        ╔═══════════════════════════════════════════╗
        ║       THE CUSTOM ADVENTURE                 ║
        ║                                           ║
        ║   Level 1: The Entry Chamber              ║
        ║   - Find the key to unlock the door       ║
        ║   - Collect gems and nuggets              ║
        ║   - Reach the stairs to continue          ║
        ║                                           ║
        ║   Level 2+: Procedural Challenges         ║
        ║   - Randomly generated dungeons           ║
        ║   - Increasing difficulty                 ║
        ╚═══════════════════════════════════════════╝
      `,
      Color.Cyan
    );

    await delay(500);
  });
}
