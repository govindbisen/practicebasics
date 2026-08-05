const cart = [
  { name: "Book", price: 12.99 },
  { name: "Headphones", price: 29.99 },
];

let total = 0;
for (val of cart) {
  console.table(val);
  total = total + val.price;
}
console.log(total);
