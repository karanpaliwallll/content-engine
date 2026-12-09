import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";
import "./globals.css";

const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Content Engine",
  description:
    "Turn what you built, or an idea, into a designed 7-page deck and a storytelling caption for LinkedIn, X and other socials.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={martian.variable}>
      <body>{children}</body>
    </html>
  );
}
