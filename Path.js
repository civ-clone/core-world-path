"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Path = void 0;
const PathFinderRegistry_1 = require("./PathFinderRegistry");
const Tileset_1 = require("@civ-clone/core-world/Tileset");
// Everywhere any of `pathFinders` could go: `null` with none, or when one doesn't say.
const exploredByAll = (pathFinders) => {
    const explored = pathFinders.map(
    // One that only implements `IPathFinder` may have been written before there was an `explored`.
    (pathFinder) => { var _a, _b; return (_b = (_a = pathFinder.explored) === null || _a === void 0 ? void 0 : _a.call(pathFinder)) !== null && _b !== void 0 ? _b : null; });
    if (explored.length === 0 || explored.includes(null)) {
        return null;
    }
    return explored.length === 1
        ? explored[0]
        : new Set(explored.flatMap((tiles) => [...tiles]));
};
class Path extends Tileset_1.Tileset {
    constructor() {
        super(...arguments);
        this._movementCost = Infinity;
    }
    end() {
        return this.entries()[this.length - 1];
    }
    static for(unit, start, end, pathFinderRegistry = PathFinderRegistry_1.instance) {
        return Path.search(unit, start, end, pathFinderRegistry).path;
    }
    /**
     * `Path.for`, and, when there's no route, what the search found the unit can pass through (`PathFinder.explored`):
     *  `null` when there is one, or when any of the finders doesn't say.
     */
    static search(unit, start, end, pathFinderRegistry = PathFinderRegistry_1.instance) {
        // If there are lots of `PathFinder`s here, this could take aaages, so probably best to only have one registered at
        // a time, but this mechanism avoids and hard-coding
        const pathFinders = pathFinderRegistry
            .entries()
            .map((PathFinderImplementation) => new PathFinderImplementation(unit, start, end)), [path] = pathFinders
            .map((pathFinder) => pathFinder.generate())
            .sort((a, b) => a.movementCost() - b.movementCost());
        if (!path) {
            return { path, explored: exploredByAll(pathFinders) };
        }
        // the first tile is the source tile, so we can remove it.
        path.shift();
        return { path, explored: null };
    }
    movementCost() {
        return this._movementCost;
    }
    setMovementCost(movementCost) {
        this._movementCost = movementCost;
    }
    push(...tiles) {
        tiles.forEach((tile) => {
            const top = this.end();
            if (this.length > 0 && !tile.isNeighbourOf(top)) {
                throw new TypeError(`Tile#push: Invalid element passed, ${tile.x()},${tile.y()} is not a neighbour of ${top.x()},${top.y()}.`);
            }
            super.push(tile);
        });
    }
    start() {
        return this.entries()[0];
    }
}
exports.Path = Path;
exports.default = Path;
//# sourceMappingURL=Path.js.map