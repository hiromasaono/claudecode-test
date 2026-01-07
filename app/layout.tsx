import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RNA-seq Analysis Viewer",
  description: "Visualize and analyze RNA sequencing data",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
