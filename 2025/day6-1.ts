import input from "./input/day6.txt";
const rows: string[] = input.trim().split("\n");

const OPERATIONS = rows.pop()?.match(/[+\-*/]/g);
const WIDTH = rows[0]?.match(/\d+/g)?.length || 0;
const HEIGHT = rows.length;
const ROWS_SPLIT: string[][] = rows.map((r) => r.match(/\d+/g) || []);

console.log(ROWS_SPLIT);

console.log(`operations: ${OPERATIONS?.length}`);

var verticalRows: string[][] = [];
var total = 0;

for (let x = 0; x < WIDTH; x++) {
  for (let y = 0; y < HEIGHT; y++) {
    if (!verticalRows[x]) verticalRows[x] = [];
    verticalRows[x][y] = ROWS_SPLIT[y][x];
  }
}
console.log(verticalRows);

for (var r = 0; r < verticalRows.length; r++) {
  var evalString = "";
  for (let i = 0; i < verticalRows[r].length; i++) {
    if (i === verticalRows[r].length - 1) {
      evalString += verticalRows[r][i];
    } else {
      evalString += verticalRows[r][i] + (OPERATIONS[r] || "");
    }
  }
  // Evaluate once after the string is complete
  total += eval(evalString);
}

console.log(`total: ${total}`);
