import input from "./input/day7.txt";

const MANIFOLD = "S";
const SPLITTER = "^";

const rows: string[] = input.trim().split("\n");

const WIDTH = rows[0]?.length || 0;

const map: string[][] = rows.map((r) => r.split(""));

const beamsX: number[] = [];

let totalSplits = 0;

for (let y = 0; y < rows.length; y++) {
  if (beamsX.length === 0) {
    for (let x = 0; x < WIDTH; x++) {
      if (map[y][x] === MANIFOLD) {
        beamsX.push(x);
        break;
      }
    }
    continue;
  }
  for (let x = 0; x < WIDTH; x++) {
    // check if any beam hits a SPLITTER
    if (map[y][x] === SPLITTER && beamsX.includes(x)) {
      totalSplits++;
      // remove beam
      const index = beamsX.indexOf(x);
      if (index > -1) {
        beamsX.splice(index, 1);
      }

      // add beams to left and right
      if (!beamsX.includes(x - 1) && x - 1 >= 0) {
        beamsX.push(x - 1);
      }
      if (!beamsX.includes(x + 1) && x + 1 < WIDTH) {
        beamsX.push(x + 1);
      }
    }
  }
}

console.log(`amount split: ${totalSplits}`);
console.log(`final beams: ${beamsX.length}`);
