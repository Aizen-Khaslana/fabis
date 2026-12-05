import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/server/better-auth";
import { uploadFileToGithub, deleteFileFromGithub } from "@/lib/github-storage";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const directory = (formData.get("directory") as string) || "news";

    if (!file) {
      return NextResponse.json(
        { message: "File tidak ditemukan" },
        { status: 400 },
      );
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: "Format file harus JPG, PNG, atau WebP" },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { message: "Ukuran gambar maksimal 10MB" },
        { status: 400 },
      );
    }

    const url = await uploadFileToGithub(file, directory);
    return NextResponse.json({ url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { message: "Gagal mengunggah gambar ke GitHub" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { imageUrl } = (await request.json()) as { imageUrl?: string };
    if (!imageUrl) {
      return NextResponse.json(
        { message: "URL gambar wajib diisi" },
        { status: 400 },
      );
    }

    await deleteFileFromGithub(imageUrl);
    return NextResponse.json({ message: "Gambar berhasil dihapus" });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { message: "Gagal menghapus gambar dari GitHub" },
      { status: 500 },
    );
  }
}
