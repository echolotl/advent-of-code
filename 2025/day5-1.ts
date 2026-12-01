import input from "./input/day5.txt";

const inputParts: string[] = input.trim().split("\n\n");

const rawRanges: string[] = inputParts[0]?.split("\n") || [];

console.log(rawRanges);

const ids: number[] = inputParts[1]?.split("\n").map((i) => parseInt(i)) || [];
const ranges: number[][] = rawRanges.map((r) =>
  r.split("-").map((n) => parseInt(n, 10)),
);

const freshIds = [];

for (var i = 0; i < ids.length; i++) {
  for (const range of ranges) {
    if (ids[i] >= range[0] && ids[i] <= range[1]) {
      freshIds.push(ids.splice(i, 1));
      i--;
      break;
    }
  }
}
console.log(`fresh ids: ${freshIds.length}`);
