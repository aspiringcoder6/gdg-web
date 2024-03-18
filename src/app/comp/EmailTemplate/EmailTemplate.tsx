import { ContactFormValues } from "../ContactForm/ContactForm";
import { Body, Html, Img, Tailwind } from "@react-email/components";

export default function EmailTemplate({
  reportHome,
  client,
}: {
  reportHome: boolean;
  client: ContactFormValues;
}) {
  const curr_year = new Date().getFullYear();

  return (
    <Html>
      <Tailwind>
        <Body>
          <main className="max-w-[1200px] mx-auto">
            <Img
              src="https://gdsc-web-temp.vercel.app/background.png"
              alt="GDSC-HUST"
              className="rounded-t-xl bg-blue-100"
            />
            <Img
              src="https://gdsc-web-temp.vercel.app/logo.png"
              alt="GDSC-HUST"
              className="mt-10"
            />
            {reportHome ? (
              <ContactReport client={client} />
            ) : (
              <ThankYouEmail name={client.name} />
            )}
            <hr className="mt-20 border-t-blue-400" />
            <article className="mt-4 text-center text-neutral-600">
              <h2 className="my-2">
                Đây là email được gửi tự động, vui lòng không trả lời lại email
                này.
              </h2>
              <div className="text-center">
                <p>
                  Copyright © {curr_year}
                  <span className="font-semibold text-red-600"> GDSC-HUST</span>
                  . All Rights Reserved.
                </p>
              </div>
            </article>
          </main>
        </Body>
      </Tailwind>
    </Html>
  );
}

const ThankYouEmail = ({ name }: { name: string }) => (
  <>
    <h1 className="mt-6 text-[2rem] font-semibold text-blue-700 flex items-center">
      Phản hồi đã được gửi
    </h1>
    <section className="py-6">
      <article className="text-wrap whitespace-pre-line">
        <p className="text-2xl py-2 pr-20 font-semibold text-neutral-700">
          Xin chảo, {name}
        </p>
        <p className="text-xl pt-2 pr-20">
          Cảm ơn bạn đã gửi phản hồi tới cho{" "}
          <span className="text-blue-600 font-semibold">GDSC-HUST</span>. Chúng
          tôi sẽ phản hồi lại tới bạn sớm nhất có thể.
        </p>
        <p className="text-xl pt-2 pr-20">
          Nếu bạn cần hỗ trợ thêm, vui lòng liên hệ với chúng tôi qua số{" "}
          <span className="text-blue-600 font-semibold">037 838 3131</span> hoặc
          email{" "}
          <span className="text-blue-600 font-semibold">
            dsc.hust.2020@gmail.com
          </span>
        </p>
      </article>
    </section>
  </>
);

const ContactReport = ({ client }: { client: ContactFormValues }) => {
  const header = client.header.length > 0 ? client.header : "No title";
  const reportTime = new Date().toString();

  return (
    <>
      <h1 className="mt-6 text-[2rem] font-semibold text-blue-700">
        Tin nhắn mới từ {client.name}
      </h1>
      <section className="flex py-6">
        <article className="max-w-[450px] border-r-2 border-r-blue-400 pr-28 text-wrap whitespace-pre-line">
          <h2 className="text-2xl italic font-semibold text-neutral-600">
            Thông tin người gửi
          </h2>
          <p className="mt-4 text-xl">Email: {client.email}</p>
          <p className="mt-3 text-xl">Tên người gửi: {client.name}</p>
          <p className="mt-3 text-xl leading-7">Thời gian gửi: {reportTime}</p>
        </article>
        <article className="pl-10 grow max-w-[750px] text-wrap whitespace-pre-line">
          <h2 className="text-2xl italic font-semibold text-neutral-600">
            Nội dung tin nhắn
          </h2>
          <p className="mt-4 text-xl">Tiêu đề: {header}</p>
          <p className="mt-3 text-xl">
            Nội dung:
            <span className="block mt-2 text-lg text-neutral-800">
              {client.message}
            </span>
          </p>
        </article>
      </section>
    </>
  );
};
