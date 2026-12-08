import { Suspense } from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import CartDrawer from "@/components/ui/CartDrawer";
import CartPopup from "@/components/ui/CartPopup";
import DesktopCartToast from "@/components/ui/DesktopCartToast";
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
    <html lang="en" className="bg-white">
      <body
        className={`${poppins.variable} font-sans bg-white text-neutral-900 antialiased`}
      >
        <CatalogProvider>
          <Header city="Jhansi" />
          <main className="bg-white text-neutral-900 pt-28 [--navbar-h:7rem] md:pt-28 md:[--navbar-h:5rem]">
            {children}
          </main>
          <Footer />
          <Suspense fallback={null}>
            <CartPopup />
            <DesktopCartToast />
            <CartDrawer />
            <MobileBottomBar />
          </Suspense>
        </CatalogProvider>
      </body>
    </html>
  );
}