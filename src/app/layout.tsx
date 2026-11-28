import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite | Asset Management",
  description: "Government Asset Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}