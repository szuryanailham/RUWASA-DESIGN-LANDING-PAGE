export const navigation = {
  brand: { src: "/assets/CTA RUWASA LOGO.png", alt: "Ruwasa Studio" },
  home: "Homepage",
  groups: [
    {
      label: "Services",
      links: [
        {
          href: "#architecture",
          label: "Visualisasi Rumah 3D",
          image: "/image/service-one.webp",
          alt: "Dua perancang meninjau denah rumah",
          text: "Setiap keluarga memiliki karakter dan kebutuhan yang berbeda. Oleh karena itu, kami membantu Anda memvisualisasikan rancangan rumah melalui model 3D dan berbagai gambar perencanaan, sehingga Anda dapat memiliki gambaran yang lebih jelas tentang rumah impian sebelum proses pembangunan dimulai.",
        },
        {
          href: "#construction",
          label: "Rencana Anggaran Biaya",
          image: "/image/service-2.webp",
          alt: "Miniatur rumah, gambar kerja, dan kalkulator",
          text: "Melalui alur penyusunan Rencana Anggaran Biaya (RAB) yang kami rancang secara sistematis, kami membantu Anda memahami biaya pembangunan rumah impian secara jelas dan terperinci, sehingga anggaran lebih terencana dan risiko biaya tambahan yang tidak terduga dapat diminimalkan.",
        },
        {
          href: "#design-build",
          label: "Design & Build",
          image: "/image/service-3.webp",
          alt: "Tim proyek membahas gambar kerja di lokasi pembangunan",
          text: "Melalui layanan Design & Build, kami menyelaraskan proses perancangan dan pembangunan sejak awal, sehingga desain rumah, pemilihan material, dan lingkup pekerjaan dapat disesuaikan dengan kebutuhan serta anggaran Anda.",
        },
      ],
    },
    {
      label: "Projects",
      links: [
        {
          href: "#project-list",
          label: "Project List",
          text: "Daftar proyek sedang disiapkan.",
        },
        {
          href: "#case-study",
          label: "Case Study",
          text: "Studi kasus proyek akan ditambahkan di sini.",
        },
        {
          href: "#room-tour",
          label: "3D Room Tour",
          text: "Tur interaktif belum tersedia.",
        },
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
