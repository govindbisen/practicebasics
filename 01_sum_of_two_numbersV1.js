console.log(process.argv);

let val_1 = process.argv[2];
let val_2 = process.argv[3];

function getSumm(val_1, val_2) {
  val_1 = Number(val_1);
  val_2 = Number(val_2);
  let sum = val_1 + val_2;
  return val_1 + val_2;
}

console.log(getSumm()); // NaN why?

console.log(getSumm(val_1, val_2));
