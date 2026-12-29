const usernames: string[] = ["Alice", "Bob", "Charlie"];
const ratings: number[] = [4, 5, 3];

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
];

console.log(usernames, ratings, products);
