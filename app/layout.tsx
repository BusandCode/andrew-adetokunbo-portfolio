import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Andrew Adetokunbo — Frontend & Mobile Engineer, Ondo, Nigeria",
  description:
    "Frontend & mobile engineer in Ondo, Nigeria, building web and mobile products with React, Next.js, React Native (Expo) and TypeScript.",
  openGraph: {
    title: "Andrew Adetokunbo — Frontend & Mobile Engineer",
    description: "Web and mobile products built in Ondo, Nigeria. React, React Native, TypeScript.",
    images: ["/busandcode.jpeg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
