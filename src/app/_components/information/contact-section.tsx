"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigationLoader } from "@/components/app-layout/navigation-loader";
import { Button } from "@/components/ui/button";

export interface ContactData {
  id?: string;
  instagramUrl: string;
  facebookUrl: string;
  whatsappContactUrl: string;
  operationalDays: string;
  operationalHours: string;
  officePhone: string;
  officeWhatsapp: string;
  officialEmail: string;
  ppdbEmail: string;
  address: string;
  mapEmbedUrl: string;
}

export default function ContactSection({
  initialData,
}: {
  initialData: ContactData | null;
}) {
  const router = useRouter();
  const { startLoading, stopLoading } = useNavigationLoader();

  const [instagramUrl, setInstagramUrl] = useState(
    initialData?.instagramUrl ??
      "https://www.instagram.com/fathulbaariislamicschool?evlk=MTd1amZ5dmk3YXFtdw==",
  );
  const [facebookUrl, setFacebookUrl] = useState(
    initialData?.facebookUrl ??
      "https://www.facebook.com/fathulbaariislamicschool",
  );
  const [whatsappContactUrl, setWhatsappContactUrl] = useState(
    initialData?.whatsappContactUrl ?? "https://wa.me/6281211066905",
  );
  const [operationalDays, setOperationalDays] = useState(
    initialData?.operationalDays ?? "Senin - Sabtu",
  );
  const [operationalHours, setOperationalHours] = useState(
    initialData?.operationalHours ?? "07.30 - 16.00 WIB",
  );
  const [officePhone, setOfficePhone] = useState(
    initialData?.officePhone ?? "0812-1106-6905",
  );
  const [officeWhatsapp, setOfficeWhatsapp] = useState(
    initialData?.officeWhatsapp ?? "0812-1106-6905 (WA)",
  );
  const [officialEmail, setOfficialEmail] = useState(
    initialData?.officialEmail ?? "fathulbaariislamicschool@gmail.com",
  );
  const [ppdbEmail, setPpdbEmail] = useState(
    initialData?.ppdbEmail ?? "fathulbaariislamicschool@gmail.com",
  );
  const [address, setAddress] = useState(
    initialData?.address ??
      "Jl. Cipedes Tengah No. 98, Cipedes, Sukajadi, Kota Bandung, Jawa Barat.",
  );
  const [mapEmbedUrl, setMapEmbedUrl] = useState(
    initialData?.mapEmbedUrl ?? "https://maps.app.goo.gl/ZLhvE9o1mbHLA84H9",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setInstagramUrl(initialData.instagramUrl);
      setFacebookUrl(initialData.facebookUrl);
      setWhatsappContactUrl(initialData.whatsappContactUrl);
      setOperationalDays(initialData.operationalDays);
      setOperationalHours(initialData.operationalHours);
      setOfficePhone(initialData.officePhone);
      setOfficeWhatsapp(initialData.officeWhatsapp);
      setOfficialEmail(initialData.officialEmail);
      setPpdbEmail(initialData.ppdbEmail);
      setAddress(initialData.address);
      setMapEmbedUrl(initialData.mapEmbedUrl);
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    startLoading();

    try {
      const res = await fetch("/api/information", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "contact",
          payload: {
            instagramUrl: instagramUrl.trim(),
            facebookUrl: facebookUrl.trim(),
            whatsappContactUrl: whatsappContactUrl.trim(),
            operationalDays: operationalDays.trim(),
            operationalHours: operationalHours.trim(),
            officePhone: officePhone.trim(),
            officeWhatsapp: officeWhatsapp.trim(),
            officialEmail: officialEmail.trim(),
            ppdbEmail: ppdbEmail.trim(),
            address: address.trim(),
            mapEmbedUrl: mapEmbedUrl.trim(),
          },
        }),
      });

      const result = (await res.json()) as { message?: string };

      if (!res.ok) {
        toast.error(result.message ?? "Gagal menyimpan Kontak & Footer");
        return;
      }

      toast.success(result.message ?? "Kontak & Footer berhasil disimpan!");
      router.refresh();
    } catch {
      toast.error("Gagal terhubung ke server");
    } finally {
      setIsSubmitting(false);
      stopLoading();
    }
  };

  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex w-full flex-col space-y-6 rounded-3xl bg-[#36B5CA] p-6 text-white md:p-8 lg:col-span-8"
      >
        <span className="text-dark-orange font-bricolage w-fit rounded-xl bg-[#FFEAD5] px-4 py-2 text-2xl font-semibold">
          Kontak &amp; Footer
        </span>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="operationalDays"
              className="text-base font-semibold text-white"
            >
              Hari Operasional
            </label>
            <input
              id="operationalDays"
              type="text"
              value={operationalDays}
              onChange={(e) => setOperationalDays(e.target.value)}
              placeholder="Contoh: Senin - Sabtu"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="operationalHours"
              className="text-base font-semibold text-white"
            >
              Jam Operasional
            </label>
            <input
              id="operationalHours"
              type="text"
              value={operationalHours}
              onChange={(e) => setOperationalHours(e.target.value)}
              placeholder="Contoh: 07.30 - 16.00 WIB"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="officePhone"
              className="text-base font-semibold text-white"
            >
              Telepon Kantor
            </label>
            <input
              id="officePhone"
              type="text"
              value={officePhone}
              onChange={(e) => setOfficePhone(e.target.value)}
              placeholder="Contoh: (021) 8899-2345"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="officeWhatsapp"
              className="text-base font-semibold text-white"
            >
              WhatsApp Kantor
            </label>
            <input
              id="officeWhatsapp"
              type="text"
              value={officeWhatsapp}
              onChange={(e) => setOfficeWhatsapp(e.target.value)}
              placeholder="Contoh: 0812-3456-7890 (WA)"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="officialEmail"
              className="text-base font-semibold text-white"
            >
              Email Resmi
            </label>
            <input
              id="officialEmail"
              type="email"
              value={officialEmail}
              onChange={(e) => setOfficialEmail(e.target.value)}
              placeholder="Contoh: info@fabis.sch.id"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="ppdbEmail"
              className="text-base font-semibold text-white"
            >
              Email PPDB
            </label>
            <input
              id="ppdbEmail"
              type="email"
              value={ppdbEmail}
              onChange={(e) => setPpdbEmail(e.target.value)}
              placeholder="Contoh: ppdb@fabis.sch.id"
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="instagramUrl"
              className="text-base font-semibold text-white"
            >
              URL Instagram
            </label>
            <input
              id="instagramUrl"
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="https://instagram.com/..."
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label
              htmlFor="facebookUrl"
              className="text-base font-semibold text-white"
            >
              URL Facebook
            </label>
            <input
              id="facebookUrl"
              type="url"
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              placeholder="https://facebook.com/..."
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5 md:col-span-2">
            <label
              htmlFor="whatsappContactUrl"
              className="text-base font-semibold text-white"
            >
              URL Tombol WhatsApp
            </label>
            <input
              id="whatsappContactUrl"
              type="url"
              value={whatsappContactUrl}
              onChange={(e) => setWhatsappContactUrl(e.target.value)}
              placeholder="https://wa.me/62812..."
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5 md:col-span-2">
            <label
              htmlFor="address"
              className="text-base font-semibold text-white"
            >
              Alamat Sekolah
            </label>
            <textarea
              id="address"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jl. Pendidikan Islami No. 12..."
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col space-y-1.5 md:col-span-2">
            <label
              htmlFor="mapEmbedUrl"
              className="text-base font-semibold text-white"
            >
              URL Embed Google Maps
            </label>
            <input
              id="mapEmbedUrl"
              type="url"
              value={mapEmbedUrl}
              onChange={(e) => setMapEmbedUrl(e.target.value)}
              placeholder="https://www.google.com/maps/embed?..."
              className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-dark-orange hover:bg-dark-orange/90 rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              "Simpan Kontak & Footer"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
