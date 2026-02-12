"use client";
import { useCartStore } from "@/store/cart";
export default function Checkout() {
    const { items, totalPrice, removeFromCart } = useCartStore();
   
    return (
        <div>
            <h1>Check out</h1>
            {items.map(item => (
                <p key={item.id}>
                    {item.ProductName} -- {item.quantity}
                </p>
            ))}
        </div>
    )
}