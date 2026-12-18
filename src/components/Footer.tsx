import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 bg-gray-800 py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xl font-bold">Shameer Trading Services</h3>
            <p className="text-gray-300">
              Your trusted partner for premium office supplies and equipment.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Categories</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/#products" className="transition-colors hover:text-white">
                  Furniture
                </Link>
              </li>
              <li>
                <Link href="/#products" className="transition-colors hover:text-white">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/#products" className="transition-colors hover:text-white">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/#products" className="transition-colors hover:text-white">
                  Office Supplies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Contact Info</h4>
            <p className="text-gray-300">Email: info@shameertrading.com</p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Shameer Trading Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
