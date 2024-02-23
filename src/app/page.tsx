import "./page.scss";
import banner from "../assets/image/hero.png";
import ImageSlide from "./comp/HeroSlide/HeroSlide";

export default function Page() {
  return (
    <section className="h-max grid grid-cols-2 bg-slate-200 bg-opacity-75">
      <section className="hero">
        <article className="pl-52">
          <h1 className="text-6xl mb-2">We are in together</h1>
          <h2 className="text-9xl font-semibold mb-8 mt-2">
            <span className="text-red-600">G</span>
            <span className="text-green-600">D</span>
            <span className="text-yellow-500">S</span>
            <span className="text-blue-600">C</span>
            <span className="text-red-600">-HUST</span>
          </h2>
          <p className="text-2xl me-16 pr-40 leading-10">
            Google Development Student Clubs (GDSC) là một cộng đồng sinh viên
            của các trường đại học được hỗ trợ bởi Google. Tham gia vào GDSC,
            sinh viên có thể mở rộng kiến thức của mình trong một môi trường hợp
            tác, gắn kết và góp phần xây dựng các sản phẩm hỗ trợ cho các doanh
            nghiệp và cộng đồng.
          </p>
        </article>
      </section>
      <ImageSlide />
    </section>
  );
}
