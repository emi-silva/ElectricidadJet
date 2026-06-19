import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Electricidad Jet | Materiales Eléctricos para Industria y Construcción",
  description:
    "Venta de materiales eléctricos, tableros, conductores, iluminación, energía renovable. Atención personalizada en Rosario y todo el país.",
  keywords: [
    "materiales eléctricos",
    "electricidad",
    "tableros",
    "cables",
    "iluminación",
    "energía renovable",
    "Rosario",
    "industria",
    "construcción",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
