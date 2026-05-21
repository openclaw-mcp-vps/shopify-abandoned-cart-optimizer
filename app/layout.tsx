import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CartRevive – Shopify Abandoned Cart Optimizer",
  description: "Automatically optimize abandoned cart email sequences with ML-powered timing, content, and discount strategies for your Shopify store."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a84344f8-17c6-4612-bda7-6db3bff09ebc"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
