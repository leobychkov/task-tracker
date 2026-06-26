import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import {SITE_NAME} from "@/constants";
import Providers from "@/app/Providers";

const font = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"]
});

export const metadata: Metadata = {
  title: {
    absolute: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: "Свой менеджер задач, а не Битрикс24",
  icons: {
    icon: "/images/favicon.svg",
    shortcut: "/images/logo.svg",
    apple: "/images/touch-icon-256x256.png",
    other: {
      rel: "touch-icons",
      url: "/images/touch-icon-256x256.png",
      sizes: "256x256",
      type: "image/png",
    }
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${font.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col transition-colors">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
