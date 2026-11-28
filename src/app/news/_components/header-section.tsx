"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Newspaper } from "lucide-react";
import { useNavigationLoader } from "@/components/app-layout/navigation-loader";

export default function HeaderSection() {
  const pathname = usePathname();
  const { startLoading } = useNavigationLoader();

  return (
    <>
      <Link
        href="/"
        onClick={() => {
          if (pathname != "/") {
            startLoading();
          }
        }}
        className="font-outfit text-dark-greenblue hover:text-dark-orange mb-2 inline-flex w-fit items-center gap-2 font-medium transition-colors"
      >
        <ArrowLeft className="size-4" />
        Kembali ke Beranda
      </Link>

      <div className="mt-6 flex flex-col gap-4">
        <span className="font-outfit text-dark-orange flex items-center gap-2 font-semibold">
          <Newspaper />
          BERITA & KEGIATAN SEKOLAH
        </span>

        <h2 className="font-bricolage text-dark-greenblue text-4xl font-bold">
          Kabar Terbaru Fathul Baari
        </h2>

        <p className="text-text font-outfit font-normal">
          Prestasi, kegiatan, dan pengumuman terkini dari santri dan keluarga
          besar FABIS.
        </p>
      </div>
    </>
  );
}
