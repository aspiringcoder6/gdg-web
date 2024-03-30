import { StaticImageData } from "next/image";

import grp_2 from "@/assets/images/gallery/grp2.jpg";
import grp_3 from "@/assets/images/gallery/grp3.jpg";
import grp_4 from "@/assets/images/gallery/grp4.jpg";
import grp_5 from "@/assets/images/gallery/grp5.jpg";
import grp_6 from "@/assets/images/gallery/grp6.jpg";

import test from "@/assets/images/gallery/test.jpg";
import test_3 from "@/assets/images/gallery/test_3.jpg";
import test_4 from "@/assets/images/gallery/test_4.jpg";
import test_5 from "@/assets/images/gallery/test_11.jpg";
import test_6 from "@/assets/images/gallery/test_6.jpg";
import test_8 from "@/assets/images/gallery/test_8.jpg";
import test_9 from "@/assets/images/gallery/test_9.jpg";
import test_8_5 from "@/assets/images/gallery/test_8-5.jpg";
import test_11 from "@/assets/images/gallery/test_12.jpg";
import test_12 from "@/assets/images/gallery/hai.png";
import test_13 from "@/assets/images/gallery/vu.jpg";
import test_14 from "@/assets/images/gallery/join_us.jpg";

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
        "phone-s:max-md:w-40 phone-m:max-[1200px]:w-[170px] phone-l:max-md:w-[180px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "fade-up-right",
  },
  {
    src: grp_5,
    alt: "grp_5",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 max-md:hidden`,
      image:
        "md:max-[1200px]:w-[352px] xl:max-2xl:w-[372px] min-[1200px]:max-xl:w-[332px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: test_8,
    alt: "test_8",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 phone-l:max-md:w-[180px] xl:max-2xl:w-[180px]",
    },
    style_aos: "fade-down",
  },
  {
    src: test_8_5,
    alt: "test_8.5",
    width: portrait_img_w.desktop,
    className: {
      box: `max-lg:hidden`,
      image:
        "max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "flip-left",
  },

  {
    src: grp_2,
    alt: "grp_2",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-[1200px]:w-[352px] phone-l:max-md:w-[372px] xl:max-2xl:w-[372px] min-[1200px]:max-xl:w-[332px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: grp_4,
    alt: "grp_4",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 lg:max-[1200px]:hidden`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-[1200px]:w-[352px] phone-l:max-md:w-[372px] xl:max-2xl:w-[372px] min-[1200px]:max-xl:w-[332px]",
    },
    style_aos: "zoom-in-up",
  },
  {
    src: test_9,
    alt: "test_9",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 phone-l:max-md:w-[180px] xl:max-2xl:w-[180px]",
    },
    style_aos: "zoom-out-up",
  },
  {
    src: test_4,
    alt: "test_4",
    width: portrait_img_w.desktop,
    className: {
      image:
        "phone-s:max-md:w-40 phone-m:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 phone-l:max-md:w-[180px] xl:max-2xl:w-[180px]",
    },
    style_aos: "zoom-in-down",
  },
  {
    src: grp_6,
    alt: "grp_6",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 md:max-[1200px]:hidden`,
      image:
        "phone-s:max-md:w-[332px] phone-m:max-[1200px]:w-[352px] phone-l:max-md:w-[372px] xl:max-2xl:w-[372px] min-[1200px]:max-xl:w-[332px]",
    },
    style_aos: "zoom-in-up",
  },

  {
    src: test_13,
    alt: "test_13",
    width: portrait_img_w.desktop,
    className: {
      box: `max-lg:hidden`,
      image:
        "max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "zoom-out-down",
  },

  {
    src: test_5,
    alt: "test_5",
    width: portrait_img_w.desktop,
    className: {
      box: `max-md:hidden`,
      image:
        "md:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "fade-right",
  },
  {
    src: test_11,
    alt: "test_11",
    width: portrait_img_w.desktop,
    className: {
      box: `max-md:hidden`,
      image:
        "md:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "fade-up-right",
  },
  {
    src: test_3,
    alt: "test_3",
    width: portrait_img_w.desktop,
    className: {
      box: `max-md:hidden lg:hidden`,
      image: "md:max-lg:w-[170px]",
    },
    style_aos: "fade-up-left",
  },
  {
    src: grp_3,
    alt: "grp_3",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 max-md:hidden`,
      image:
        "md:max-[1200px]:w-[352px] min-[1200px]:max-xl:w-[332px] xl:max-2xl:w-[372px]",
    },
    style_aos: "flip-up",
  },
  {
    src: test_3,
    alt: "test_3",
    width: portrait_img_w.desktop,
    className: {
      box: `hidden lg:max-[1200px]:block`,
      image: "max-xl:w-[170px]",
    },
    style_aos: "fade-up",
  },
  {
    src: test_6,
    alt: "test_6",
    width: portrait_img_w.desktop,
    className: {
      box: `max-lg:hidden`,
      image:
        "max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "flip-left",
  },
  {
    src: grp_4,
    alt: "grp_4",
    width: group_img_w.desktop,
    className: {
      box: `col-span-2 hidden lg:max-[1200px]:block`,
      image: "max-xl:w-[352px]",
    },
    style_aos: "zoom-in-up",
  },
  {
    src: test_14,
    alt: "test_14",
    width: portrait_img_w.desktop,
    className: {
      box: `hidden md:block`,
      image:
        "md:max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "zoom-out-up",
  },
  {
    src: test_12,
    alt: "test_12",
    width: portrait_img_w.desktop,
    className: {
      box: `max-lg:hidden`,
      image:
        "max-[1200px]:w-[170px] min-[1200px]:max-xl:w-40 xl:max-2xl:w-[180px]",
    },
    style_aos: "zoom-out-up",
  },
];
