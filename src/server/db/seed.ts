import { db } from "./index";
import {
  heroSection,
  facilitySettings,
  schoolFacilities,
  registrationSettings,
  registrationSteps,
  news,
} from "./schema";

async function main() {
  console.log("=== Start seeding all tables! ===\n");

  // seed hero_section
  console.log("Start seeding hero_section...");
  await db.insert(heroSection).values([
    {
      ppdbYear: "PPDB 2027/2028 Telah dibuka",
      description:
        "Fathul Baari Islamic School hadir untuk membentuk generasi berakhlak mulia, berilmu, dan berprestasi melalui pendidikan berkualitas yang berlandaskan nilai-nilai Islam serta mendukung potensi setiap peserta didik.",
      heroImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/hero/1795827021842_a423a4f1fa680777.jfif",
    },
  ]);
  console.log("Finished seeding hero_section!\n");

  // seed facility_settings
  console.log("Start seeding facility_settings...");
  await db.insert(facilitySettings).values([
    {
      subtitle: "Dirancang untuk menunjang kenyamanan belajar, ibadah, dan tumbuh kembang fisik santri",
    },
  ]);
  console.log("Finished seeding facility_settings!\n");

  // seed school_facilities
  console.log("Start seeding school_facilities...");
  await db.insert(schoolFacilities).values([
    {
      title: "Perpustakaan",
      description:
        "Perpustakaan hadir sebagai pusat sumber belajar yang nyaman untuk menumbuhkan minat baca serta budaya literasi siswa.",
      image:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/facilities/1795825744852_9aa734263b9474a4.jfif",
    },
    {
      title: "tes fasilitas edit",
      description: "tes fasilitas edit",
      image:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/facilities/1795870306854_ac37ae820a30f3e1.jpg",
    },
    {
      title: "jaki",
      description: "ini jaki",
      image:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/facilities/1795374876623_602927735daa83a0.jpg",
    },
    {
      title: "damn",
      description: "hola",
      image:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/facilities/1795374915407_84767052c2237eb0.jpg",
    },
  ]);
  console.log("Finished seeding school_facilities!\n");

  // seed registration_settings
  console.log("Start seeding registration_settings...");
  await db.insert(registrationSettings).values([
    {
      pamphletUrl: "https://drive.google.com/",
      formUrl: "https://forms.google.com/",
    },
  ]);
  console.log("Finished seeding registration_settings!\n");

  // seed registration_steps
  console.log("Start seeding registration_steps...");
  await db.insert(registrationSteps).values([
    {
      title: "Pendaftaran Online",
      description:
        "Calon peserta didik mengisi formulir pendaftaran melalui website dengan melengkapi data diri dan informasi yang diperlukan.",
      startDate: "2026-11-22",
      endDate: "2026-11-26",
      isActive: false,
      order: 1,
    },
    {
      title: "Verifikasi Berkas",
      description:
        "Panitia PPDB memeriksa kelengkapan dan kesesuaian dokumen persyaratan yang telah dikirimkan.",
      startDate: "2026-11-27",
      endDate: "2026-11-30",
      isActive: false,
      order: 2,
    },
    {
      title: "Seleksi dan Observasi",
      description:
        "Calon peserta didik mengikuti tahapan seleksi atau observasi sesuai ketentuan sekolah.",
      startDate: "2026-12-01",
      endDate: "2026-12-03",
      isActive: false,
      order: 3,
    },
    {
      title: "Pengumuman & Daftar Ulang",
      description:
        "Peserta yang diterima dapat melanjutkan proses daftar ulang untuk resmi menjadi bagian dari sekolah.",
      startDate: "2026-12-04",
      endDate: "2027-01-09",
      isActive: false,
      order: 4,
    },
    {
      title: "TES PPDB",
      description: "TES PPDB",
      startDate: "2026-11-28",
      endDate: "2026-12-01",
      isActive: true,
      order: 5,
    },
  ]);
  console.log("Finished seeding registration_steps!\n");

  // seed news
  console.log("Start seeding news...");
  await db.insert(news).values([
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "FABIS Menjuarai Lomba Panahan Tingkat Provinsi Jawa Barat",
      teaser:
        "Kontingen panahan FABIS berhasil meraih medali emas dalam kejuaraan panahan antar pelajar tingkat provinsi.",
      content:
        "<p>Alhamdulillah, tim panahan Fathul Baari Islamic School (FABIS) kembali menorehkan prestasi membanggakan di tingkat Provinsi Jawa Barat. Setelah melalui latihan intensif selama tiga bulan, para santri berhasil membawa pulang medali emas pada kategori perseorangan maupun beregu.</p>",
      createdAt: new Date("2026-11-15"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027",
      teaser:
        "Pendaftaran gelombang pertama telah resmi dibuka untuk calon santri baru jenjang SD dan SMP Islam Terpadu.",
      content:
        "<p>Fathul Baari Islamic School resmi membuka pendaftaran peserta didik baru untuk tahun ajaran 2026/2027. Wali santri dapat melakukan pendaftaran secara daring maupun datang langsung ke sekretariat sekolah pada jam kerja untuk mendapatkan informasi kurikulum dan beasiswa prestasi.</p>",
      createdAt: new Date("2026-11-14"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "Kegiatan Tahfidz Camp dan Mabit Bersama Santri",
      teaser:
        "Meningkatkan kecintaan santri terhadap Al-Qur'an melalui program karantina hafalan dan pembinaan karakter.",
      content:
        "<p>Dalam rangka mempercepat target hafalan Al-Qur'an, FABIS menyelenggarakan kegiatan Tahfidz Camp dan Malam Bina Iman dan Taqwa (Mabit). Kegiatan ini diisi dengan setoran hafalan, muraja'ah bersama musyrif, serta kajian adab menuntut ilmu.</p>",
      createdAt: new Date("2026-11-13"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "Kunjungan Edukatif ke Museum Geologi Bandung",
      teaser:
        "Santri kelas 5 belajar sejarah perkembangan bumi dan mengenal ragam batuan mineral secara langsung di lapangan.",
      content:
        "<p>Program <em>outing class</em> semester ini mengajak para santri menjelajahi Museum Geologi Bandung. Para santri tampak antusias mencatat berbagai temuan fosil purba serta berdiskusi langsung dengan pemandu edukasi museum mengenai mitigasi bencana geologi.</p>",
      createdAt: new Date("2026-11-12"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "Pelatihan Public Speaking dan Leadership Pengurus OSIS",
      teaser:
        "Membekali pengurus OSIS dengan kemampuan komunikasi efektif, manajemen acara, dan jiwa kepemimpinan Islami.",
      content:
        "<p>Pengurus OSIS FABIS mengikuti pelatihan kepemimpinan dasar selama dua hari di aula sekolah. Materi yang diberikan meliputi teknik berbicara di depan umum, penyusunan proposal kegiatan, serta praktik simulasi pengambilan keputusan dalam organisasi.</p>",
      createdAt: new Date("2026-11-11"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/fabis-default.png",
      title: "Peringatan Hari Pahlawan dengan Pentas Drama Perjuangan",
      teaser:
        "Menumbuhkan semangat nasionalisme santri melalui lomba pidato kebangsaan dan teater sejarah kemerdekaan.",
      content:
        "<p>Memperingati Hari Pahlawan, seluruh jenjang kelas di FABIS menampilkan karya seni bertema perjuangan kemerdekaan Indonesia. Kegiatan ditutup dengan pembacaan doa bersama untuk para pahlawan bangsa dan penyerahan penghargaan bagi penampil terbaik.</p>",
      createdAt: new Date("2026-11-10"),
    },
    {
      coverImage:
        "https://cdn.jsdelivr.net/gh/khaslanacorp/fabis-assets@main/news/1795887840731_e276c12602cd6df7.jfif",
      title:
        "Fathul Baari Islamic School Gelar Kegiatan Pesantren Kilat untuk Membentuk Karakter Islami Siswa",
      teaser:
        "Pesantren kilat menjadi sarana siswa memperdalam ilmu agama dan membangun karakter Islami.",
      content:
        "<p>Fathul Baari Islamic School menyelenggarakan kegiatan pesantren kilat sebagai bagian dari upaya meningkatkan pemahaman agama dan membentuk karakter Islami peserta didik. Kegiatan ini diikuti oleh seluruh siswa dengan berbagai rangkaian aktivitas edukatif dan keagamaan.</p><p>Selama kegiatan berlangsung, para siswa mengikuti pembelajaran tentang nilai-nilai Islam, praktik ibadah, membaca Al-Qur'an, serta berbagai kegiatan interaktif yang menanamkan sikap disiplin, tanggung jawab, dan kepedulian terhadap sesama.</p><p>Melalui kegiatan ini, sekolah ingin menciptakan lingkungan pendidikan yang tidak hanya berfokus pada pencapaian akademik, tetapi juga pembentukan akhlak dan kepribadian peserta didik.</p><p>Fathul Baari Islamic School berharap kegiatan pesantren kilat dapat memberikan pengalaman belajar yang bermakna serta mendorong siswa untuk menerapkan nilai-nilai kebaikan dalam kehidupan sehari-hari.</p>",
      createdAt: new Date("2026-11-28"),
    },
  ]);
  console.log("Finished seeding news!\n");

  console.log("=== Seed complete! ===");
}

await main();