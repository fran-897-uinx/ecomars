import Link from "next/link";
import Image from "next/image";
import { DollarSign, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "../ui/card";

type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  availableQuantity: number;
  verified: boolean;
  oldPrice: number;
  newPrice: number;
  brand: string;
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.oldPrice > product.newPrice;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.oldPrice - product.newPrice) / product.oldPrice) * 100
      )
    : 0;

  return (
    <Link href={`/shop/product/${product.id}`}>
      <Card className="group border-none shadow-none hover:shadow-md transition cursor-pointer rounded-md">
        <CardContent className="p-2 space-y-2">
          {/* IMAGE */}
          <div className="relative h-36 w-full bg-gray-100 rounded-md overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition"
            />

            {hasDiscount && (
              <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* DETAILS */}
          <div className="space-y-1">
            <h3 className="text-sm text-gray-800 line-clamp-2 leading-tight">
              {product.name}
              <span className="text-gray-500"> · {product.brand}</span>
            </h3>

            {product.verified && (
              <div className="flex items-center gap-1 text-xs text-blue-600">
                <BadgeCheck size={14} />
                Verified seller
              </div>
            )}

            {/* PRICE */}
            <div className="flex items-center gap-2">
              <span className="flex items-center text-sm font-semibold text-gray-900">
                <DollarSign size={14} />
                {product.newPrice.toLocaleString()}
              </span>

              {hasDiscount && (
                <span className="flex items-center text-xs text-gray-400 line-through">
                  <DollarSign size={12} />
                  {product.oldPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* STOCK */}
            <p
              className={`text-xs font-medium ${
                product.availableQuantity < 5
                  ? "text-red-600"
                  : "text-gray-500"
              }`}
            >
              {product.availableQuantity} items left
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
