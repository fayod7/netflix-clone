import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Provider } from "@/provider";
import GlobalContext from "@/context";
import { ReactNode } from "react";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Netflix clone",
  description: "Netflix clone built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <GlobalContext>
            {children}
          </GlobalContext>
        </Provider>
      </body>
    </html>
  );
}
