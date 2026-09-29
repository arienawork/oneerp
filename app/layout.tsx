import type { Metadata } from "next";
import "./globals.css";
import "./brand-overrides.css";

export const metadata: Metadata = {
  title: "OneERP Malaysia | Integrated ERP Software for Businesses",
  description:
    "Connect accounting, finance, inventory, sales, purchasing and operations with OneERP. Explore integrated ERP software for Malaysian businesses and request a demo.",
  alternates: {
    canonical: "https://oneerp.com.my/",
  },
  icons: {
    icon: "/oneerp-logo.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
