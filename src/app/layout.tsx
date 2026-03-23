import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "UPSC Optional Decision System",
  description: "7-stage AI-powered decision system for choosing your UPSC optional subject",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
