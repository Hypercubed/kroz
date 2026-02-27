// Proof of Concept Game - A simple, testable level
/* eslint-disable @typescript-eslint/no-unused-vars */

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

export const title = 'POC - Proof of Concept';

export async function readLevel(_i: number): Promise<Level> {
  const level = POCLevel as LevelDefinition;
  const { mapData } = await generateMap(level, 1);

  return {
    id: '0',
    data: mapData.toArray(),
    startTrigger:
      '##FlashEntity\nWelcome to the POC Level!\n\nObjective: Collect gems and find the stairs to win.\nUse arrow keys to move.\n\nPress any key to begin.',
    properties: {}
  };
}

export function findNextLevel(_i: number) {
  return 'END';
}

export function findPrevLevel(_i: number) {
  return 0;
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
  count: 5,
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Gem, x, y))
} satisfies GeneratorLayer;

const slowMobGenerator = {
  type: LayerType.Generator,
  count: 2,
  generator: (map, x, y) =>
    map.set(x, y, tiles.createEntityOfType(Type.Slow, x, y))
} satisfies GeneratorLayer;

const POCLevel = {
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
} satisfies LevelDefinition;

export async function start() {
  await introScreen();
  await screen.renderTitle();
}

export async function introScreen() {
  display.clear(Color.Black);

  display.writeCenter(
    HEIGHT - 1,
    'POC Level - Proof of Concept',
    Color.HighIntensityWhite
  );

  display.writeCenter(HEIGHT - 1, 'Press any key to continue', Color.White);

  await controls.repeatUntilKeyPressed(async () => {
    display.drawText(
      10,
      8,
      dedent`
        ╔═══════════════════════════════╗
        ║   Proof of Concept Level      ║
        ║                               ║
        ║   Objective:                  ║
        ║   - Collect gems              ║
        ║   - Find the stairs          ║
        ║   - Don't get caught!        ║
        ╚═══════════════════════════════╝
      `,
      Color.Green
    );

    await delay(500);
  });
}
