import Link from "next/link";

export default function Banner() {
  return (
    <section className="flex flex-col text-center items-center justify-center bg-blue-500 text-neutral-100 font-medium p-3 text-sm leading-[1.3rem] phone-m:text-base sm:p-3.5 sm:text-lg lg:text-xl lg:p-4 xl:p-5 2xl:text-[1.4rem] 2xl:p-6">
      <h1>
        Sẵn sàng bứt phá cùng GDG-HUST? <br className="md:hidden" />
        Tham gia cùng GEN 4{" "}
        <Link
          href="https://www.facebook.com/gdsc.hust/posts/pfbid026jRSsaGi7deYbfcNXrG89ME6gptoVozq2PMjKRFwV9nRjrTSTViWBMaJZMVnRTxHl?rdid=AkjTuQRvh97c4BDm"
          target="_blank"
          className="font-bold underline underline-offset-2"
        >
          ngay bây giờ
        </Link>
      </h1>
    </section>
  );
}
