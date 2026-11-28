import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Self Development — Personal Productivity OS",
  description:
    "Strict but sustainable Personal Productivity Operating System for Work, Web Development, Finance, Health, and Discipline.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0b1120] text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
