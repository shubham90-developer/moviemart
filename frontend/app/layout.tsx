import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "@app/styles/globals.css";
import Navbar from "@app/components/Navbar";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import MobileMenu from "@app/components/MobileMenu";
import Footer from "./components/Footer";
import ReduxProvider from "./store/StoreProvider";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Movie Mart | Discover Movies",
  description: "Explore movies and discover your next favourite film.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunitoSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ReduxProvider>
          <Navbar />
          <MobileMenu />
          {children}
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
