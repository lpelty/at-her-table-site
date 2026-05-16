import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "At Her Table — A Supper Club for Women Over 40",
  description:
    "An intimate supper club for women over 40 seeking meaningful connection, soulful conversation, and beautifully curated culinary experiences.",
  openGraph: {
    title: "At Her Table",
    description:
      "Come to the table where you can exhale. A modern luxury supper club for women over 40.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream text-espresso font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
