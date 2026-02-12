import { Table, TableBody, TableCell, TableHeader } from "@/components/ui/table";
import React from "react";
const Orders = [
  { id: 1, name: "Samsung S21utra", price: 120000, date: 2 - 11 - 2026 },
  { id: 2, name: "Samsung S21utra", price: 120000, date: 2 - 11 - 2026 },
  { id: 3, name: "Samsung S21utra", price: 120000, date: 2 - 11 - 2026 },
  { id: 4, name: "Samsung S21utra", price: 120000, date: 2 - 11 - 2026 },
];
export default function SellerOrders() {
  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Seller Orders</h1>
      <div className="grid grid-cols-4 gap-4">
        {Orders.map((i, x) => (
          <div key={x} className="p-4 bg-white rounded shadow">
                <Table>
                    <TableHeader>
                        Orders Table
                    </TableHeader>
                    <TableBody>
                        <TableCell>{i.id}</TableCell>
                        <TableCell>{i.name}</TableCell>
                        <TableCell>{i.price}</TableCell>
                        <TableCell>{i.date}</TableCell>
                    </TableBody>
            </Table>
          </div>
        ))}
      </div>
    </main>
  );
}
