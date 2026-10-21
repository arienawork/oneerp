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
      <body>
        {children}

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/601120658521"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          id="whatsapp-float"
          className="wa-float-btn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width="32"
            height="32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 6C14.1 6 6 14.1 6 24c0 3.7 1.1 7.2 2.9 10.1L6.2 41.8l7.9-2.6C16.8 40.9 20.3 42 24 42c9.9 0 18-8.1 18-18S33.9 6 24 6zm9.8 25.4c-.4 1.1-2.3 2.1-3.2 2.2-.8.1-1.9.2-5.9-1.2-4.9-1.8-8.1-6.8-8.4-7.1-.3-.3-2.2-2.9-2.2-5.6s1.4-4 1.9-4.5c.5-.5 1-.6 1.4-.6h1c.3 0 .7.1.9.7l1.4 3.4c.2.4.1.9-.1 1.2l-.9 1c-.2.2-.4.5-.2.9.8 1.4 1.9 2.7 3 3.6 1.2 1 2.5 1.7 3.5 2.1.4.2.7.1 1-.2l.9-1.1c.3-.4.7-.5 1.1-.3l3.3 1.6c.5.2.8.5.8.9 0 .4-.1 1.5-.5 2.6z"
              fill="#fff"
            />
          </svg>
        </a>
      </body>
    </html>
  );
}

