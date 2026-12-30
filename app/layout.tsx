import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart School | Learning & Revision",
  description: "A student-friendly platform for organised revision and national examination practice."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
