import { PathFinderRegistry } from './PathFinderRegistry';
import Tile from '@civ-clone/core-world/Tile';
import { ITileset, Tileset } from '@civ-clone/core-world/Tileset';
import Unit from '@civ-clone/core-unit/Unit';
export interface IPath extends ITileset {
  end(): Tile;
  movementCost(): number;
  setMovementCost(movementCost: number): void;
  start(): Tile;
}
export declare class Path extends Tileset implements IPath {
  private _movementCost;
  end(): Tile;
  static for(
    unit: Unit,
    start: Tile,
    end: Tile,
    pathFinderRegistry?: PathFinderRegistry
  ): Path;
  /**
   * `Path.for`, and, when there's no route, what the search found the unit can pass through (`PathFinder.explored`):
   *  `null` when there is one, or when any of the finders doesn't say.
   */
  static search(
    unit: Unit,
    start: Tile,
    end: Tile,
    pathFinderRegistry?: PathFinderRegistry
  ): {
    path: Path | undefined;
    explored: ReadonlySet<Tile> | null;
  };
  movementCost(): number;
  setMovementCost(movementCost: number): void;
  push(...tiles: Tile[]): void;
  start(): Tile;
}
export default Path;
