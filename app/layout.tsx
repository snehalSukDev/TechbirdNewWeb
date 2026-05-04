import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeScript } from "@/components/ui/ThemeScript";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Loader } from "@/components/ui/Loader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollButtons } from "@/components/ui/ScrollButtons";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techbirdit.in"),
  title: {
    default: "TechBird IT Services - ERP, AI & Custom Software | Pune, India",
    template: "%s | TechBird",
  },
  description:
    "TechBird builds ERPNext systems, agentic AI agents, custom web apps and cloud infrastructure for enterprises in India, UK, US and UAE. Based in Pune.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "TechBird IT Services",
    images: [
      {
        url: "/images/og/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "TechBird IT Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@techbirdit",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/logo-icon.png", type: "image/png", sizes: "any" },
    ],
    apple: "/logo-icon.png",
    shortcut: "/logo-icon.png",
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
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen flex flex-col antialiased">

        <Loader />
        <SmoothScroll />
        <CustomCursor />
        <ScrollProgress />
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />
        {/* <WhatsAppButton /> */}
        <ScrollButtons />
      </body>
    </html>
  );
}
