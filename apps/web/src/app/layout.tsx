import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-primary",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PRIV \u2014 Confidential Payments on Solana",
  description:
    "Confidential payment links on Solana. Get paid in crypto without sharing your wallet. Stealth addresses, payment escrow, gas relayer.",
  openGraph: {
    title: "PRIV \u2014 Confidential Payments on Solana",
    description:
      "Confidential payment links on Solana. Get paid in crypto without sharing your wallet. Stealth addresses, payment escrow, gas relayer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
