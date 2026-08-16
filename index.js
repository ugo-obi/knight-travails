
import { getValidMoves, knightMoves, printKnightMoves } from './knightMoves.js';

console.log(getValidMoves([0, 0]));
console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([1, 2], [1, 2]));
printKnightMoves([0, 0], [3, 3]);