"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShortStepChance = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
/**
 * The chance, from 0 to 1, that `unit` gets onto a tile when it has `remaining`
 * moves left, fewer than the `cost` of the step, and `movement` moves a turn.
 * Trying spends the rest of its turn either way. It doesn't move the unit or
 * draw a random number: it's for estimating a route's turns
 * (civ-clone/web-renderer#2290), as `ExpectedMovementCost` is for weighing it.
 */
class ShortStepChance extends Rule_1.default {
}
exports.ShortStepChance = ShortStepChance;
exports.default = ShortStepChance;
//# sourceMappingURL=ShortStepChance.js.map