import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shameer Trading Services - Office Supplies",
  description: "Premium office supplies and equipment for your business needs",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <CartProvider>
          <div className="flex min-h-screen flex-col bg-gray-50">
            <Header />
            <CartDrawer />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
