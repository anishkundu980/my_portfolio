import type { Metadata } from "next";
import { Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anish Kundu | Full-Stack Developer",
  description:
    "Portfolio of Anish Kundu — BTech Electronics & Communication Engineering student and full-stack developer specializing in React, Next.js, Node.js, and modern web technologies.",
  keywords: [
    "Anish Kundu",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Web Developer",
    "ECE",
  ],
  authors: [{ name: "Anish Kundu" }],
  openGraph: {
    title: "Anish Kundu | Full-Stack Developer",
    description:
      "Portfolio of Anish Kundu — BTech ECE student and full-stack developer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${interTight.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
      data-theme="dark"
    >
      <body
        className={`${interTight.className} bg-transparent text-white antialiased selection:bg-[#ff4500] selection:text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
