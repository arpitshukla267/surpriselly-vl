import { Suspense } from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import CartDrawer from "@/components/ui/CartDrawer";
import CartPopup from "@/components/ui/CartPopup";
import { CatalogProvider } from "@/features/products/components/CatalogProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Surpriselly | Gift Hampers",
  description: "Gift hampers for every occasion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans bg-white text-neutral-900 antialiased`}
      >
        <CatalogProvider>
          <Header city="Jhansi" />
          <main className="pt-28 pb-16 [--navbar-h:7rem] md:pt-20 md:pb-0 md:[--navbar-h:5rem]">
            {children}
          </main>
          <Suspense fallback={null}>
            <CartPopup />
            <CartDrawer />
            <MobileBottomBar />
          </Suspense>
        </CatalogProvider>
      </body>
    </html>
  );
}