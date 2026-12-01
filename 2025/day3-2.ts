const input = `987654321111111
811111111111119
234234234234278
818181911112111`;
const banks: string[] = input.trim().split("\n");
const BATTERIES_NEEDED = 12;
let total = 0;

for (const bank of banks) {
  let batteries: Array<{ value: string; index: number }> = [];

  total += parseInt(batteries.map((b) => b.value).join(""));
  console.log(`| -> [FULL BATTERY]: ${batteries.map((b) => b.value).join("")}`);
}
console.log(`> [TOTAL]: ${total}`);
