import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import { CSPostHogProvider } from './providers'
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Aroma",
  description: "Remplace ADE avec Aroma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="light">
      <CSPostHogProvider>
        <body className={`${inter.className} antialiased`}>
          {children}
        </body>
      </CSPostHogProvider>
    </html>
  );
}
