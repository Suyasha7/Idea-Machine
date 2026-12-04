import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Idea Machine — The Moon Devs",
  description: "Turn a video topic into YouTube titles, thumbnail hooks, descriptions, and hashtags.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
