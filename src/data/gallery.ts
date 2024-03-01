import { StaticImageData } from "next/image";

import grp_2 from "@/assets/image/grp2.jpg";
import test from "@/assets/image/test.jpg";
import grp_3 from "@/assets/image/grp3.jpg";
import grp_4 from "@/assets/image/grp_4.jpg";
import grp_5 from "@/assets/image/grp5.jpg";
import grp_6 from "@/assets/image/grp6.jpg";
import test_3 from "@/assets/image/test_3.jpg";
import test_4 from "@/assets/image/test_4.jpg";
import test_5 from "@/assets/image/test_5.jpg";
import test_6 from "@/assets/image/test_6.jpg";
import test_7 from "@/assets/image/test_7.jpg";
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

export const gallery_items: GalleryItemProps[] = [
  {
    src: test,
    alt: "test",
    width: 200,
    style_aos: "fade-up-right",
  },
  {
    src: grp_5,
    alt: "grp_5",
    width: 415,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "zoom-in-up",
  },

  {
    src: test_8,
    alt: "test_8",
    width: 200,
    style_aos: "fade-left",
  },
  {
    src: test_8_5,
    alt: "test_8.5",
    width: 200,
    style_aos: "flip-left",
  },

  {
    src: grp_2,
    alt: "grp_2",
    width: 415,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "zoom-in-up",
  },

  {
    src: grp_4,
    alt: "grp_4",
    width: 415,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "zoom-in-up",
  },
  {
    src: test_9,
    alt: "test_9",
    width: 200,
    style_aos: "zoom-in-left",
  },

  {
    src: test_13,
    alt: "test_13",
    width: 200,
    style_aos: "zoom-out-down",
  },
  {
    src: grp_6,
    alt: "grp_6",
    width: 415,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "zoom-in-up",
  },
  {
    src: test_3,
    alt: "test_3",
    width: 200,
    style_aos: "fade-up-left",
  },

  {
    src: test_5,
    alt: "test_5",
    width: 200,
    style_aos: "fade-right",
  },
  {
    src: test_11,
    alt: "test_11",
    width: 200,
    style_aos: "fade-up-left",
  },
  {
    src: grp_3,
    alt: "grp_3",
    width: 415,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "flip-up",
  },
  {
    src: test_4,
    alt: "test_4",
    width: 200,
    style_aos: "zoom-out-up",
  },
  {
    src: test_6,
    alt: "test_6",
    width: 200,
    style_aos: "flip-left",
  },
  {
    src: test_12,
    alt: "test_12",
    width: 200,
    style_aos: "zoom-out-up",
  },
];
