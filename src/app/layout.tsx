import type { Metadata } from "next";

import {
  Playfair_Display,
  Inter,
  Geist_Mono,
} from "next/font/google";

import { Toaster } from "@/components/ui/toaster";

import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Crumbelle — The Cake Boutique",
    template: "%s | Crumbelle",
  },

  description:
    "Discover Crumbelle, a luxury cake boutique offering beautifully handcrafted cakes for every special occasion.",

  applicationName: "Crumbelle",

  keywords: [
    "Crumbelle",
    "Cake Boutique",
    "Luxury Cakes",
    "Custom Cakes",
    "Birthday Cakes",
    "Wedding Cakes",
    "Cake Shop",
  ],

  openGraph: {
    title: "Crumbelle — The Cake Boutique",
    description: "Every slice, a little luxury.",
    siteName: "Crumbelle",
    locale: "en_LK",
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
      className={`
        ${playfairDisplay.variable}
        ${inter.variable}
        ${geistMono.variable}
        h-full antialiased
      `}
    >
      <body className="flex min-h-screen flex-col">
        {children}

        <Toaster />
      </body>
    </html>
  );
}