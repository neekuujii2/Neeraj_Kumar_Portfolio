import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
  weight: ["300", "400", "500", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neekuujii2.github.io/portfolio/"),
  title: "Neeraj Kumar | AI + DevOps Engineer",
  description:
    "Premium portfolio of Neeraj Kumar, an AI + DevOps Engineer building intelligent systems, RAG pipelines, and cloud-native delivery workflows.",
  keywords: [
    "AI Engineer",
    "DevOps Engineer",
    "LLM",
    "RAG",
    "LangChain",
    "Portfolio",
    "MLOps",
    "Kubernetes",
    "Python"
  ],
  openGraph: {
    title: "Neeraj Kumar | AI + DevOps Engineer",
    description:
      "Building intelligent systems at scale across AI agents, analytics, DevOps, and cloud infrastructure.",
    url: "https://neekuujii2.github.io/portfolio/",
    siteName: "Neeraj Kumar Portfolio",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Neeraj Kumar | AI + DevOps Engineer",
    description:
      "Recruiter-ready portfolio focused on AI systems, DevOps automation, and production-grade engineering."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${roboto.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
