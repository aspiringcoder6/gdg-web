"use client";

import "./Gallery.scss";
import { GalleryItemProps, gallery_items } from "@/data/gallery";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Gallery() {
  return (
    <article className="gallery">
      {gallery_items.map((item: GalleryItemProps) => (
        <figure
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
