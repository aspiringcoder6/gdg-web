import { StaticImageData } from "next/image";

import grp_2 from "@/assets/image/grp2.jpg";
import test from "@/assets/image/test.jpg";
import grp_3 from "@/assets/image/grp3.jpg";
import grp_4 from "@/assets/image/grp4.jpg";
import grp_5 from "@/assets/image/grp5.jpg";
import grp_6 from "@/assets/image/grp6.jpg";
import test_3 from "@/assets/image/test_3.jpg";
import test_4 from "@/assets/image/test_4.jpg";
import test_5 from "@/assets/image/test_5.jpg";
import test_6 from "@/assets/image/test_6.jpg";
import test_8 from "@/assets/image/test_8.jpg";
import test_9 from "@/assets/image/test_9.jpg";
import test_8_5 from "@/assets/image/test_8-5.jpg";
import test_11 from "@/assets/image/test_11.jpg";
import test_12 from "@/assets/image/test_12.jpg";
import test_13 from "@/assets/image/test_13.jpg";

export interface GalleryItemProps {
  src: StaticImageData;
  alt: string;
  className?: { box?: string; image?: string };
  width: number;
  style_aos?: string;
}

const portrait_img_w = {
  desktop: 200,
  mobile: 160,
};

const group_img_w = {
  desktop: portrait_img_w.desktop * 2 + 12,
  mobile: portrait_img_w.mobile * 2 + 12,
};

export const gallery_items: GalleryItemProps[] = [
  {
    src: test,
    alt: "test",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-lg:w-[170px] phone-l:max-md:w-[180px]",
    },
    style_aos: "fade-up-right",
  },
  {
    src: grp_5,
    alt: "grp_5",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 max-md:hidden`,
      image: "md:max-lg:w-[352px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: test_8,
    alt: "test_8",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-lg:w-[170px] phone-l:max-md:w-[180px]",
    },
    style_aos: "fade-down",
  },
  {
    src: test_8_5,
    alt: "test_8.5",
    width: portrait_img_w.desktop,
    className: { box: `max-lg:hidden` },
    style_aos: "flip-left",
  },

  {
    src: grp_2,
    alt: "grp_2",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-lg:w-[352px] phone-l:max-md:w-[372px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: grp_4,
    alt: "grp_4",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-lg:w-[352px] phone-l:max-md:w-[372px]",
    },
    style_aos: "zoom-in-up",
  },
  {
    src: test_9,
    alt: "test_9",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-lg:w-[170px] phone-l:max-md:w-[180px]",
    },
    style_aos: "zoom-in-right",
  },
  {
    src: test_4,
    alt: "test_4",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-lg:w-[170px] phone-l:max-md:w-[180px]",
    },
    style_aos: "zoom-out-up",
  },
  {
    src: grp_6,
    alt: "grp_6",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 md:max-lg:hidden`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-lg:w-[352px] phone-l:max-md:w-[372px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: test_13,
    alt: "test_13",
    width: portrait_img_w.desktop,
    className: { box: `max-md:hidden`, image: "md:max-lg:w-[170px]" },
    style_aos: "zoom-out-down",
  },

  {
    src: test_5,
    alt: "test_5",
    width: portrait_img_w.desktop,
    className: { box: `max-md:hidden`, image: "md:max-lg:w-[170px]" },
    style_aos: "fade-right",
  },
  {
    src: test_11,
    alt: "test_11",
    width: portrait_img_w.desktop,
    className: { box: `max-lg:hidden` },
    style_aos: "fade-up-left",
  },
  {
    src: grp_3,
    alt: "grp_3",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 max-md:hidden`,
      image: "md:max-lg:w-[352px]",
    },
    style_aos: "flip-up",
  },
  {
    src: test_3,
    alt: "test_3",
    width: portrait_img_w.desktop,
    className: { box: `max-md:hidden`, image: "md:max-lg:w-[170px]" },
    style_aos: "fade-up-left",
  },
  {
    src: test_6,
    alt: "test_6",
    width: portrait_img_w.desktop,
    className: { box: `max-lg:hidden` },
    style_aos: "flip-left",
  },
  {
    src: test_12,
    alt: "test_12",
    width: portrait_img_w.desktop,
    className: { box: `max-md:hidden`, image: "md:max-lg:w-[170px]" },
    style_aos: "zoom-out-up",
  },
];
