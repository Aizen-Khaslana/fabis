import Link from "next/link";
import { Newspaper, ArrowUpRight, Calendar } from "lucide-react";

import Image from "next/image";

interface SchoolInfoItems {
  id: string;
  coverImage: string;
  title: string;
  teaser: string;
  createdAt: Date;
}

interface NewsSectionProps {
  news: SchoolInfoItems[];
}

export default function NewsSection({ news }: NewsSectionProps) {
  return (
    <section
      id="news"
      className="flex min-h-[50vh] flex-col gap-4 px-18 py-40 max-md:px-7 max-md:py-30"
    >
      <div className="flex h-full w-full items-end justify-between gap-10 max-lg:flex-col max-lg:items-start">
        <div className="flex flex-col gap-4">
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

        <div className="flex">
          <div className="flex h-fit w-fit gap-3 max-md:flex-col max-md:gap-2">
            <Link
              href="/news"
              className="font-bricolage bg-dark-greenblue hover:bg-greenblue flex cursor-pointer items-center gap-3 rounded-xl px-8 py-2.5 text-lg text-white shadow-inner shadow-white/60 transition-all duration-200 max-md:text-sm"
            >
              Lihat Semua Berita
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      {news.length === 0 ? (
        <div className="flex flex-col items-center justify-center space-y-3 pt-12 text-center text-slate-500">
          <div className="text-greenblue rounded-full bg-slate-100 p-4">
            <Newspaper className="h-10 w-10" />
          </div>
          <p className="text-base font-medium">
            Belum ada berita terbaru dari FABIS, ditunggu updatenya yaa!
          </p>
        </div>
      ) : (
        <div className="mt-2 grid w-full grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {news.map((item) => (
            <Link
              href={`/news/${item.id}`}
              key={item.id}
              className="group relative flex min-h-80 min-w-full cursor-pointer flex-col justify-end gap-1 overflow-hidden rounded-2xl shadow-[inset_0_0_15px_rgba(255,255,255,0.8)] shadow-white/60"
            >
              <Image
                src={item.coverImage}
                fill
                alt={item.title}
                className="-z-10 object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="bg-greenblue group-hover:bg-dark-greenblue flex h-44 flex-col justify-between gap-2 p-4 shadow-[inset_0_0_15px_rgba(255,255,255,0.8)] shadow-white/50 transition-all duration-200">
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-md font-bricolage line-clamp-2 font-semibold text-white">
                    {item.title}
                  </h4>
                  <span className="line-clamp-2 text-sm font-light text-white">
                    {item.teaser}
                  </span>
                </div>
                <span className="flex w-full items-center justify-end gap-1 text-end text-xs font-light text-white">
                  <Calendar className="size-4" />
                  {item.createdAt.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
