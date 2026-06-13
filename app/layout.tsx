import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Smart Living Product Solutions for Global Buyers",
    template: "%s | Smart Living Solutions"
  },
  description:
    "A B2B smart home product selection partner helping importers, distributors, brand owners, and project buyers build suitable smart home product lines.",
  keywords: [
    "smart home product solutions",
    "smart living product solutions",
    "smart home product selection partner",
    "smart home products for importers",
    "smart home products for distributors",
    "OEM smart home devices",
    "smart home products wholesale"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
