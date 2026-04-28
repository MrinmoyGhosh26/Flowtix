import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import {ClerkProvider} from "@clerk/nextjs";
import Provider from "./provider";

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
    <ClerkProvider>
      <html lang="en">
        <body className={appFont.className}>
          <Provider>
            {children}
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
