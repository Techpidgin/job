import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "optional",
  preload: true,
});

export const metadata: Metadata = {
  title: "Agriportance DevOps Prep",
  description: "Prep for Cloud & DevOps Backend Engineer assessment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceMono.variable}>
      <body className="min-h-screen bg-bg text-white font-mono antialiased">
        <Nav />
        <main className="max-w-4xl mx-auto px-4 py-8 pb-24">{children}</main>
      </body>
    </html>
  );
}
