import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Aditya Kurella | AI Automation Developer",
  description: "Portfolio of Aditya Kurella, an AI automation developer building n8n workflows, API integrations, WhatsApp automations and PostgreSQL-backed systems.",
  keywords: ["Aditya Kurella", "AI Automation Developer", "n8n", "Workflow Automation", "PostgreSQL", "WhatsApp Automation", "JavaScript", "Node.js"],
  authors: [{ name: "Aditya Kurella" }],
  openGraph: { title: "Aditya Kurella | AI Automation Developer", description: "Practical automation projects spanning n8n, AI integrations, APIs and PostgreSQL.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth h-full">
      <body className={cormorant.variable + " " + jakarta.variable + " font-sans min-h-full flex flex-col antialiased"}>{children}</body>
    </html>
  );
}