import type React from "react";
import {
  ArchiveX,
  BookOpen,
  CircleStar,
  Compass,
  HeartHandshake,
  Award,
  ShieldCheck
} from "lucide-react";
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

const profilePillars = [
  {
    icon: Compass,
    iconBg: "bg-[#006384]/15 text-[#006384]",
    title: "Tauhid",
    desc: "Menguatkan pondasi iman, aqidah, dan ibadah berdasarkan Al-Qur'an dan As-Sunnah sesuai pemahaman salafush shalih.",
  },
  {
    icon: BookOpen,
    iconBg: "bg-[#006384]/15 text-[#006384]",
    title: "Al-Qur'an",
    desc: "Menumbuhkan kecintaan terhadap Al-Qur'an melalui pembelajaran tahsin dan talaqqi, bacaan yang baik, serta target hafalan minimal dua juz mutqin.",
  },
  {
    icon: HeartHandshake,
    iconBg: "bg-[#8C4B00]/15 text-[#8C4B00]",
    title: "Akhlak",
    desc: "Membentuk kebiasaan beribadah dan berakhlak sesuai sunnah Rasulullah ﷺ, serta menanamkan nilai-nilai akhlak melalui hafalan 30 hadits pilihan.",
  },
  {
    icon: Award,
    iconBg: "bg-sky-400/30 text-sky-700",
    title: "Kepemimpinan",
    desc: "Mengembangkan jiwa kepemimpinan, tanggung jawab, dan keterampilan abad ke-21 melalui pembelajaran berpikir kritis, kreativitas, kolaborasi, dan komunikasi.",
  },
];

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

      <div className="mt-8 grid w-full grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
        {profilePillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col items-start gap-3 rounded-2xl border border-dark-greenblue/20 bg-dark-greenblue/20 p-6"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-bricolage text-dark-greenblue text-lg font-bold">
                {item.title}
              </h3>
              <p className="font-outfit text-text text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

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
