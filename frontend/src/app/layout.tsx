import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IDP Proyect2 — Oracle OCI Identity Provider",
  description:
    "Identity and access management dashboard for Oracle Cloud Infrastructure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
