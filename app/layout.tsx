import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creator Platform — Create. Reach. Earn.",
  description:
    "A creator-first video platform concept built around discovery, community, and transparent monetization."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
