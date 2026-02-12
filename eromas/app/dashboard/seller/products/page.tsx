import React from "react";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 150 },
];

export default function SellerProducts() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Your Products</h1>
      <ul className="space-y-2">
        {products.map(p => (
          <li key={p.id} className="p-4 bg-white rounded shadow flex justify-between">
            <span>{p.name}</span>
            <span>${p.price}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
