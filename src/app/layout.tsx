import type { Metadata } from "next";
import "@fontsource-variable/inter";
import { SiteHeader } from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yé-Yé - Designer and Visual Artist",
  description: "Yé-Yé is a designer and visual artist creating unique and innovative visual experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
