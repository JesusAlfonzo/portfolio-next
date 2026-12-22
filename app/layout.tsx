import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { PERSONAL_INFO } from "@/data/portfolio";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`;
const siteDescription = `Portafolio profesional de ${PERSONAL_INFO.name}, ${PERSONAL_INFO.role} en Caracas, Venezuela. Especializado en arquitectura full-stack, backend e infraestructura.`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.social.github }],
  keywords: [
    "Jesús Alfonzo",
    "Full-Stack Developer",
    "Backend Developer",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Linux",
    "Caracas",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "es_VE",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background">
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
