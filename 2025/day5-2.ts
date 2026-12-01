import input from "./input/day5.txt";

const inputParts: string[] = input.trim().split("\n\n");

const rawRanges: string[] = inputParts[0]?.split("\n") || [];

console.log(rawRanges);

const ranges: number[][] = rawRanges
  .map((r) => r.split("-").map((n) => parseInt(n, 10)))
  .sort((a, b) => a[0] - b[0]);

const mergedRanges: number[][] = [];

if (ranges.length > 0) {
  let currentStart = ranges[0][0];
  let currentEnd = ranges[0][1];

  for (let i = 1; i < ranges.length; i++) {
    const nextStart = ranges[i][0];
    const nextEnd = ranges[i][1];

    // if ranges overlap, merge them
    if (nextStart <= currentEnd + 1) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // gap found, so store the current range and start a new one
      mergedRanges.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  mergedRanges.push([currentStart, currentEnd]);
}

let total = 0;
for (const range of mergedRanges) {
  total += range[1] - range[0] + 1;
}

console.log("merged ranges:", mergedRanges);
console.log(`fresh ids: ${total}`);
