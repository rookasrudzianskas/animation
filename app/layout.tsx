import type { Metadata, Viewport } from "next";
import { RouteMotion } from "@/components/route-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Recent — Design Inspiration",
    template: "%s — Recent",
  },
  description: "A refined, responsive design inspiration gallery built with Next.js 16.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbf9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main-content">Skip to gallery</a>
        <RouteMotion>{children}</RouteMotion>
      </body>
    </html>
  );
}
