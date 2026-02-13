import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FontScope - Discover Typography from Any Website",
  description: "The ultimate font discovery tool. Extract, preview, and find free alternatives for fonts from any website in seconds.",
  openGraph: {
    title: "FontScope - Font Discovery Tool",
    description: "Extract and discover typography from any website instantly.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FontScope - Font Discovery Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FontScope - Font Discovery Tool",
    description: "Extract and discover typography from any website instantly.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
