"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";

type ProductDetailsProps = {
  details: string[];
  specifications: {
    title: string;
    lists: string[];
  }[];
};

export default function ProductDetails({
  details,
  specifications,
}: ProductDetailsProps) {
  return (
    <section className="md:px-8 px-2 py-3 space-y-6">
      {/* DETAILS */}
      <Card className="shadow-sm border border-gray-300">
        <CardHeader>
          <CardTitle className="md:text-xl text-sm text-gray-700 border-b pl-1.5">
            Product Details
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {details.map((text, index) => (
            <p
              key={index}
              className="text-gray-700 text-xs md:text-sm"
            >
              {text}
            </p>
          ))}
        </CardContent>
      </Card>

      {/* SPECIFICATIONS */}
      <Card className="shadow-sm border border-gray-300">
        <CardHeader>
          <CardTitle className="md:text-xl text-sm text-gray-700 border-b pl-1.5">
            Specifications
          </CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-4">
          {specifications.map((spec, idx) => (
            <Card key={idx} className="border">
              <CardHeader>
                <CardTitle className="text-sm font-semibold">
                  {spec.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm">
                  {spec.lists.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
