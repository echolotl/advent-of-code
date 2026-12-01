import input from "./input/day2.txt";
var allIDs: Array<Array<string>> = [];
var incorrectIDtotal: number = 0;
for (const item of input.split(",")) {
  const seperatedItem = item.split("-");
  allIDs.push(seperatedItem);
}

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

    const matches = stringI.match(/^(.+?)\1+$/);

    if (matches) {
      if (matches.length > 1) {
        console.log(
          `found one! ${matches[1]} is inside ${stringI} ${matches.length} times!`,
        );
        incorrectIDtotal += i;
      }
    } else {
    }
  }
}

console.log(incorrectIDtotal);
