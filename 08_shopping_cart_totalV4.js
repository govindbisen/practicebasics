const cart = [
  { name: "Book", price: 12.99 },
  { name: "Headphones", price: 29.99 },
];

let total = 0;
cart.forEach((element) => {
  total = total + element.price;
});
console.log(total);
