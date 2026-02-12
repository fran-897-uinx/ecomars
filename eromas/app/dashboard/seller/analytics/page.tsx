import React from "react";

export default function SellerAnalytics() {
  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Seller Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">Total Products: 12</div>
        <div className="p-4 bg-white rounded shadow">Orders: 24</div>
        <div className="p-4 bg-white rounded shadow">Revenue: $1,230</div>
      </div>
    </main>
  );
}
