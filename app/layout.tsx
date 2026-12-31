import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Digifine LMS", template: "%s | Digifine LMS" },
  description: "Lessons, assignments and projects for Digifine Academy students.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${raleway.className} lining-nums antialiased`}>{children}</body>
    </html>
  );
}