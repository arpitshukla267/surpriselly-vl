import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Surprisselly | Gift Hampers",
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
        className={`${inter.className} bg-white text-neutral-900 antialiased`}
      >
        <Header city="Jhansi" cartCount={2} />
        <main>{children}</main>
      </body>
    </html>
  );
}
