import input from "./input/day3.txt";
const banks: string[] = input.trim().split("\n");
let total = 0;

for (const bank of banks) {
  let firstBattery: string = "";
  let firstBatteryIndex: number = 0;
  let secondBattery: string = "";

  for (let i = 0; i < bank.length; i++) {
    const battery = bank.substring(i, i + 1);
    if (
      firstBattery === "" ||
      (parseInt(battery) > parseInt(firstBattery) && i != bank.length - 1)
    ) {
      firstBattery = battery;
      firstBatteryIndex = i;
      console.log(`| [1]@${i}: ${battery}`);
    }
  }
  for (let i = 0; i < bank.length; i++) {
    const battery = bank.substring(i, i + 1);
    if (
      (secondBattery === "" && i > firstBatteryIndex) ||
      (parseInt(battery) > parseInt(secondBattery) && i > firstBatteryIndex)
    ) {
      secondBattery = battery;
      console.log(`| [2]@${i}: ${battery}`);
    }
  }
  console.log(`| -> [FULL BATTERY]: ${firstBattery + secondBattery}`);
  total += parseInt(firstBattery + secondBattery);
}
console.log(`> [TOTAL]: ${total}`);
