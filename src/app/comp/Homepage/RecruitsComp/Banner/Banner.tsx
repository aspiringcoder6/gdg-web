import "./Banner.scss";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="banner-main">
      <h1>
        Sẵn sàng bứt phá cùng GDSC-HUST? <br className="md:hidden" />
        Tham gia cùng GEN 4 <Link href="/contact">ngay bây giờ</Link>
      </h1>
    </section>
  );
}
