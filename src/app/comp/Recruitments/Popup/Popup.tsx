"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import popup_img from "@/assets/images/banners/popup_gen4.jpg";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Popup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const trigger = setTimeout(() => {
      setOpen(true);
    }, 750);

    return () => clearTimeout(trigger);
  }, []);

  return (
    <Dialog open={open}>
      <DialogContent
        className="max-md:w-[90%] p-1.5 rounded-xl sm:rounded-xl"
        slot="hidden">
        <DialogTitle className="hidden">Tuyển thành viên GEN 4</DialogTitle>
        <Button
          className="bg-transparent absolute left-4 top-4 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-transparent hover:bg-transparent"
          onClick={() => setOpen(false)}></Button>
        <Image
          src={popup_img}
          alt="Recruit Popup Image"
          className="rounded-lg"
        />
        <Button
          className="rounded-2xl mx-2 bg-blue-500 font-bold -mt-2 mb-3 text-lg py-6 shadow-lg hover:bg-stone-100 hover:text-blue-500"
          asChild>
          <Link
            href="https://www.facebook.com/gdsc.hust/posts/pfbid026jRSsaGi7deYbfcNXrG89ME6gptoVozq2PMjKRFwV9nRjrTSTViWBMaJZMVnRTxHl?rdid=AkjTuQRvh97c4BDm"
            target="_blank">
            APPLY NOW
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
          </Link>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
