import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Recent — Design Inspiration",
    template: "%s — Recent",
  },
  description: "A refined, responsive design inspiration gallery built with Next.js 16.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
