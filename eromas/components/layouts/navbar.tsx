"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  User2,
} from "lucide-react";
import { Input } from "../ui/input";
import MobileNavbar from "./mobile-nav";
import { useCartStore } from "@/store/cart";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  const isLoggedIn = false; // replace with auth later

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/dashboard/seller", label: "Sell" },
    { href: "/dashboard/Admin", label: "Admin" },
  ];

  const handleSearch = () => {
    if (!searchQuery) return;
    window.location.href = `/shop/Product/?search=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <header className="fixed top-0 w-full z-50 border-b bg-white/60 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-stone-800 to-blue-800 bg-clip-text text-transparent flex gap-2 items-center"
        >
          <span className="bg-gradient-to-b from-stone-950 to-blue-900 text-xs rounded-full text-white font-mono px-2 py-1">
            EMS
          </span>
          Ecomares
        </Link>

        {/* Desktop Search */}
        <div className="relative w-1/3 hidden md:flex items-center">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSearch}
            className="absolute right-1"
          >
            <Search />
          </Button>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              {link.label}
            </Link>
          ))}

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="rounded border p-1">
              <User2 size={25}/>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-40">
              {!isLoggedIn ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/auth/Register">Sign in</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/auth/Register">Register</Link>
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/user">My Account</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    Log out
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Cart */}
          <Link href="/shop/cart" className="relative">
            <Button variant="outline" size="icon">
              <ShoppingCart className="h-5 w-5 text-gray-900" />
            </Button>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 rounded-full bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </Button>
      </div>

      {/* Mobile Navbar */}
      {mobileOpen && (
        <MobileNavbar
          navLinks={navLinks}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearch={handleSearch}
        />
      )}
    </header>
  );
}
