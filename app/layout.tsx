import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iPhone iCloud Unlock Calculator",
  description: "Calculadora de ROI para compra y venta de iPhones con iCloud Lock",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
