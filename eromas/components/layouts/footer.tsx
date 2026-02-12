import Link from "next/link";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Apple,
  Facebook,
  Instagram,
  PlayIcon,
  Twitter,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      {/* TOP SECTION */}
      <div className="grid md:grid-cols-3 gap-6 px-6 md:px-12 py-8 border-b border-gray-700">
        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-gray-200 to-blue-500 bg-clip-text text-transparent flex items-center gap-2"
        >
          Ecomares
          <span className="bg-gradient-to-b from-gray-900 to-blue-900 text-xs rounded-full px-2 py-1 text-white font-mono">
            EMS
          </span>
        </Link>

        {/* NEWSLETTER */}
        <section>
          <h5 className="uppercase text-xs font-semibold text-white">
            New to Ecomares?
          </h5>
          <p className="text-xs text-gray-400 mt-1">
            Subscribe to get updates on our latest offers.
          </p>

          <div className="flex gap-2 mt-4">
            <Input
              placeholder="Enter your email"
              className="bg-gray-100 text-black"
            />
            <Button variant="outline" className="text-white border-white bg-transparent hover:bg-white hover:text-gray-800">
              Subscribe
            </Button>
          </div>

          <label className="flex gap-2 mt-4 text-xs text-gray-400">
            <input type="checkbox" />
            <span>
              I agree to Ecomares privacy & cookie policy.
              <span className="block text-amber-600 font-semibold">
                I accept the Legal Terms
              </span>
            </span>
          </label>
        </section>

        {/* APP DOWNLOAD */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-gradient-to-b from-gray-900 to-blue-900 rounded-full px-3 py-2 text-xs text-white font-mono">
              EMS
            </span>
            <div>
              <h4 className="font-semibold text-white text-sm">
                Download the Ecomares App
              </h4>
              <p className="text-xs text-gray-400">
                Exclusive offers on mobile
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link href="#" className="flex items-center gap-2 border p-2 rounded-md hover:bg-gray-700 transition">
              <Apple />
              <div>
                <p className="text-xs">Download on</p>
                <p className="font-bold text-white text-sm">App Store</p>
              </div>
            </Link>

            <Link href="#" className="flex items-center gap-2 border p-2 rounded-md hover:bg-gray-700 transition">
              <PlayIcon />
              <div>
                <p className="text-xs">Get it on</p>
                <p className="font-bold text-white text-sm">Google Play</p>
              </div>
            </Link>
          </div>
        </section>
      </div>

      {/* LINKS SECTION */}
      <div className="bg-gray-700 px-6 md:px-12 py-8">
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          <FooterColumn
            title="Need Help?"
            links={[
              "Chat with us",
              "Help Center",
              "Contact us",
            ]}
          />

          <FooterColumn
            title="About Ecomares"
            links={[
              "About us",
              "Careers",
              "Terms & Conditions",
              "Official Stores",
              "Flash Sales",
              "Cookie Notice",
            ]}
          />

          <FooterColumn
            title="Make Money with Us"
            links={[
              "Sell on Ecomares",
              "Vendor Hub",
              "Become a Consultant",
            ]}
          />

          <FooterColumn
            title="International"
            links={[
              "Nigeria",
              "Kenya",
              "South Africa",
              "Uganda",
              "Morocco",
            ]}
          />
        </div>

        {/* SOCIAL + PAYMENTS */}
        <div className="grid md:grid-cols-2 gap-6 mt-8 border-t border-gray-600 pt-6">
          <section>
            <h5 className="text-white font-semibold mb-2">Join us on</h5>
            <div className="flex gap-4">
              {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                <Icon
                  key={i}
                  className="hover:text-blue-400 cursor-pointer transition"
                />
              ))}
            </div>
          </section>

          <section>
            <h5 className="text-white font-semibold mb-2">
              Payment Methods
            </h5>
            <p className="text-xs text-gray-400">
              Visa • Mastercard • Mobile Money • Bank Transfer
            </p>
          </section>
        </div>
      </div>
    </footer>
  );
}

/* Reusable column */
function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <section>
      <h5 className="text-white font-semibold mb-2">{title}</h5>
      <ul className="space-y-1 text-sm">
        {links.map((link, i) => (
          <li
            key={i}
            className="hover:text-white cursor-pointer transition"
          >
            {link}
          </li>
        ))}
      </ul>
    </section>
  );
}
