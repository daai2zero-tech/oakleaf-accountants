import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { firm } from "@/data/siteContent";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oakleafaccountants.co.uk"),
  title: {
    default: "Oakleaf Chartered Accountants | Derry / Londonderry",
    template: "%s | Oakleaf Chartered Accountants",
  },
  description:
    "Oakleaf Chartered Accountants — trusted accounting, tax, bookkeeping, audit, and consultancy services in Derry / Londonderry, Northern Ireland.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: firm.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-offwhite text-charcoal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
