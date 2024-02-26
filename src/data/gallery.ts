import { StaticImageData } from "next/image";

import grp_2 from "@/assets/image/grp2.jpg";
import test from "@/assets/image/test.jpg";
import grp_3 from "@/assets/image/grp3.jpg";
import grp_4 from "@/assets/image/grp_4.jpg";
import test_3 from "@/assets/image/test_3.jpg";
import test_4 from "@/assets/image/test_4.jpg";
import test_5 from "@/assets/image/test_5.jpg";
import test_6 from "@/assets/image/test_6.jpg";
import test_7 from "@/assets/image/test_7.jpg";
import test_8 from "@/assets/image/test_8.jpg";
import test_9 from "@/assets/image/test_9.jpg";

export interface GalleryItemProps {
  src: StaticImageData;
  alt: string;
  className?: { box?: string; image?: string };
  width: number;
  style_aos?: string;
}

export const gallery_items: GalleryItemProps[] = [
  {
    src: test_7,
    alt: "test_7",
    width: 250,
    style_aos: "fade-up-right",
  },
  {
    src: grp_2,
    alt: "grp_2",
    width: 525,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "zoom-in-up",
  },
  {
    src: test_3,
    alt: "test_3",
    width: 250,
    style_aos: "fade-up-left",
  },
  {
    src: test_4,
    alt: "test_4",
    width: 250,
    style_aos: "zoom-out-up",
  },
  {
    src: test_5,
    alt: "test_5",
    width: 250,
    style_aos: "fade-right",
  },
  {
    src: test_6,
    alt: "test_6",
    width: 250,
    style_aos: "flip-left",
  },
  {
    src: test,
    alt: "test",
    width: 250,
    style_aos: "zoom-out-down",
  },
  {
    src: test_8,
    alt: "test_8",
    width: 250,
    style_aos: "fade-left",
  },
  {
    src: grp_3,
    alt: "grp_3",
    width: 525,
    className: { box: "col-span-2", image: "h-full" },
    style_aos: "flip-up",
  },
  {
    src: test_9,
    alt: "test_9",
    width: 250,
    style_aos: "zoom-in-left",
  },
];
