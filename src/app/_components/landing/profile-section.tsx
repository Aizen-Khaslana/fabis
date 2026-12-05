import type React from "react";
import { ArchiveX, CircleStar } from "lucide-react";
import Image from "next/image";

export interface SchoolInfoItems {
  image: string;
  name: string;
  desc: string;
}

interface ProfileSectionProps {
  facilitiesDesc?: string;
  schoolFacilities: SchoolInfoItems[];
}

export default function ProfileSection({
  facilitiesDesc = "Dirancang untuk menunjang kenyamanan belajar, ibadah, dan tumbuh kembang fisik santri",
  schoolFacilities,
}: ProfileSectionProps) {
  return (
    <section
      id="tentang-kami"
      className="flex w-full scroll-mt-24 flex-col items-center justify-center gap-4 px-18 py-12 max-md:px-7 max-md:py-8"
    >
      <span className="font-outfit text-dark-orange flex w-full items-center justify-center gap-2 font-semibold">
        <CircleStar />
        Profil Lembaga & Fasilitas Sekolah
      </span>

      <h2 className="font-bricolage text-dark-greenblue max-w-200 text-center text-4xl font-bold">
        Menjadi Lembaga Pendidikan Islam Teladan Berlandaskan Sunnah & Prestasi
        Sains
      </h2>

      <p className="text-text font-outfit max-w-210 text-center font-normal">
        Fathul Baari Islamic School (FABIS) adalah lembaga pendidikan jenjang
        SMP di bawah naungan Yayasan Fathul Baari Ishlahul Ummah, yang
        berkomitmen mencetak generasi muda bertakwa, berakhlak mulia, dan unggul
        dalam akademik.
      </p>

      <div className="mt-10 flex w-full flex-col items-start justify-start gap-3">
        <h3 className="font-bricolage text-dark-greenblue max-w-200 text-center text-4xl font-bold">
          Fasilitas Unggulan
        </h3>
        <p>
          {facilitiesDesc == "" || null ? "Dirancang untuk menunjang kenyamanan belajar, ibadah, dan tumbuh kembang fisik santri" : facilitiesDesc}
        </p>
        {schoolFacilities.length === 0 ? (
          <div className="flex flex-col items-center justify-center space-y-3 pt-12 text-center text-slate-500 w-full">
            <div className="text-greenblue rounded-full bg-slate-100 p-4">
              <ArchiveX className="h-10 w-10" />
            </div>
            <p className="text-base font-medium">
              Belum ada data fasilitas terbaru, ditunggu updatenya yaa!
            </p>
          </div>
        ) : (
          <div className="mt-2 grid w-full grid-cols-3 gap-3 max-lg:grid-cols-2 max-md:grid-cols-1">
            {schoolFacilities.map((item) => (
              <div
                key={item.name}
                className="relative flex min-h-60 min-w-full flex-col justify-end overflow-hidden rounded-2xl p-5"
              >
                <Image
                  src={item.image}
                  fill
                  alt={item.name}
                  className="-z-10 object-cover"
                />

                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

                <h4 className="font-bricolage text-xl font-semibold text-white">
                  {item.name}
                </h4>
                <span className="text-md font-light text-white">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
