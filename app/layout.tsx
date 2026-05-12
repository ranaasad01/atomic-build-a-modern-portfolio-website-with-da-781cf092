import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alex Chen — Full-Stack Developer",
    template: "%s | Alex Chen",
  },
  description:
    "Full-stack developer specializing in React, Next.js, and Node.js. Building high-performance web applications with beautiful interfaces.",
  keywords: ["full-stack developer", "React", "Next.js", "TypeScript", "portfolio"],
  authors: [{ name: "Alex Chen" }],
  creator: "Alex Chen",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexchen.dev",
    title: "Alex Chen — Full-Stack Developer",
    description:
      "Full-stack developer specializing in React, Next.js, and Node.js.",
    siteName: "Alex Chen Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Chen — Full-Stack Developer",
    description: "Full-stack developer specializing in React, Next.js, and Node.js.",
    creator: "@alexchendev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
