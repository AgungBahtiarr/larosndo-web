export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Pilihan kecepatan internet apa saja yang tersedia?",
    answer:
      "Untuk paket rumah, tersedia pilihan 15 Mbps (Rp 100.000/bulan), 25 Mbps (Rp 150.000/bulan), hingga 50 Mbps (Rp 200.000/bulan), serta paket bisnis dan sekolah hingga 1 Gbps+. Tim kami siap membantu merekomendasikan paket sesuai jumlah perangkat dan aktivitas Anda.",
  },
  {
    question: "Apakah ada batasan kuota (FUP) pada paket internet?",
    answer:
      "Tidak ada. Seluruh paket internet PT Lare Osing Ndo bersifat unlimited tanpa Fair Usage Policy (FUP) dan tanpa penurunan kecepatan, sehingga Anda dapat bekerja, belajar, dan streaming tanpa khawatir batas kuota.",
  },
  {
    question: "Apakah tersedia layanan khusus untuk bisnis atau sekolah?",
    answer:
      "Ya, kami menyediakan layanan Dedicated Internet dengan target SLA uptime 99,5%, dukungan teknis prioritas, opsi IP Publik Statis, konfigurasi BGP/VLAN, serta penawaran khusus untuk sekolah, kampus, kantor, maupun instansi.",
  },
  {
    question: "Wilayah mana saja yang sudah terjangkau jaringan PT Lare Osing Ndo?",
    answer:
      "Jaringan fiber optik kami melayani wilayah Kabupaten Banyuwangi, meliputi Banyuwangi Kota, Rogojampi, Glagah, Giri, Kabat, Cluring, Genteng, Srono, Muncar, Singojuruh, Kalibaru, Songgon, dan sekitarnya. Anda dapat mengecek ketersediaan titik ODP terdekat langsung melalui WhatsApp tim kami.",
  },
  {
    question: "Berapa biaya dan lama proses pemasangan baru berlangsung?",
    answer:
      "Untuk seluruh paket WiFi rumahan, biaya pemasangan GRATIS dan cek titik ODP juga tidak dipungut biaya. Setelah jadwal disepakati, tim teknisi lokal memasang dalam 1×24 jam dengan pengerjaan sekitar 2–3 jam di lokasi. Setelah aktif, Anda bisa bayar tagihan bulanan, atur WiFi, dan lapor gangguan lewat aplikasi My Laros di Google Play Store.",
  },
];
