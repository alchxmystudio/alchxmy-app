import type { Metadata } from "next";
import { Courier_Prime, EB_Garamond } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navBar";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Alchxmy Studio",
  description: "Live by design. Build with Alchxmy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${courierPrime.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col px-3 sm:px-5">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
