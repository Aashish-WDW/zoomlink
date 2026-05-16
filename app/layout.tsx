import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import { Analytics } from "@vercel/analytics/next";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zoomlink Trading Limited",
  description:
    "A proven 12-year B2B distribution engine scaling to a SAR 14M industrial platform across the Western Region of Saudi Arabia.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased pb-16 md:pb-0">
        <Preloader />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Analytics />
      </body>
    </html>
  );
}
