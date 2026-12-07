import type React from "react";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap } from "lucide-react";

interface HighlightItems {
  label: string;
  icon: React.ReactNode;
}

interface HeroDataItems {
  id: string;
  ppdbYear: string;
  description: string;
  heroImage: string;
}

interface HeroSectionProps {
  highlights: HighlightItems[];
  heroData?: HeroDataItems | null;
}

export default function HeroSection({
  highlights,
  heroData,
}: HeroSectionProps) {
  console.log(heroData?.heroImage);

  return (
    <section className="flex items-center justify-center gap-10 px-18 pt-32 pb-16 max-md:flex-col max-md:px-7 max-md:pt-24 max-md:pb-10 min-h-screen">
      <div className="flex flex-6 flex-col gap-7 max-md:gap-6">
        <span className="text-dark-orange border-dark-orange w-fit rounded-full border px-3 py-1.5 font-medium">
          {heroData?.ppdbYear ?? "PPDB Telah Dibuka!"}
        </span>
        <h1 className="font-bricolage text-dark-greenblue text-7xl font-bold max-md:text-6xl">
          Fathul Baari <br /> Islamic School
        </h1>
        <p className="text-text text-lg">
          {heroData?.description ?? "Fathul Baari Islamic School hadir untuk membentuk generasi berakhlak mulia, berilmu, dan berprestasi melalui pendidikan berkualitas yang berlandaskan nilai-nilai Islam serta mendukung potensi setiap peserta didik."}
        </p>

        <div className="flex w-fit gap-6 max-md:flex-col max-md:gap-2">
          <Link
            href="#ppdb"
            className="font-bricolage bg-dark-greenblue hover:bg-greenblue flex cursor-pointer items-center gap-3 rounded-[999] px-8 py-3.5 text-xl text-white shadow-inner shadow-white/60 inset-shadow-red-100 transition-all duration-200 max-md:text-sm"
          >
            <GraduationCap />
            Daftar Sekarang
          </Link>
        </div>

        <div className="flex gap-4 max-md:flex-col">
          {highlights.map((item) => (
            <span
              key={item.label}
              className="text-text flex items-center gap-1.5 text-[13px]"
            >
              {item.icon}
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex-6 aspect-4/3 w-full overflow-hidden rounded-3xl">
        <Image
          src={heroData?.heroImage ?? "/hero.png"}
          fill
          alt="Fabis Image"
          className="object-cover"
        />
      </div>
    </section>
  );
}
