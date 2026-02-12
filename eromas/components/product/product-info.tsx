"use client";

import { Card } from "../ui/card";
import Image from "next/image";
import { Separator } from "../ui/separator";
import { Facebook, MessageCircle, X, ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import { useCartStore } from "@/store/cart";
type ProductInfoProps = {
  product: {
    id: number;
    ProductName: string;
    brand: string;
    newprice: number;
    oldprice: number;
    avaiableLength: number;
    verified: boolean;
    image: string;
  };
};






export default function ProductInfo({ product }: ProductInfoProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
  addToCart({
    id: product.id,
    ProductName: product.ProductName,
    price: product.newprice,
    image: product.image,
  });
};

  const isAuthenticated = false; // replace with real auth later

  return (
    <main className="md:px-20 px-3">
      <Card className="px-6 py-5 mt-4">
        <div className="flex flex-col md:flex-row gap-6">
          {/* LEFT */}
          <div className="w-full md:w-[250px]">
            <Image
              src={product.image}
              alt={product.ProductName}
              width={250}
              height={400}
              className="rounded-md"
            />

            <Separator className="my-3" />

            <h3 className="text-sm font-bold mb-2">
              Share this product
            </h3>
            <div className="flex gap-3">
              <Facebook className="p-1 border rounded-full cursor-pointer" />
              <X className="p-1 border rounded-full cursor-pointer" />
              <MessageCircle className="p-1 border rounded-full cursor-pointer" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex-1 space-y-3">
            <span className="inline-block text-xs bg-blue-900/20 text-blue-900 px-3 py-1 rounded-full">
              Official Store
            </span>

            <h1 className="text-xl font-semibold">
              {product.ProductName}
            </h1>

            <p className="text-sm text-gray-500">
              Brand: {product.brand}
            </p>

            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-blue-900">
                ₦{product.newprice.toLocaleString()}
              </span>
              <span className="line-through text-gray-400 text-sm">
                ₦{product.oldprice.toLocaleString()}
              </span>
            </div>

            <p className="text-sm text-gray-600">
              {product.avaiableLength} items left
            </p>

            <Button
              onClick={handleAddToCart}
              className="w-full md:w-auto flex gap-2"
            >
              <ShoppingCart size={16} />
              Add to Cart
            </Button>

            <Separator />

            {/* AUTH-BASED REVIEW ACTION */}
            {isAuthenticated ? (
              <Button variant="outline" className="w-full md:w-auto">
                Write a Review
              </Button>
            ) : (
              <p className="text-xs text-gray-500">
                Login to write a review
              </p>
            )}
          </div>
        </div>
      </Card>
    </main>
  );
}
