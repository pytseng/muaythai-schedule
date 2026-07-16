import type { Metadata, Viewport } from "next";
import ThemeRegistry from "@/components/ThemeRegistry";
import "./globals.css";

export const metadata: Metadata = {
  title: "RingCard — Muay Thai Live Schedule",
  description:
    "Mobile-first Muay Thai event schedules, fight cards, and results from RWS, ONE Championship, and stadium venues.",
  applicationName: "RingCard",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "RingCard",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ ["--font-ios" as string]: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', system-ui, sans-serif" }}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
