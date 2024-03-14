import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import Header from "./comp/Header/Header";
import Footer from "./comp/Footer/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Animation from "@/data/Animation";

config.autoAddCss = false;
const inter = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://gdsc-web-temp.vercel.app/"),
  authors: [
    {
      name: "GDSC-HUST",
      url: "https://gdsc.community.dev/hanoi-university-of-science-technology-hust",
    },
    {
      name: "Hoàng Minh Hải",
      url: "https://www.linkedin.com/in/thomashoang1204",
    },
    {
      name: "Hoàng An Vũ",
      url: "https://www.linkedin.com/in/vuhoangan0106",
    },
  ],
  description:
    "GDSC-HUST rất vinh dự là một thành viên trong mạng lưới Google Developer Student Clubs toàn cầu. GDSC-HUST luôn cố gắng mang lại một cộng đồng lành mạnh, phát triển kỹ năng chuyên môn cũng như các kỹ năng mềm tới cho toàn thể sinh viên đam mê công nghệ tại Đại học Bách Khoa Hà Nội.",
  openGraph: {
    description:
      "GDSC-HUST rất vinh dự là một thành viên trong mạng lưới Google Developer Student Clubs toàn cầu. GDSC-HUST luôn cố gắng mang lại một cộng đồng lành mạnh, phát triển kỹ năng chuyên môn cũng như các kỹ năng mềm tới cho toàn thể sinh viên đam mê công nghệ tại Đại học Bách Khoa Hà Nội.",
    images: "./opengraph-image.jpg",
    url: "https://gdsc-web-temp.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-medium tracking-[0.01px]`}>
        <Animation />
        <Header />
        {children}
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
