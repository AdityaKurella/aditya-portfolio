import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aditya Kurella | Premium Web Developer & UI Designer",
  description: "Personal portfolio website of Aditya Kurella, showcasing high-performing websites, landing pages, and AI-powered web applications built with Next.js, React, Tailwind CSS, and TypeScript.",
  keywords: ["Aditya Kurella", "Web Developer", "Next.js Developer", "React Developer", "Freelance Web Developer", "Portfolio Website", "AI Dashboards"],
  authors: [{ name: "Aditya Kurella" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth h-full">
      <body
        className={`${cormorant.variable} ${jakarta.variable} font-sans min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
