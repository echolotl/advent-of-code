import input from "./input/day2.txt";
var allIDs: Array<Array<string>> = [];
var incorrectIDtotal: number = 0;
for (const item of input.split(",")) {
  const seperatedItem = item.split("-");
  allIDs.push(seperatedItem);
}
console.log(allIDs);

for (const id of allIDs) {
  const firstID = id[0] || "";
  const lastID = id[1] || "";

  if (firstID.startsWith("0")) {
    incorrectIDtotal += parseInt(firstID, 10);
    break;
  }

  if (lastID.startsWith("0")) {
    incorrectIDtotal += parseInt(lastID, 10);
    break;
  }

  for (let i = parseInt(firstID); i <= parseInt(lastID); i++) {
    const stringI = i.toString();

    for (let c = 0; c <= stringI.length; c++) {
      const a = stringI.slice(0, c);
      const b = stringI.slice(c);
      if (a === b) {
        console.log(`found one! ${a} = ${b}`);
        incorrectIDtotal += i;
      }
    }
  }
}

console.log(incorrectIDtotal);
