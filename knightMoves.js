
const knightOffsets = [
  [2, 1],
  [2, -1],
  [-2, 1],
  [-2, -1],
  [1, 2],
  [1, -2],
  [-1, 2],
  [-1, -2]
];

function getValidMoves([x, y]) {
    return knightOffsets
        .map(([dx, dy]) => [x + dx, y + dy])
        .filter(([newX, newY]) => newX >= 0 && newX <= 7 && newY >= 0 && newY <= 7);
}


function knightMoves(start, end) {
    const queue = [[start]];
    const visited = new Set([start.toString()]);

    while (queue.length > 0) {
        const path = queue.shift();
        const current = path[path.length - 1];

        if (current[0] === end[0] && current[1] === end[1]) {
            return path;
        } 

        const moves = getValidMoves(current);

        for (const move of moves) {
            if (!visited.has(move.toString())) {
                visited.add(move.toString());
                queue.push([...path, move]);
            }
        }
    }
}

function printKnightMoves(start, end) {
    const path = knightMoves(start, end);
    console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
    path.forEach((square) => console.log(square));
}

export { getValidMoves, knightMoves, printKnightMoves };