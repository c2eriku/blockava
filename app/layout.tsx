import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blockava: Build your day, block by block.",
  description: "A visual time-blocking planner for your reusable blocks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
