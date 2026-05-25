import type { Metadata } from "next";

import { Poppins } from "next/font/google";

import "./globals.css";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Providers from "@/components/providers";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Lactora | Smart Dairy Commerce Platform",
    template: "%s | Lactora",
  },
  description:
    "Lactora is a smart dairy commerce platform for fresh milk, paneer, curd, ghee, butter, verified local vendors, secure checkout, and doorstep delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body className={`${poppins.variable} ${poppins.className} bg-black text-white antialiased`}>

        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>

      </body>

    </html>
  );
}
