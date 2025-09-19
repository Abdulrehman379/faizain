import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Simple Website",
  description: "A simple Next.js 15 website with TailwindCSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
