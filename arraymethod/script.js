const products = [
  { id: 1, name: "Laptop", price: 500000, inStock: true },
  { id: 2, name: "Phone", price: 300000, inStock: false },
  { id: 3, name: "Headphones", price: 50000, inStock: true },
];

console.log(products);

products.push({ id: 4, name: "Router", price: 20000, inStock: false });
console.log(products);

products.unshift({ id: 5, name: "Keyboard", price: 30000, inStock: true });
console.log(products);

products.pop();
console.log(products);

products.shift();
console.log(products);

for (let i = 0; i < products.length; i++) {
  console.log(`${products[i]}.${name}`);
  console.log(`${products[i]}.${price}`);
}

const productNames = products.map((product) => product.name);
console.log(productNames);

const inStockProducts = products.filter((product) => product.inStock === true);
console.log(inStockProducts)