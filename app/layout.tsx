import type { Metadata } from "next";

import "./globals.css";
import { inter, jetbrainsMono } from "@/lib/fonts";
import { AuthProviderWrapper } from "@/components/providers/AuthProviderWrapper";

export const metadata: Metadata = {
  title: {
    default: "CareerForge AI",
    template: "%s | CareerForge AI",
  },
  description:
    "CareerForge AI is an intelligent co-pilot that analyzes your technical skills, builds industry-ready resumes, and connects you with top-tier engineering roles.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-on-surface font-sans">
        <AuthProviderWrapper>{children}</AuthProviderWrapper>
      </body>
    </html>
  );
}
