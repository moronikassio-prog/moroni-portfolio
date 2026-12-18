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
  title: "Moroni Silva | Ingeniero de Soporte Técnico y Administrador de Sistemas",
  description:
    "Portafolio de Moroni Silva: soporte técnico, sistemas y automatización. Proyectos, CV y asistente de CV.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#050811] text-slate-100">
        {children}
      </body>
    </html>
  );
}
