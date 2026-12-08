import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zyt Studio — Creative Operations",
  description: "Projects, files, clients, and delivery in one creative workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
