"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function CartPage() {
  const { items, increaseQty, decreaseQty, removeFromCart, totalPrice } =
    useCartStore();

  if (items.length === 0) {
    return (
      <main className="py-20 text-center">
        <Empty>
          <EmptyHeader>
            <EmptyTitle className="text-xl font-semibold text-gray-700">
              {" "}
              Your cart is empty
            </EmptyTitle>
          </EmptyHeader>
          <EmptyContent>
            <EmptyMedia variant={"default"}>
              <Link href="/shop">
                <Button className="mt-4 cursor-pointer">Continue Shopping</Button>
              </Link>
            </EmptyMedia>
          </EmptyContent>
        </Empty>
      </main>
    );
  }

  return (
    <main className="md:px-16 px-4 py-8 grid lg:grid-cols-3 gap-6">
      {/* CART ITEMS */}
      <section className="lg:col-span-2 space-y-4">
        {items.map((item) => (
          <Card key={item.id} className="shadow-sm">
            <CardContent className="flex gap-4 p-4">
              <Image
                src={item.image}
                alt={item.ProductName}
                width={90}
                height={90}
                className="rounded-md object-cover"
              />

              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                  {item.ProductName}
                </h4>

                <p className="text-sm text-gray-500">
                  ₦{item.price.toLocaleString()}
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => decreaseQty(item.id)}
                  >
                    <Minus size={14} />
                  </Button>

                  <span className="font-semibold">{item.quantity}</span>

                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => increaseQty(item.id)}
                  >
                    <Plus size={14} />
                  </Button>

                  <Button
                    variant="ghost"
                    className="text-red-600 ml-4"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>

              <div className="font-semibold text-gray-800">
                ₦{(item.price * item.quantity).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* ORDER SUMMARY */}
      <aside>
        <Card className="shadow-sm sticky top-24">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>₦{totalPrice().toLocaleString()}</span>
            </div>

            <Separator />

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>₦{totalPrice().toLocaleString()}</span>
            </div>

            <Link href="/shop/checkout">
              <Button className="w-full mt-4">Proceed to Checkout</Button>
            </Link>
          </CardContent>
        </Card>
      </aside>
    </main>
  );
}
