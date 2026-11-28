import type { Metadata } from "next";
import Link from "next/link";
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
      <body>
        <nav className="border-b p-4 flex gap-4 bg-white shadow-sm">
          <Link href="/" className="font-bold text-blue-600">Elite</Link>
          <Link href="/assets" className="hover:text-blue-500">Assets</Link>
          <Link href="/maintenance" className="hover:text-blue-500">Maintenance</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}