"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { Calendar, Pencil, Trash2, Loader2, Newspaper } from "lucide-react";
import { type InferSelectModel } from "drizzle-orm";
import { toast } from "sonner";
import { type news } from "@/server/db/schema";
import { useNavigationLoader } from "@/components/app-layout/navigation-loader";
import { Button } from "@/components/ui/button";

type NewsItem = InferSelectModel<typeof news>;

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

interface NewsSectionProps {
  newsList: NewsItem[];
  mode?: "latest" | "all";
}

export default function NewsSection({
  newsList,
  mode = "latest",
}: NewsSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isManageMode, setIsManageMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const isAllSelected =
    newsList.length > 0 && selectedIds.length === newsList.length;
  const { startLoading, stopLoading } = useNavigationLoader();

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(newsList.map((item) => item.id));
    }
  };

  const handleCancelManage = () => {
    setIsManageMode(false);
    setSelectedIds([]);
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      toast.warning("Pilih minimal satu berita yang ingin dihapus");
      return;
    }

    try {
      setIsDeleting(true);
      startLoading();

      const res = await fetch("/api/news", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });

      const result = (await res.json()) as { message?: string };

      if (!res.ok) {
        toast.error(result.message ?? "Gagal menghapus berita");
        return;
      }

      toast.success(`${selectedIds.length} berita berhasil dihapus`);
      setSelectedIds([]);
      setIsManageMode(false);
      router.refresh();
    } catch {
      toast.error("Gagal terhubung ke server");
    } finally {
      setIsDeleting(false);
      stopLoading();
    }
  };

  return (
    <div className="border-dark-greenblue flex min-h-32 w-full flex-col space-y-6 rounded-2xl border bg-white p-6">
      <div className="flex items-end justify-between">
        <span className="text-dark-orange font-bricolage w-fit rounded-lg bg-[#FFEAD5] p-2 text-2xl font-medium">
          {mode != "latest" ? "Daftar Berita" : "Daftar Berita Terbaru"}
        </span>
        <div className="flex items-center gap-6">
          {mode !== "latest" ? (
            isManageMode ? (
              <Button
                type="button"
                variant="outline"
                onClick={handleCancelManage}
                disabled={isDeleting}
                className="border-greenblue text-greenblue hover:bg-greenblue/10 hover:text-dark-greenblue cursor-pointer rounded-lg px-5 py-1.5"
              >
                Batalkan
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => setIsManageMode(true)}
                className="bg-greenblue hover:bg-dark-greenblue cursor-pointer px-6 py-1.5 text-lg text-white inset-shadow-sm inset-shadow-indigo-200"
              >
                Kelola
              </Button>
            )
          ) : (
            <Link
              href="/dashboard/news/all"
              onClick={() => {
                if (pathname != "dashboard/news/all") {
                  startLoading();
                }
              }}
              className="text-dark-greenblue cursor-pointer text-lg hover:underline"
            >
              Lihat Semua
            </Link>
          )}
        </div>
      </div>

      {mode !== "latest" && isManageMode && (
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600 select-none">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={handleSelectAll}
              disabled={newsList.length === 0 || isDeleting}
              className="accent-dark-orange h-4 w-4 cursor-pointer rounded border-slate-300"
            />
            <span>Pilih semua</span>
          </label>

          <button
            type="button"
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0 || isDeleting}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-500 px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isDeleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            <span>
              Hapus berita
              {selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}
            </span>
          </button>
        </div>
      )}

      {newsList.length === 0 ? (
        <div className="flex flex-col items-center justify-center space-y-3 py-6 text-center text-slate-500">
          <div className="text-greenblue rounded-full bg-slate-100 p-4">
            <Newspaper className="h-10 w-10" />
          </div>
          <p className="text-base font-medium">
            Belum ada berita yang dibuat, tambah berita terbaru sekarang!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsList.map((item) => {
            const isSelected = selectedIds.includes(item.id);

            const cardInner = (
              <>
                {isManageMode && selectedIds.length === 0 && (
                  <Link
                    href={`/dashboard/news/${item.id}`}
                    onClick={(e) => {
                      e.stopPropagation();

                      if (pathname != `/dashboard/news/${item.id}`) {
                        startLoading();
                      }
                    }}
                    title="Perbarui berita"
                    className="text-dark-greenblue absolute top-3 right-3 z-20 rounded-full bg-white/90 p-2 shadow-md transition hover:scale-105 hover:bg-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                )}

                <div className="h-56 w-full overflow-hidden bg-slate-200">
                  {/* eslint-disable-next-line */}
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-6 text-white">
                  <div className="space-y-2.5">
                    <h3 className="line-clamp-2 text-xl leading-snug font-bold">
                      {item.title}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-white/90">
                      {item.teaser}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 text-sm font-medium text-white/95">
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span>{formatDate(item.createdAt)}</span>
                  </div>
                </div>
              </>
            );

            if (isManageMode) {
              return (
                <div
                  key={item.id}
                  onClick={() => toggleSelect(item.id)}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleSelect(item.id);
                    }
                  }}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-[#36B5CA] shadow-md transition-all duration-200 select-none ${
                    isSelected
                      ? "border-yellow-mango ring-dark-orange/30 border-2 ring-2"
                      : "border-2 border-transparent hover:shadow-xl"
                  }`}
                >
                  {cardInner}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={`/dashboard/news/${item.id}`}
                onClick={() => {
                  if (pathname !== `/dashboard/news/${item.id}`) {
                    startLoading();
                  }
                }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#36B5CA] shadow-md transition-all duration-300 hover:scale-101 hover:shadow-xl"
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
