import {
  PathFinderRegistry,
  instance as pathFinderRegistryInstance,
} from './PathFinderRegistry';
import PathFinder from './PathFinder';
import Tile from '@civ-clone/core-world/Tile';
import { ITileset, Tileset } from '@civ-clone/core-world/Tileset';
import Unit from '@civ-clone/core-unit/Unit';

export interface IPath extends ITileset {
  end(): Tile;
  movementCost(): number;
  setMovementCost(movementCost: number): void;
  start(): Tile;
}

// Everywhere any of `pathFinders` could go: `null` with none, or when one doesn't say.
const exploredByAll = (pathFinders: PathFinder[]): ReadonlySet<Tile> | null => {
  const explored = pathFinders.map(
    // One that only implements `IPathFinder` may have been written before there was an `explored`.
    (pathFinder) => pathFinder.explored?.() ?? null
  );

  if (explored.length === 0 || explored.includes(null)) {
    return null;
  }

  return explored.length === 1
    ? explored[0]
    : new Set((explored as ReadonlySet<Tile>[]).flatMap((tiles) => [...tiles]));
};

export class Path extends Tileset implements IPath {
  private _movementCost: number = Infinity;

  end(): Tile {
    return this.entries()[this.length - 1];
  }

  static for(
    unit: Unit,
    start: Tile,
    end: Tile,
    pathFinderRegistry: PathFinderRegistry = pathFinderRegistryInstance
  ): Path {
    return Path.search(unit, start, end, pathFinderRegistry).path as Path;
  }

  /**
   * `Path.for`, and, when there's no route, what the search found the unit can pass through (`PathFinder.explored`):
   *  `null` when there is one, or when any of the finders doesn't say.
   */
  static search(
    unit: Unit,
    start: Tile,
    end: Tile,
    pathFinderRegistry: PathFinderRegistry = pathFinderRegistryInstance
  ): { path: Path | undefined; explored: ReadonlySet<Tile> | null } {
    // If there are lots of `PathFinder`s here, this could take aaages, so probably best to only have one registered at
    // a time, but this mechanism avoids and hard-coding
    const pathFinders = pathFinderRegistry
        .entries()
        .map(
          (PathFinderImplementation: typeof PathFinder): PathFinder =>
            new PathFinderImplementation(unit, start, end)
        ),
      [path]: Path[] = pathFinders
        .map((pathFinder: PathFinder): Path => pathFinder.generate())
        .sort(
          (a: Path, b: Path): number => a.movementCost() - b.movementCost()
        );

    if (!path) {
      return { path, explored: exploredByAll(pathFinders) };
    }

    // the first tile is the source tile, so we can remove it.
    path.shift();

    return { path, explored: null };
  }

  movementCost(): number {
    return this._movementCost;
  }

  setMovementCost(movementCost: number): void {
    this._movementCost = movementCost;
  }

  push(...tiles: Tile[]) {
    tiles.forEach((tile: Tile): void => {
      const top: Tile = this.end();

      if (this.length > 0 && !tile.isNeighbourOf(top)) {
        throw new TypeError(
          `Tile#push: Invalid element passed, ${tile.x()},${tile.y()} is not a neighbour of ${top.x()},${top.y()}.`
        );
      }

      super.push(tile);
    });
  }

  start(): Tile {
    return this.entries()[0];
  }
}

export default Path;
