import productsRaw from "@/app/data/products.json";
import ProductCard from "@/components/product/product-card";
import { ChevronRight } from "lucide-react";

/* UI Product type */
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

export default function ProductList( {category}: {category?: string} ) {
  const CATEGORY = category?.toLowerCase() || "technology"; // ← change category here

  const products: Product[] = productsRaw
    .filter((p) => p.category === CATEGORY) // ✅ category filter
    .slice(0,6) // ✅ top 6 sellers
    .map((p) => ({
      id: p.id,
      name: p.ProductName,
      category: p.category,
      image: p.image,
      availableQuantity: p.avaiableLength,
      verified: p.verified,
      oldPrice: p.oldprice,
      newPrice: p.newprice,
      brand: p.brand,
    }));

  return (
    <div className="bg-gray-50 rounded-t-3xl mb-12 shadow-sm">
      <header className="flex justify-between bg-gradient-to-t from-stone-950 to-blue-900 p-3 rounded-t-3xl">
        <h3 className="text-xl text-white font-bold font-serif uppercase">
          {CATEGORY?CATEGORY:"Top Products"}
        </h3>

        <span className="flex items-center cursor-pointer">
          <h6 className="text-md text-white font-semibold">see all</h6>
          <ChevronRight size={19} className="text-white" />
        </span>
      </header>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-2 p-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
