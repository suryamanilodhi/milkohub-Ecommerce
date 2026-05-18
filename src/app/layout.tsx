import type { Metadata } from "next";

import { GeistSans } from "geist/font/sans";

import "./globals.css";

import Providers from "@/components/providers";

export const metadata: Metadata = {
  title: "MilkoHub",
  description: "Modern Dairy Ecommerce Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body className={`${GeistSans.className} bg-black text-white`}>

        <Providers>
          {children}
        </Providers>

      </body>

    </html>
  );
}