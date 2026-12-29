"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathFinder = void 0;
class PathFinder {
    constructor(unit, start, end) {
        this._end = end;
        this._start = start;
        this._unit = unit;
    }
    end() {
        return this._end;
    }
    /**
     * After a `generate` that found no route: every tile the unit could pass through from the start, the start included.
     *  There's no route to anywhere that is neither one of these nor beside one, so whoever is choosing between
     *  destinations needn't search for each. `null` where that isn't known: before a search, after one that found a
     *  route or didn't look at all, or from a finder that doesn't say.
     */
    explored() {
        return null;
    }
    generate() {
        throw new Error(`PathFinder#generate: Must be overridden in '${this.constructor.name}'.`);
    }
    start() {
        return this._start;
    }
    unit() {
        return this._unit;
    }
}
exports.PathFinder = PathFinder;
exports.default = PathFinder;
//# sourceMappingURL=PathFinder.js.map