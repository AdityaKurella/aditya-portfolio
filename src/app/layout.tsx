import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Aditya Kurella | AI Automation Developer",
  description:
    "Personal portfolio of Aditya Kurella, an AI Automation Developer building n8n workflow architectures, PostgreSQL-backed automation systems, WhatsApp workflows, and human-in-the-loop AI pipelines.",
  keywords: [
    "Aditya Kurella",
    "AI Automation Developer",
    "n8n",
    "Workflow Orchestration",
    "PostgreSQL",
    "WhatsApp Cloud API",
    "Human-in-the-loop AI",
    "API Integrations",
    "Gemini API",
  ],
  authors: [{ name: "Aditya Kurella", url: "https://github.com/AdityaKurella" }],
  creator: "Aditya Kurella",
  openGraph: {
    title: "Aditya Kurella | AI Automation Developer",
    description:
      "AI-powered automation systems, n8n workflow orchestration, PostgreSQL state machines, and reliable backend integrations.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Kurella | AI Automation Developer",
    description:
      "AI-powered automation systems, n8n workflow orchestration, and PostgreSQL-backed integrations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable} min-h-screen bg-ivory text-ink font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
