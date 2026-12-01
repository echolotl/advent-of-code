import input from "./input/day4.txt";

var rows: string[] = input.trim().split("\n");

const HEIGHT = rows.length;
const WIDTH = rows[0]?.length || 0;
const ROLL = "@";

var rolls = 0;

console.log(`width: ${WIDTH}, height: ${HEIGHT}`);

for (var y = 0; y < HEIGHT; y++) {
  const rollsCurrent = rows[y]?.split("") || [];
  var rollsAbove: string[] = [];
  var rollsBelow: string[] = [];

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

  for (var x = 0; x < WIDTH; x++) {
    var rollsFound = 0;
    if (rollsCurrent[x] === ROLL) {
      // left
      if (rollsCurrent[x - 1] === ROLL) rollsFound++;
      // right
      if (rollsCurrent[x + 1] === ROLL) rollsFound++;
      // above
      if (rollsAbove[x] === ROLL) rollsFound++;
      // below
      if (rollsBelow[x] === ROLL) rollsFound++;
      // top left
      if (rollsAbove[x - 1] === ROLL) rollsFound++;
      // bottom left
      if (rollsBelow[x - 1] === ROLL) rollsFound++;
      // top right
      if (rollsAbove[x + 1] === ROLL) rollsFound++;
      // bottom right
      if (rollsBelow[x + 1] === ROLL) rollsFound++;

      if (rollsFound >= 4) {
        console.log("this guy has many rolls");
        continue;
      }
      rolls++;
    }
  }
  console.log(rolls);
}
