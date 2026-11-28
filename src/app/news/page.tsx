import { api, HydrateClient } from "@/trpc/server";
import Navbar from "@/app/_components/navbar";
import Footer from "@/app/_components/footer";
import NewsList from "@/app/news/_components/news-list";
import HeaderSection from "@/app/news/_components/header-section";

export default async function NewsPage() {
  const allNews = await api.landing.getAllNews();

  return (
    <HydrateClient>
      <Navbar />
      <div className="flex min-h-screen flex-col gap-4 p-20 max-md:py-28 py-35 max-md:px-7">
        <HeaderSection />
        <NewsList news={allNews ?? []} />
      </div>
      <Footer />
    </HydrateClient>
  );
}