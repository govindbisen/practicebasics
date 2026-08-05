const cart = [
  { name: "Book", price: 12.99 },
  { name: "Headphones", price: 29.99 },
];

const total = cart.reduce((acc, val) => acc + val.price, 0);

console.log(total);
