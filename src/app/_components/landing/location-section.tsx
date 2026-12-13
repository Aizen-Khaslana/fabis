import type React from "react";
import { MapPinned, ExternalLink, Navigation } from "lucide-react";

export interface SchoolInfoItems {
  icon: React.ReactNode;
  label: string;
  desc: string;
  desc2?: string;
}

interface LocationSectionProps {
  schoolInfo: SchoolInfoItems[];
}

export default function LocationSection({
  schoolInfo,
}: LocationSectionProps) {
  const MAP_EMBED_URL = "https://maps.google.com/maps?q=-6.8853493,107.5911829&z=17&output=embed";

  return (
    <section id="location" className="flex scroll-mt-24 flex-col gap-4 px-18 pt-12 pb-20 max-md:px-7 max-md:pt-8 max-md:pb-12">
      <span className="font-outfit text-dark-orange flex items-center gap-2 font-semibold">
        <MapPinned />
        AYO KUNJUNGI KAMI DI FATHUL BAARI ISLAMIC SCHOOL
      </span>

      <h2 className="font-bricolage text-dark-greenblue text-4xl font-bold">
        Lokasi Sekolah FABIS
      </h2>

      <p className="text-text font-outfit font-normal">
        Kami menyambut kehadiran Ayah/Bunda untuk melihat langsung suasana
        pembelajaran, sarana mahad, dan berdiskusi dengan tim akademik kami.
      </p>

      <div className="relative h-95 w-full overflow-hidden rounded-2xl shadow-sm border border-zinc-100 my-2">
        <iframe
          src={MAP_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi Sekolah FABIS"
          className="h-full w-full z-0"
        />

        <div className="font-outfit absolute top-3 left-3 z-10 flex max-w-65 flex-col gap-2 rounded-xl border border-zinc-100 bg-white p-4 shadow-md sm:top-4 sm:left-4 sm:max-w-77.5">
          <h3 className="font-bricolage text-sm font-bold text-zinc-900 sm:text-base">
            Fathul Baari Islamic School
          </h3>
          <p className="text-xs leading-relaxed text-zinc-600">
            Jl. Cipedes Tengah No. 98, Cipedes, Sukajadi, Kota Bandung, Jawa Barat.
          </p>
          <div className="mt-1 flex items-center gap-2">
            <a
              href="https://maps.google.com/?q=-6.8853493,107.5911829"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1a73e8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1557b0]"
            >
              <ExternalLink className="size-3.5" />
              Buka di Maps
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-6.8853493,107.5911829"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Petunjuk arah ke Fathul Baari Islamic School"
              className="inline-flex size-8 items-center justify-center rounded-full bg-zinc-100 text-[#1a73e8] transition-colors hover:bg-zinc-200"
            >
              <Navigation className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex w-full gap-3 max-sm:flex-col">
        {schoolInfo.map((item) => (
          <div
            key={item.label}
            className="flex w-full flex-col gap-2 rounded-xl bg-white px-6 py-6 shadow-sm"
          >
            {item.icon}
            <h4 className="font-bricolage text-text text-lg font-semibold">
              {item.label}
            </h4>
            <div className="flex flex-col">
              <p className="font-outfit text-text font-normal">{item.desc}</p>
              {item.desc2 && (
                <p className="font-outfit text-text font-normal">{item.desc2}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
