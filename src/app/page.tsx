import banner from "../assets/image/hero.png";
import Image from "next/image";

export default function Page() {
  return (
    <main className="max-w-[1900px] mx-auto">
      <section className="h-[800px] grid grid-cols-2">
        <section className="flex flex-col gap-4 justify-center">
          <h1 className="text-6xl">We are in together</h1>
          <h2 className="text-9xl font-semibold mb-6">
            <span className="text-red-600">G</span>
            <span className="text-green-600">D</span>
            <span className="text-yellow-500">S</span>
            <span className="text-blue-700">C</span>
            <span className="text-red-600">-HUST</span>
          </h2>
          <p className="text-2xl me-16 pr-40 leading-10">
            Google Development Student Clubs (GDSC) là một cộng đồng sinh viên
            của các trường đại học được hỗ trợ bởi Google. Tham gia vào GDSC,
            sinh viên có thể mở rộng kiến thức của mình trong một môi trường hợp
            tác, gắn kết và góp phần xây dựng các sản phẩm hỗ trợ cho các doanh
            nghiệp và cộng đồng.
          </p>
        </section>
        <section
          className=" bg-[length:auto_790px] bg-no-repeat bg-right flex
         items-center">
          <Image src={banner} alt="GDSC banner" className="pl-8" />
        </section>
      </section>
    </main>
  );
}
