"use client";

import "./Gallery.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { GalleryItemProps, gallery_items } from "@/data/gallery";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Gallery() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <article className="gallery">
      {gallery_items.map((item: GalleryItemProps) => (
        <figure
          data-aos={item.style_aos}
          data-aos-duration="20"
          data-aos-anchor-placement="center-bottom"
          className={cn("gallery-item", item.className?.box)}
          key={item.alt}>
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            className={cn("mx-auto rounded-2xl", item.className?.image)}
          />
        </figure>
      ))}
    </article>
  );
}
