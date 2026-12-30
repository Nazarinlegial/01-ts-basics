const usernames: string[] = ["Alice", "Bob", "Charlie"];
const ratings: number[] = [4, 5, 3];

interface Product {
  id: number;
  title: string;
}

const products: Product[] = [
  { id: 1, title: "Laptop" },
  { id: 2, title: "Mouse" },
];

console.log(usernames, ratings, products);
