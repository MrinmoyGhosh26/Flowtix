import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const appFont = Plus_Jakarta_Sans({subsets:['latin']});



export const metadata: Metadata = {
  title: "UI UX generator app",
  description: "Generate high quality free UI-UX mobile and web mokcup ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
     
    >
      <body className={appFont.className}>{children}</body>
    </html>
  );
}
