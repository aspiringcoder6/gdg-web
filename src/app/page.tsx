import "./page.scss";
import banner from "../assets/image/hero.png";
import ImageSlide from "./comp/Homepage/HeroSlide/HeroSlide";
import Gallery from "./comp/Homepage/Gallery/Gallery";

export default function Page() {
  return (
    <>
      <section className="h-max grid grid-cols-2 bg-slate-200 bg-opacity-75">
        <section className="hero">
          <article className="pl-28">
            <h1 className="text-5xl mb-3">We are in together</h1>
            <h2 className="text-8xl font-semibold mb-6 mt-2">
              <span className="text-red-600">G</span>
              <span className="text-green-600">D</span>
              <span className="text-yellow-500">S</span>
              <span className="text-blue-600">C</span>
              <span className="text-red-600">-HUST</span>
            </h2>
            <p className="text-[1.35rem] me-32 pr-16 leading-10">
              Là một thành viên trong mạng lưới Google Developer Student Clubs
              (GDSC) toàn cầu, GDSC-HUST luôn cố gắng trở thành một cộng đồng
              chung lành mạnh{" "}
              {/*phát triển kỹ năng chuyên môn cũng như các kỹ năng mềm
              tới*/}{" "}
              cho toàn thể sinh viên đam mê công nghệ tại Đại học Bách Khoa Hà
              Nội.
            </p>
          </article>
        </section>
        <ImageSlide />
      </section>
      <main className="max-w-[1800px] mx-auto mb-16">
        <section className="features">
          <h1>
            Highlights of <span className="text-red-600">GDSC-HUST</span>
          </h1>
          <p>Google Development Student Club</p>
        </section>
        <Gallery />
      </main>
    </>
  );
}
