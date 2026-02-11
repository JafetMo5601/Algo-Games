import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Algo-Games | Learn Algorithms & Design Patterns",
  description:
    "Interactive app to learn algorithms, design patterns, and software architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
