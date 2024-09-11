import "./Banner.scss";
import Link from "next/link";

export default function Banner() {
  return (
    <section className="banner-main">
      <h1>
        Sẵn sàng bứt phá cùng GDSC-HUST? <br className="md:hidden" />
        Tham gia cùng GEN 4{" "}
        <Link href="https://www.facebook.com/gdsc.hust/posts/pfbid026jRSsaGi7deYbfcNXrG89ME6gptoVozq2PMjKRFwV9nRjrTSTViWBMaJZMVnRTxHl?rdid=AkjTuQRvh97c4BDm">
          ngay bây giờ
        </Link>
      </h1>
    </section>
  );
}
