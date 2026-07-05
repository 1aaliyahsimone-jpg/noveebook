import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
  title: "NoveeBook - KDP Book Creation Studio",
  description:
    "Create professional Amazon KDP books in dramatically less time. From idea to publish-ready book in one workspace.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-white text-[#1a1d23]">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}