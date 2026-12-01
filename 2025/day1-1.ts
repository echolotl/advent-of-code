import instructions from "./input/day1.txt";
const steps = instructions
  .trim()
  .split("\n")
  .map((line) => {
    const direction: "L" | "R" = line.charAt(0) as "L" | "R";
    const degrees = parseInt(line.slice(1), 10);
    return { direction, degrees };
  });

const [MIN, MAX] = [0, 99];
var dial = 50;
var zeros = 0;

function rotate(deg: number): void {
  var newDial = dial + deg;
  while (newDial < MIN) {
    newDial += 100;
    zeros += 1;
    console.log("too low");
  }
  while (newDial > MAX) {
    newDial -= 100;
    zeros += 1;
    console.log("too high");
  }
  dial = newDial;
}

for (const step of steps) {
  if (step.direction === "L") {
    rotate(-step.degrees);
  } else {
    rotate(step.degrees);
  }
  if (dial === 0) {
    zeros += 1;
  }
}

console.log(`DIAL: ${dial}`);
console.log(`ZEROS: ${zeros}`);
