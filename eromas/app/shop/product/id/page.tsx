import products from "@/app/data/products.json";
import ProductInfo from "@/components/product/product-info";
import ProductGallery from "@/components/product/product-gallery";
import ProductDetails from "@/components/product/product-detail";
import { notFound } from "next/navigation";
import { stringify } from "querystring";

/* -----------------------------
   Normalized Product Type
-------------------------------- */
type Product = {
  id: number;
  ProductName: string;
  category: string;
  image: string;
  avaiableLength: number;
  verified: boolean;
  oldprice: number;
  newprice: number;
  brand: string;
  details: string[];
  Specification: {
    title: string;
    lists: string[];
  }[];
  discription: {
    title?: string;
    Images: string[];
    Discription?: string;
    sub_discription?: string;
  }[];
};

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: PageProps) {
  const Id = Number(params.id)
  const product = products.find(
    p => p.id === Id
  ) as Product | undefined;
  console.log("Params:", params);
  console.log("Found product:", product);

  if (!product) {
    notFound();
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* TOP SECTION */}
      <ProductInfo product={product} />

      {/* IMAGE / FEATURE GALLERY */}
      <ProductGallery images={product.discription} />

      {/* DETAILS & SPECIFICATIONS */}
      <ProductDetails
        details={product.details}
        specifications={product.Specification}
      />
    </main>
  );
}
