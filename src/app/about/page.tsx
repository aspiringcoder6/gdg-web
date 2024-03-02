import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Về chúng tôi | GDSC-HUST",
};

export default function Page() {
  return (
    <div>
      <section className="flex justify-center items-center h-[600px] text-7xl bg-red-400">
        Banner
      </section>{" "}
      <section className="flex justify-center items-center h-[600px] text-7xl bg-green-400">
        Giới thiệu
      </section>
      <section className="grid grid-cols-2 h-[600px] text-7xl ">
        <article className="flex justify-center items-center bg-yellow-400">
          Ảnh
        </article>
        <article className="flex justify-center items-center">Sứ mệnh</article>
      </section>
      <section className="grid grid-cols-2 h-[600px] text-7xl">
        <article className="flex justify-center items-center">Lợi ích</article>
        <article className="flex justify-center items-center bg-blue-400">
          Ảnh
        </article>
      </section>
    </div>
  );
}
