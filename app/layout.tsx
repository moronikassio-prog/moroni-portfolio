import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Moroni Silva | Technical Support Engineer & System Administrator",
  description: "Portfolio, projects, embedded CV, and AI CV assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`scroll-smooth ${inter.variable} ${sourceSerif.variable}`}>
      <body className="bg-[#050811] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}