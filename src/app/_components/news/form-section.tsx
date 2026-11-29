"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import { Headset, GraduationCap, Lightbulb, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigationLoader } from "@/components/app-layout/navigation-loader";
import { Button } from "@/components/ui/button";
import RichTextEditor from "@/components/rich-text-editor";

export interface NewsFormData {
  id?: string;
  coverImage: string;
  title: string;
  teaser: string;
  content: string;
}

interface FormSectionProps {
  mode?: "create" | "edit";
  initialData?: NewsFormData;
  onSubmit?: (data: NewsFormData) => void;
}

export default function FormSection({
  mode = "create",
  initialData,
  onSubmit,
}: FormSectionProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [teaser, setTeaser] = useState(initialData?.teaser ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState(
    initialData?.coverImage ?? "",
  );
  const [uploadedCoverUrl, setUploadedCoverUrl] = useState(
    initialData?.coverImage ?? "",
  );
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { startLoading, stopLoading, finishWithToast } = useNavigationLoader();

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setTeaser(initialData.teaser);
      setContent(initialData.content);
      setCoverPreview(initialData.coverImage);
      setUploadedCoverUrl(initialData.coverImage);
    }
  }, [initialData]);

  useEffect(() => {
    return () => {
      if (coverPreview.startsWith("blob:")) {
        URL.revokeObjectURL(coverPreview);
      }
    };
  }, [coverPreview]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("File harus berupa gambar (JPG, PNG, atau WebP)");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Ukuran gambar maksimal 10MB");
      return;
    }

    const previousUrl = uploadedCoverUrl;
    setCoverFile(file);
    const previewUrl = URL.createObjectURL(file);
    setCoverPreview(previewUrl);
    setIsUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("directory", "news");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = (await res.json()) as { url?: string; message?: string };

      if (!res.ok || !result.url) {
        throw new Error(result.message ?? "Gagal mengunggah gambar ke GitHub");
      }

      setUploadedCoverUrl(result.url);
      toast.success("Gambar berhasil diunggah");

      if (previousUrl && previousUrl !== initialData?.coverImage) {
        fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: previousUrl }),
        }).catch(console.error);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Gagal mengunggah gambar ke GitHub",
      );
      setCoverPreview(previousUrl || "");
      setCoverFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isUploadingImage) {
      toast.warning("Tunggu hingga proses unggah gambar selesai");
      return;
    }

    if (!uploadedCoverUrl) {
      toast.error("Cover berita wajib diunggah");
      return;
    }

    if (!title.trim()) {
      toast.error("Judul berita wajib diisi");
      return;
    }

    if (!teaser.trim() || teaser.trim().length > 100) {
      toast.error("Teaser wajib diisi dan maksimal 100 karakter");
      return;
    }

    const plainContent = content.replace(/<[^>]*>/g, "").trim();
    if (!plainContent) {
      toast.error("Isi berita wajib diisi");
      return;
    }

    const payload: NewsFormData = {
      id: initialData?.id,
      coverImage: uploadedCoverUrl,
      title: title.trim(),
      teaser: teaser.trim(),
      content,
    };

    if (onSubmit) {
      onSubmit(payload);
      return;
    }

    let isRedirecting = false;

    try {
      setIsSubmitting(true);
      startLoading();

      const res = await fetch("/api/news", {
        method: mode === "edit" ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as { message?: string };

      if (!res.ok) {
        toast.error(result.message ?? "Gagal menyimpan berita");
        return;
      }

      // toast.success(
      //   mode === "edit"
      //     ? "Perubahan berita berhasil disimpan!"
      //     : "Berita berhasil disimpan!",
      // );

      if (mode === "create") {
        setTitle("");
        setTeaser("");
        setContent("");
        setCoverFile(null);
        setCoverPreview("");
        setUploadedCoverUrl("");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        router.refresh();
        stopLoading();
        toast.success("Berita berhasil disimpan!");
      } else {
        isRedirecting = true;
        finishWithToast("Perubahan berita berhasil disimpan!");
        router.push("/dashboard/news/all");
        router.refresh();
      }
    } catch {
      toast.error("Gagal terhubung ke server");
    } finally {
      setIsSubmitting(false);
      if (!isRedirecting) {
        stopLoading();
      }
    }
  };

  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleFormSubmit}
        className="border-dark-greenblue flex w-full flex-col space-y-6 rounded-3xl border bg-white p-6 md:p-8 lg:col-span-8"
      >
        <span className="text-dark-orange font-bricolage w-fit rounded-xl bg-[#FFEAD5] px-4 py-2 text-2xl font-semibold">
          {mode === "edit" ? "Edit Berita" : "Buat Berita"}
        </span>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="coverImage"
            className="text-dark-greenblue text-base font-semibold"
          >
            Cover Berita <span className="text-red-500">*</span>
          </label>

          <input
            ref={fileInputRef}
            id="coverImage"
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          <div
            onClick={() => {
              if (!isUploadingImage) fileInputRef.current?.click();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !isUploadingImage) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`border-dark-greenblue group relative flex h-72 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border bg-[#8E8E8E] select-none md:h-80 ${
              isUploadingImage ? "cursor-wait" : "cursor-pointer"
            }`}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #4b5563 25%, transparent 25%), linear-gradient(-45deg, #4b5563 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #4b5563 75%), linear-gradient(-45deg, transparent 75%, #4b5563 75%)",
                backgroundSize: "48px 48px",
                backgroundPosition: "0 0, 0 24px, 24px -24px, -24px 0",
              }}
            />
            {isUploadingImage && (
              <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-2 bg-black/50 text-white backdrop-blur-[1px]">
                <Loader2 className="h-10 w-10 animate-spin text-[#EAB308]" />
                <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium">
                  Mengunggah gambar...
                </span>
              </div>
            )}
            {coverPreview && coverPreview !== "default-image.png" ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverPreview}
                  alt="Preview Cover"
                  className="relative z-10 h-full w-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="rounded-md bg-[#EAB308] px-4 py-2 text-sm font-medium text-white shadow-sm">
                    Ganti gambar
                  </span>
                </div>
              </>
            ) : (
              <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
                <span className="-mt-2 rounded-md bg-[#EAB308] px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-colors group-hover:bg-[#CA8A04]">
                  Unggah media dari perangkat
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="title"
            className="text-dark-greenblue text-base font-semibold"
          >
            Judul Berita <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masukkan judul berita . . ."
            className="border-dark-greenblue focus:ring-greenblue/40 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 transition placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="teaser"
              className="text-dark-greenblue text-base font-semibold"
            >
              Teaser Berita <span className="text-red-500">*</span>
            </label>
            <span className="text-xs text-slate-400">
              {teaser.length}/100 karakter
            </span>
          </div>
          <textarea
            id="teaser"
            rows={2}
            maxLength={255}
            value={teaser}
            onChange={(e) => setTeaser(e.target.value)}
            placeholder="Masukkan ringkasan singkat berita yang tampil di kartu berita . . ."
            className="border-dark-greenblue focus:ring-greenblue/40 w-full resize-none rounded-xl border px-4 py-3 text-sm text-slate-800 transition placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-dark-greenblue text-base font-semibold">
            Isi Berita <span className="text-red-500">*</span>
          </label>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Masukkan isi berita . . ."
          />
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#D97706] to-[#B45309] py-6 text-base font-semibold text-white shadow-md transition-all hover:from-[#B45309] hover:to-[#92400E]"
        >
          {isUploadingImage
            ? "Menunggu Unggah Gambar..."
            : isSubmitting
              ? "Menyimpan..."
              : mode === "edit"
                ? "Simpan Perubahan"
                : "Simpan"}
        </Button>
      </form>

      <aside className="flex flex-col gap-6 lg:sticky lg:top-[calc(7vh+1.5rem)] lg:col-span-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#005B7F] p-6 text-white shadow-md">
          <div className="pointer-events-none absolute -right-8 -bottom-8 flex h-36 w-36 items-center justify-center rounded-full bg-white/5">
            <GraduationCap className="h-12 w-12 -translate-x-2 -translate-y-2 text-gray-400/80" />
          </div>
          <div className="relative z-10 space-y-3">
            <span className="text-xs font-bold tracking-wider text-cyan-200/90 uppercase">
              BANTUAN CEPAT
            </span>
            <h3 className="font-bricolage text-2xl font-bold">
              Panduan Pengurus
            </h3>
            <p className="text-sm leading-relaxed text-cyan-100/90">
              Perlu bantuan update brosur atau foto kurikulum?
            </p>
            <div className="pt-2">
              <Link
                href="https://wa.me/+6281321803535"
                target="_blank"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B7A9E] px-4 py-2.5 font-medium text-white shadow-sm transition hover:bg-[#0E8FB8]"
              >
                <Headset className="h-4 w-4" />
                <span>Bantuan Teknis</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#E8E8E8] p-6 text-slate-800 md:p-8">
          <div className="space-y-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6CE5F7] shadow-xs">
              <Lightbulb className="h-6 w-6 stroke-2 text-slate-800" />
            </div>
            <div className="space-y-3">
              <h3 className="font-bricolage text-2xl leading-snug font-bold text-slate-900">
                Tips Admin: Foto Berkualitas
              </h3>
              <p className="text-base leading-relaxed text-slate-600">
                Gunakan foto berorientasi lanskap (16:9) dengan resolusi minimal
                1280x720px untuk gambar banner agar tampilan di layar wali
                santri tetap tajam dan proporsional.
              </p>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-300/80 pt-6 text-xs text-slate-500">
            Format gambar yang disarankan:{" "}
            <strong className="text-slate-700">JPG, PNG, atau WebP</strong>{" "}
            (Maks. 10MB).
          </div>
        </div>
      </aside>
    </div>
  );
}
