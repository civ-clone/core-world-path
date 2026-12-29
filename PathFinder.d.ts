import Path from './Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export interface IPathFinder {
  end(): Tile;
  explored(): ReadonlySet<Tile> | null;
  generate(): Path;
  start(): Tile;
  unit(): Unit;
}
export declare class PathFinder implements IPathFinder {
  private _end;
  private _start;
  private _unit;
  constructor(unit: Unit, start: Tile, end: Tile);
  end(): Tile;
  /**
   * After a `generate` that found no route: every tile the unit could pass through from the start, the start included.
   *  There's no route to anywhere that is neither one of these nor beside one, so whoever is choosing between
   *  destinations needn't search for each. `null` where that isn't known: before a search, after one that found a
   *  route or didn't look at all, or from a finder that doesn't say.
   */
  explored(): ReadonlySet<Tile> | null;
  generate(): Path;
  start(): Tile;
  unit(): Unit;
}
export default PathFinder;
