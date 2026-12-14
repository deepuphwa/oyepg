
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OyePG | Find Your Perfect PG",
  description:
    "Find PG accommodation in Noida. No brokerage. No listing fees.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
