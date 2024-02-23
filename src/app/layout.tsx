import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "./comp/Header/Header";
import Footer from "./comp/Footer/Footer";

const inter = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GDSC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-medium tracking-[0.01px]`}>
        <article className="mx-auto">
          <Header />
          {children}
          <Footer />
        </article>
      </body>
    </html>
  );
}
