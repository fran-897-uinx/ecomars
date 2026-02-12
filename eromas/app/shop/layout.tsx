"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = () => {
    if (!searchQuery) return;
    window.location.href = `/shop/Product/?search=${encodeURIComponent(searchQuery)}`;
  };
  return (
    <main className="min-h-screen py-3 px-10 mt-19">
      <div className="relative w-1/3 hidden md:flex  my-4">
        <Input
          placeholder="Shop Searching......"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-8"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleSearch}
          className="absolute right-0 w-fit rounded-l-none rounded-r-md px-4  bg-blue-900 text-gray-200 cursor-pointer font-serif"
        >
        Search
        </Button>
      </div>

      {children}
    </main>
  );
}
