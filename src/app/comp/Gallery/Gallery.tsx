"use client";

import { motion, AnimationProps, ViewportProps } from "framer-motion";
import "./Gallery.scss";
import Image, { StaticImageData } from "next/image";
import test from "@/assets/image/test.jpg";
import grp_2 from "@/assets/image/grp2.jpg";
import grp_3 from "@/assets/image/grp3.jpg";
import test_2 from "@/assets/image/test_2.jpg";
import test_3 from "@/assets/image/test_3.jpg";
import test_4 from "@/assets/image/test_4.jpg";
import test_5 from "@/assets/image/test_5.jpg";
import test_6 from "@/assets/image/test_6.jpg";
import test_7 from "@/assets/image/test_7.jpg";
import test_8 from "@/assets/image/test_8.jpg";
import test_9 from "@/assets/image/test_9.jpg";
import { cn } from "@/lib/utils";

interface GalleryItemProps {
  src: StaticImageData;
  alt: string;
  className?: { box?: string; image?: string };
  width: number;
  initialStyle?: AnimationProps["initial"];
  inView?: ViewportProps["whileInView"];
}

const DisplayImage = (props: GalleryItemProps) => {
  return (
    <motion.div
      className={cn("gallery-item", props.className?.box)}
      initial={props.initialStyle}
      whileInView={props.inView}
      transition={{ duration: 0.15, ease: "easeInOut" }}
      viewport={{ amount: "all" }}>
      <Image
        src={props.src}
        alt={props.alt}
        width={props.width}
        className={cn("mx-auto rounded-2xl", props.className?.image)}
      />
    </motion.div>
  );
};

export default function Gallery() {
  return (
    <article className="gallery">
      <DisplayImage
        src={test_7}
        className={{ box: "" }}
        alt="test"
        width={250}
        initialStyle={{ opacity: 0, y: -100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={test_2}
        alt="test"
        className={{ box: "col-span-2", image: "h-full" }}
        width={525}
        initialStyle={{ opacity: 0, scale: 0 }}
        inView={{ opacity: 1, scale: 1 }}
      />
      <DisplayImage
        src={test}
        alt="test"
        className={{ box: "" }}
        width={250}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={grp_3}
        alt="test"
        className={{ box: "col-span-2", image: "h-full" }}
        width={525}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={test_3}
        alt="test"
        className={{ box: "" }}
        width={250}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={test_4}
        alt="test"
        className={{ box: "" }}
        width={250}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />

      <DisplayImage
        src={grp_2}
        alt="test"
        className={{ box: "col-span-2", image: "h-full" }}
        width={525}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={test_8}
        alt="test"
        className={{}}
        width={250}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
      <DisplayImage
        src={test_9}
        alt="test"
        className={{}}
        width={250}
        initialStyle={{ opacity: 0, y: 100 }}
        inView={{ opacity: 1, y: 0 }}
      />
    </article>
  );
}
