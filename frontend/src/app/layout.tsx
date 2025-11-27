import "~/styles/globals.css";
import { Providers } from "./providers";

import { type Metadata } from "next";
import { Montserrat } from "next/font/google";

export const metadata: Metadata = {
  title: "Chopp – AI Podcast Clipper",
  description:
    "Chopp automatically finds and creates viral short clips from long-form podcasts and videos using AI. Upload, analyze, and generate ready-to-share highlights in minutes.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};


const afacad = Montserrat({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${afacad.className}`}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
