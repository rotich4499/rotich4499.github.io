import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Charles Kipchumba Rotich | Computational Materials Researcher",
  description: "Charles Kipchumba Rotich studies electronic structure, magnetism, oxide surfaces and materials response using first-principles calculations and molecular dynamics.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
