import type { Metadata } from "next";
import { Gabarito, Roboto } from "next/font/google";
import "./globals.css";

const headline = Gabarito({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Roboto({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Adjacent Solutions — LTH bid demos",
    template: "%s · Adjacent Solutions",
  },
  description:
    "Comparable website demos for the Lowestoft Town Hall website tender — heritage venue and community events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${headline.variable} ${body.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
