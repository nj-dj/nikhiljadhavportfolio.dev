import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Jadhav | Full Stack Developer & Applied GenAI Engineer",
  description:
    "Portfolio of Nikhil Dilip Jadhav, a Full Stack Developer with 7+ years of experience in SaaS, ecommerce, enterprise systems, WordPress, and Applied GenAI.",
  keywords: [
    "Nikhil Jadhav",
    "Full Stack Developer",
    "Applied GenAI",
    "Next.js Developer",
    "Laravel Developer",
    "React Developer",
    "Mumbai Developer"
  ],
  authors: [{ name: "Nikhil Dilip Jadhav" }],
  creator: "Nikhil Dilip Jadhav",
  openGraph: {
    title: "Nikhil Jadhav | Full Stack Developer & Applied GenAI Engineer",
    description:
      "7+ years building enterprise SaaS, ecommerce, booking platforms, HR automation, WordPress projects, and LLM-powered workflows.",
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
