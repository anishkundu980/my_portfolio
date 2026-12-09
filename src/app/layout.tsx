import type { Metadata } from "next";
import { Caveat, Exo_2, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-exo-2",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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
      className={`dark ${inter.variable} ${exo2.variable} ${caveat.variable} ${jetbrainsMono.variable} scroll-smooth`}
      data-theme="dark"
    >
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
