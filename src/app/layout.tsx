import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "./comp/Header/Header";
import Footer from "./comp/Footer/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;
const inter = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GDSC-HUST",
  description:
    "GDSC-HUST rất vinh dự là một thành viên trong mạng lưới Google Developer Student Clubs toàn cầu. GDSC-HUST luôn cố gắng mang lại một cộng đồng lành mạnh, phát triển kỹ năng chuyên môn cũng như các kỹ năng mềm tới cho toàn thể sinh viên đam mê công nghệ tại Đại học Bách Khoa Hà Nội.",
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
