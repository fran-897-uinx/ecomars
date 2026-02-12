"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Search, User, ShoppingCart, LogOut } from "lucide-react";
import { Input } from "../ui/input";

interface MobileNavbarProps {
  navLinks: { href: string; label: string }[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  handleSearch: () => void;
}

export default function MobileNavbar({
  navLinks,
  searchQuery,
  setSearchQuery,
  handleSearch,
}: MobileNavbarProps) {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <div className="md:hidden bg-white/90 backdrop-blur-md border-t shadow-sm">
      <nav className="flex flex-col gap-4 p-4">
        {/* Main Links */}
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-medium text-gray-700 hover:text-blue-600 transition-colors"
          >
            {link.label}
          </Link>
        ))}

        {/* Account Dropdown */}
        <div className="flex flex-col gap-2 border-t pt-2">
          <Button
            variant="ghost"
            size="icon"
            className="flex items-center gap-2"
            onClick={() => setAccountOpen(!accountOpen)}
          >
            <User />
            Account
          </Button>

          {accountOpen && (
            <div className="flex flex-col gap-2 mt-1 ml-6">
              <Link href="/dashboard/user" className="flex items-center gap-2">
                <User />
                Profile
              </Link>
              <Link href="/orders" className="flex items-center gap-2">
                <ShoppingCart />
                Orders
              </Link>
              <Link href="/logout" className="flex items-center gap-2 text-red-600">
                <LogOut />
                Logout
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Search */}
        <div className="flex items-center gap-2 mt-2">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button variant="ghost" size="icon" onClick={handleSearch}>
            <Search />
          </Button>
        </div>
      </nav>
    </div>
  );
}
