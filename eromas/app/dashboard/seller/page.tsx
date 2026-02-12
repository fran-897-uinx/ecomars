import React from "react";
import SellerAnalytics from "./analytics/page";
import SellerProducts from "./products/page";
import SellerOrders from "./orders/page";
export default function Sellers() {
  <>
    <div className="w-full p-4 border-x-2 border-blue-950">
      <SellerAnalytics />
    </div>
    <div className="w-full p-4 border-x-2 border-blue-950">
      <SellerProducts/>
    </div>
      <div className="w-full p-4 border-x-2 border-blue-950">
          <SellerOrders/>
    </div>
  </>;
}
