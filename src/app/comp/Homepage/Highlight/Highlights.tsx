import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPeopleRoof,
  faMicrochip,
  faCalendarDays,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function Highlights() {
  return (
    <section className="grid md:grid-cols-2 lg:grid-cols-4 px-6 lg:mx-40 gap-8 mt-20">
      <article
        className="bg-slate-50 text-xl p-8 rounded-2xl shadow-md bg-opacity-90"
        data-aos="zoom-in-right"
      >
        <FontAwesomeIcon
          icon={faPeopleRoof}
          className="text-red-600 text-5xl mb-4"
        />
        <h1 className="font-bold text-gray-500 mb-1 text-2xl">Community</h1>
        <p className="text-lg">
          Chia sẻ công nghệ trong cộng đồng sinh viên HUST
        </p>
      </article>
      <article
        className="bg-slate-50 text-xl p-8 rounded-2xl shadow-md bg-opacity-90"
        data-aos="zoom-in"
      >
        <FontAwesomeIcon
          icon={faCalendarDays}
          className="text-green-600 text-5xl mb-4"
        />
        <h1 className="font-bold text-gray-500 mb-1 text-2xl">Events</h1>
        <p className="text-lg">
          Tổ chức các buổi workshop, hackathon cho sinh viên
        </p>
      </article>
      <article
        className="bg-slate-50 text-xl p-8 rounded-2xl shadow-md bg-opacity-90"
        data-aos="zoom-in"
      >
        <FontAwesomeIcon
          icon={faMicrochip}
          className="text-yellow-500 text-5xl mb-4"
        />
        <h1 className="font-bold text-gray-500 mb-1 text-2xl">Technology</h1>
        <p className="text-lg">Tiếp thu sự tiến bộ công nghệ</p>
      </article>
      <article
        className="bg-slate-50 text-xl p-8 rounded-2xl shadow-md bg-opacity-90"
        data-aos="zoom-in-down"
      >
        <FontAwesomeIcon
          icon={faHandshake}
          className="text-blue-600 text-5xl mb-4"
        />
        <h1 className="font-bold text-gray-500 mb-1 text-2xl">Activities</h1>
        <p className="text-lg">
          Tổ chức các hoạt động vui chơi, gắn bó trong câu lạc bộ
        </p>
      </article>
    </section>
  );
}
