export const navigation = {
  brand: { src: "/assets/CTA RUWASA LOGO.png", alt: "Ruwasa Studio" },
  sections: [
    { href: "#about", label: "Tentang" },
    { href: "#project-list", label: "Portofolio" },
    { href: "#service-scope", label: "Layanan" },
    { href: "#pricing", label: "Biaya" },
  ],
  groups: [
    {
      label: "Services",
      links: [
        {
          href: "#architecture",
          label: "Wujudkan Rumah Impian Anda, Bahkan Sebelum Dibangun",
          menuLabel: "Visualisasi Rumah 3D",
          image: "/image/service-one.webp",
          alt: "Dua perancang meninjau denah rumah",
          text: "Memiliki gambaran rumah impian yang belum sepenuhnya jelas adalah hal yang wajar. Melalui jasa desain rumah dan perencanaan arsitektur, Ruwasa Design membantu menerjemahkan ide dan keinginan Anda menjadi visualisasi 3D yang realistis, sehingga Anda dapat melihat setiap detail rumah impian dan melangkah dengan lebih yakin sebelum pembangunan dimulai.",
        },
        {
          href: "#construction",
          label: "Rencana Anggaran Biaya (RAB) Transparan untuk Mewujudkan Rumah Impian",
          menuLabel: "Rencana Anggaran Biaya",
          image: "/image/service-2.webp",
          alt: "Miniatur rumah, gambar kerja, dan kalkulator",
          text: "Membangun rumah impian seharusnya tidak dibayangi kekhawatiran akan biaya tak terduga. Ruwasa Design hadir dengan Rencana Anggaran Biaya (RAB) pembangunan rumah yang terperinci dan transparan, membantu Anda memahami setiap kebutuhan biaya, mengendalikan anggaran, dan menjalani proses pembangunan dengan lebih tenang.",
        },
        {
          href: "#design-build",
          label: "Jasa Konstruksi Rumah dengan Pengawasan yang Terencana",
          menuLabel: "Design & Build",
          image: "/image/service-3.webp",
          alt: "Tim proyek membahas gambar kerja di lokasi pembangunan",
          text: "Kesibukan pekerjaan dan keterbatasan waktu untuk mengawasi pembangunan seharusnya tidak menjadi penghalang dalam mewujudkan rumah impian. Ruwasa Design hadir melalui jasa desain dan konstruksi rumah yang mendampingi setiap tahapan, mulai dari perencanaan hingga pengawasan pembangunan, sehingga Anda dapat tetap fokus pada pekerjaan dan menjalani proses pembangunan dengan lebih aman dan tenang.",
        },
      ],
    },
    {
      label: "Projects",
      links: [
        { href: "#project-list", label: "Portofolio" },
        { href: "#case-study", label: "Studi Kasus" },
        { href: "#room-tour", label: "3D Room Tour" },
      ],
    },
    {
      label: "About",
      links: [
        { href: "#about", label: "Tentang Ruwasa Design", text: "" },
        {
          href: "#team",
          label: "Our Team",
          text: "Profil tim Ruwasa Studio sedang disiapkan.",
        },
        {
          href: "#process",
          label: "Our Process",
          text: "Awali konsultasi dengan gambaran lahan, kebutuhan penghuni, dan batas anggaran.",
        },
        {
          href: "#faq",
          label: "FAQ",
          text: "Belum punya denah? Cukup siapkan ukuran lahan dan daftar ruang yang Anda butuhkan untuk diskusi awal.",
        },
      ],
    },
    {
      label: "Insights",
      links: [
        {
          href: "#design-ideas",
          label: "Design Ideas",
          text: "Pilih dua atau tiga foto referensi dan catat detail yang Anda sukai, seperti pencahayaan atau hubungan ruang dalam dan taman.",
        },
        {
          href: "#building-guide",
          label: "Building Guide",
          text: "Dokumentasikan kondisi lahan, posisi jalan, dan akses masuk kendaraan sebelum membahas rencana pembangunan.",
        },
        {
          href: "#cost-budget",
          label: "Cost & Budget",
          text: "Pisahkan anggaran desain, konstruksi, dan furnitur agar prioritas mudah dibahas.",
        },
      ],
    },
  ],
  consultation: {
    href: "#booking",
    label: "Booking Consultation →",
    text: "Siapkan lokasi, luas lahan, kebutuhan ruang, dan perkiraan anggaran. Pemesanan jadwal belum tersedia.",
  },
} as const;
