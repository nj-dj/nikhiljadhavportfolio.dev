import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Jadhav | Full Stack Developer & AI Integration",
  description:
    "Portfolio of Nikhil Jadhav, a Full Stack Developer with 5+ years of experience in SaaS, ecommerce, enterprise systems, and practical AI integration.",
  keywords: [
    "Nikhil Jadhav",
    "Full Stack Developer",
    "AI Integration",
    "Laravel Developer",
    "React Developer",
    "Mumbai Developer"
  ],
  authors: [{ name: "Nikhil Dilip Jadhav" }],
  creator: "Nikhil Dilip Jadhav",
  openGraph: {
    title: "Nikhil Jadhav | Full Stack Developer & AI Integration",
    description:
      "5+ years building enterprise SaaS, ecommerce, booking platforms, HR automation, and LLM-powered workflows.",
    type: "website",
    locale: "en_IN"
  }
};

export const viewport: Viewport = {
  themeColor: "#070B10",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
