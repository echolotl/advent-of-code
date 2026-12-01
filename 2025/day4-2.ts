import input from "./input/day4.txt";

var rows: string[] = input.trim().split("\n");

const HEIGHT = rows.length;
const WIDTH = rows[0]?.length || 0;
const ROLL = "@";

var removedRolls: Array<{ x: number; y: number }> = [];

console.log(`width: ${WIDTH}, height: ${HEIGHT}`);

function isRemoved(x: number, y: number): boolean {
  return removedRolls.some((r) => r.x === x && r.y === y);
}

var iterationCount = 0;
while (true) {
  iterationCount++;
  console.log(`\nLoop #${iterationCount}:`);

  var rollsToRemove: Array<{ x: number; y: number }> = [];

  for (let y = 0; y < HEIGHT; y++) {
    const rollsCurrent = rows[y]?.split("") || [];
    var rollsAbove: string[] = [];
    var rollsBelow: string[] = [];

    // setup adjacent rows
    if (y > 0) {
      rollsAbove = rows[y - 1]?.split("") || [];
    } else {
      rollsAbove = [];
    }
    if (y < HEIGHT - 1) {
      rollsBelow = rows[y + 1]?.split("") || [];
    } else {
      rollsBelow = [];
    }

    for (let x = 0; x < WIDTH; x++) {
      var rollsFound: Array<{ x: number; y: number }> = [];
      if (rollsCurrent[x] === ROLL && !isRemoved(x, y)) {
        // left
        if (rollsCurrent[x - 1] === ROLL && !isRemoved(x - 1, y))
          rollsFound.push({ x: x - 1, y });
        // right
        if (rollsCurrent[x + 1] === ROLL && !isRemoved(x + 1, y))
          rollsFound.push({ x: x + 1, y });
        // above
        if (rollsAbove[x] === ROLL && !isRemoved(x, y - 1))
          rollsFound.push({ x, y: y - 1 });
        // below
        if (rollsBelow[x] === ROLL && !isRemoved(x, y + 1))
          rollsFound.push({ x, y: y + 1 });
        // top left
        if (rollsAbove[x - 1] === ROLL && !isRemoved(x - 1, y - 1))
          rollsFound.push({ x: x - 1, y: y - 1 });
        // bottom left
        if (rollsBelow[x - 1] === ROLL && !isRemoved(x - 1, y + 1))
          rollsFound.push({ x: x - 1, y: y + 1 });
        // top right
        if (rollsAbove[x + 1] === ROLL && !isRemoved(x + 1, y - 1))
          rollsFound.push({ x: x + 1, y: y - 1 });
        // bottom right
        if (rollsBelow[x + 1] === ROLL && !isRemoved(x + 1, y + 1))
          rollsFound.push({ x: x + 1, y: y + 1 });

        if (rollsFound.length < 4) {
          rollsToRemove.push({ x, y });
          process.stdout.write(`@`);
        }

        //console.log(`(${x}, ${y}) has ${rollsFound.length} rolls!`);
      }
    }
  }

  if (rollsToRemove.length === 0) {
    console.log(`No more rolls can be removed!`);
    break;
  }

  console.log(`\nRemoving ${rollsToRemove.length} rolls...`);
  removedRolls.push(...rollsToRemove);
}

console.log(`\nTotal rolls removed: ${removedRolls.length}`);
