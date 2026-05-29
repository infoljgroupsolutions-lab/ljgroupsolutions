import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LJ Group Solutions | Construction & Drylining London",
  description: "Professional construction, drylining, partitions and ceilings services in London.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}