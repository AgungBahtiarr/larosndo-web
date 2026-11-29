export interface DistrictPage {
  slug: string;
  name: string;
  headline: string;
  description: string;
  nearbyAreas: string[];
  installEstimate: string;
  highlight: string;
  useCases: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const banyuwangiDistricts: DistrictPage[] = [
  {
    slug: "banyuwangi-kota",
    name: "Banyuwangi Kota",
    headline: "Pasang WiFi & Internet Fiber di Banyuwangi Kota",
    description:
      "Layanan pasang WiFi rumah tanpa FUP dan internet dedicated bisnis di Kecamatan Banyuwangi Kota mulai Rp 100.000/bulan. Pemasangan cepat 1x24 jam oleh teknisi lokal.",
    nearbyAreas: [
      "Taman Baru",
      "Kepatihan",
      "Kebalenan",
      "Sobo",
      "Tukangkayu",
      "Pakis",
      "Karangrejo",
      "Lateng",
    ],
    installEstimate: "1x24 jam",
    highlight:
      "Pusat aktivitas perkantoran, perbankan, kampus, dan perumahan dengan jalur fiber optik berkapasitas tinggi serta dukungan teknisi standby setiap hari.",
    useCases: [
      "WiFi rumah & kos mahasiswa di Taman Baru, Kebalenan, dan Sobo",
      "Internet dedicated kantor, instansi, dan ruko di pusat Banyuwangi Kota",
      "Koneksi low latency untuk WFH, streaming 4K, dan gaming tanpa FUP",
    ],
    faqs: [
      {
        question: "Apakah pemasangan WiFi di area perumahan Banyuwangi Kota ada FUP?",
        answer:
          "Tidak ada. Semua paket rumah (15 Mbps Rp 100.000, 25 Mbps Rp 150.000, dan 50 Mbps Rp 200.000/bulan) di Taman Baru, Kepatihan, Sobo, hingga Lateng bersifat unlimited tanpa FUP.",
      },
      {
        question: "Berapa lama proses pemasangan di Kecamatan Banyuwangi Kota?",
        answer:
          "Setelah titik ODP terdekat dikonfirmasi oleh tim kami, teknisi lokal menjadwalkan instalasi dalam 1x24 jam hingga WiFi aktif.",
      },
    ],
  },
  {
    slug: "rogojampi",
    name: "Rogojampi",
    headline: "Pasang WiFi & Internet Fiber di Rogojampi, Banyuwangi",
    description:
      "Pasang WiFi fiber optik cepat dan stabil di Rogojampi, Banyuwangi mulai Rp 100.000/bulan tanpa FUP. Dekat kantor pusat PT Lare Osing Ndo dengan respon teknisi tercepat.",
    nearbyAreas: [
      "Gitik",
      "Karangbendo",
      "Kedaleman",
      "Gladag",
      "Bubuk",
      "Lemahbangdewo",
      "Pengatigan",
      "Aliyan",
    ],
    installEstimate: "Same-day / < 24 jam",
    highlight:
      "Berada tepat di pusat operasional PT Lare Osing Ndo (Gurit, Pengatigan, Kec. Rogojampi), menjadikan area Rogojampi prioritas utama instalasi dan penanganan gangguan.",
    useCases: [
      "Pemasangan WiFi rumah cepat di Pengatigan, Gitik, Karangbendo, dan Kedaleman",
      "Internet toko, klinik, dan sekolah di koridor utama Kecamatan Rogojampi",
      "Dukungan teknisi lokal tercepat langsung dari kantor pusat Rogojampi",
    ],
    faqs: [
      {
        question: "Seberapa cepat pasang WiFi baru di wilayah Rogojampi?",
        answer:
          "Karena kantor operasional kami berada di Pengatigan, Kecamatan Rogojampi, lokasi yang sudah terjangkau titik ODP sering kali bisa diproses same-day atau kurang dari 24 jam.",
      },
      {
        question: "Paket apa yang paling cocok untuk keluarga dan WFH di Rogojampi?",
        answer:
          "Paket Pro 25 Mbps (Rp 150.000/bulan) adalah pilihan favorit keluarga di Rogojampi karena sudah termasuk gratis sewa modem, tanpa FUP, dan ping rendah.",
      },
    ],
  },
  {
    slug: "glagah",
    name: "Glagah",
    headline: "Pasang WiFi & Internet Fiber di Glagah, Banyuwangi",
    description:
      "Internet fiber optik unlimited tanpa FUP untuk rumah, villa, homestay, dan sekolah di Kecamatan Glagah, Banyuwangi mulai Rp 100.000/bulan.",
    nearbyAreas: [
      "Bakungan",
      "Banjarsari",
      "Kemiren",
      "Olehsari",
      "Paspan",
      "Rejosari",
      "Tamansuruh",
      "Licin sekitarnya",
    ],
    installEstimate: "1x24 jam",
    highlight:
      "Mendukung kebutuhan koneksi stabil untuk kawasan wisata, homestay, sekolah kejuruan, dan permukiman warga di wilayah Glagah.",
    useCases: [
      "WiFi stabil untuk villa, homestay, dan kafe wisata di Kemiren, Olehsari, dan Tamansuruh",
      "Internet sekolah dan laboratorium komputer di Kecamatan Glagah",
      "WiFi rumah tangga unlimited tanpa FUP di Bakungan, Banjarsari, dan Paspan",
    ],
    faqs: [
      {
        question: "Apakah tersedia paket untuk homestay dan villa di area wisata Glagah?",
        answer:
          "Ya. Untuk homestay atau kafe kecil tersedia paket Premium 50 Mbps (Rp 200.000/bulan), sedangkan untuk villa besar dan resort tersedia paket Bisnis Lite 100 Mbps simetris.",
      },
      {
        question: "Apakah jaringan fiber PT Lare Osing Ndo menjangkau desa Kemiren dan Tamansuruh?",
        answer:
          "Ya, area Kemiren, Bakungan, Banjarsari, hingga Tamansuruh masuk dalam cakupan jaringan kami. Silakan kirim pin lokasi via WhatsApp untuk cek titik ODP terdekat.",
      },
    ],
  },
  {
    slug: "giri",
    name: "Giri",
    headline: "Pasang WiFi & Internet Fiber di Giri, Banyuwangi",
    description:
      "Pasang WiFi cepat tanpa FUP di Kecamatan Giri, Banyuwangi. Cocok untuk rumah tangga, kos mahasiswa, sekolah, dan usaha kuliner mulai Rp 100.000/bulan.",
    nearbyAreas: [
      "Mojopanggung",
      "Penataban",
      "Boyolangu",
      "Grogol",
      "Jambesari",
    ],
    installEstimate: "1x24 jam",
    highlight:
      "Jaringan fiber optik merata di kawasan pendidikan dan perumahan Giri dengan latensi rendah untuk belajar daring, kerja remote, dan gaming.",
    useCases: [
      "WiFi kos-kosan dan perumahan di Mojopanggung dan Penataban",
      "Internet sekolah, kampus, dan bimbingan belajar di Kecamatan Giri",
      "WiFi gaming low latency dan kerja remote di Boyolangu, Grogol, dan Jambesari",
    ],
    faqs: [
      {
        question: "Paket mana yang direkomendasikan untuk rumah kos di Kecamatan Giri?",
        answer:
          "Untuk kos dengan banyak penghuni aktif, kami menyarankan paket Premium 50 Mbps (Rp 200.000/bulan) tanpa FUP agar kecepatan tetap stabil saat dipakai bersamaan.",
      },
      {
        question: "Apakah ada penurunan kecepatan di jam sibuk malam hari di area Giri?",
        answer:
          "Jaringan kami didukung multi-link backbone dan rute langsung ke 7+ IXP untuk menjaga latensi tetap rendah dan koneksi tetap stabil saat jam sibuk.",
      },
    ],
  },
  {
    slug: "kabat",
    name: "Kabat",
    headline: "Pasang WiFi & Internet Fiber di Kabat, Banyuwangi",
    description:
      "Layanan WiFi rumah unlimited tanpa FUP dan internet bisnis di Kecamatan Kabat, Banyuwangi mulai Rp 100.000/bulan dengan jalur backbone stabil.",
    nearbyAreas: [
      "Kabat",
      "Tambong",
      "Macanputih",
      "Dadapan",
      "Bunder",
      "Pondoknongko",
      "Pakistaji",
      "Badean",
    ],
    installEstimate: "1x24 jam",
    highlight:
      "Melayani koridor strategis antara Banyuwangi Kota dan Rogojampi termasuk area Bandara Banyuwangi, pergudangan, dan perumahan baru.",
    useCases: [
      "WiFi perumahan baru dan keluarga di Dadapan, Kabat, dan Pakistaji",
      "Internet dedicated kantor, gudang, dan logistik sekitar koridor Bandara Banyuwangi",
      "Koneksi stabil untuk usaha kuliner dan penginapan di Pondoknongko dan Badean",
    ],
    faqs: [
      {
        question: "Apakah area sekitar Bandara Banyuwangi dan Tambong sudah tercover?",
        answer:
          "Ya, koridor Kabat termasuk Dadapan, Tambong, Pakistaji, dan Pondoknongko dilayani oleh jalur fiber utama penghubung Banyuwangi Kota dan Rogojampi.",
      },
      {
        question: "Apakah tersedia layanan IP Publik Statis untuk kantor atau gudang di Kabat?",
        answer:
          "Tersedia pada paket Enterprise maupun layanan Dedicated Internet bisnis untuk kebutuhan VPN, server lokal, dan pemantauan CCTV jarak jauh.",
      },
    ],
  },
  {
    slug: "cluring",
    name: "Cluring",
    headline: "Pasang WiFi & Internet Fiber di Cluring, Banyuwangi",
    description:
      "Pasang WiFi fiber optik tanpa batasan kuota (non-FUP) di Kecamatan Cluring, Banyuwangi mulai Rp 100.000/bulan. Stabil untuk rumah, toko, dan kantor.",
    nearbyAreas: [
      "Benculuk",
      "Cluring",
      "Kaliploso",
      "Plampangrejo",
      "Sarimulyo",
      "Sembulung",
      "Tamanagung",
      "Tampo",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Menghadirkan alternatif koneksi fiber optik yang konsisten bagi keluarga dan pelaku UMKM di wilayah selatan Banyuwangi.",
    useCases: [
      "WiFi rumah unlimited tanpa FUP di Benculuk, Tamanagung, dan Tampo",
      "Internet sekolah menengah, madrasah, dan lembaga kursus di Kecamatan Cluring",
      "Koneksi kasir cloud dan CCTV untuk toko serta UMKM di Sembulung dan Kaliploso",
    ],
    faqs: [
      {
        question: "Berapa biaya langganan WiFi paling terjangkau di Kecamatan Cluring?",
        answer:
          "Mulai Rp 100.000/bulan untuk paket Basic 15 Mbps tanpa FUP. Tersedia juga paket 25 Mbps (Rp 150.000) dan 50 Mbps (Rp 200.000) dengan gratis sewa modem.",
      },
      {
        question: "Bagaimana cara cek ketersediaan tiang ODP di Benculuk atau Tampo?",
        answer:
          "Anda cukup klik tombol Cek ODP via WhatsApp dan kirimkan alamat atau titik koordinat peta rumah Anda untuk pengecekan gratis oleh tim teknis kami.",
      },
    ],
  },
  {
    slug: "genteng",
    name: "Genteng",
    headline: "Pasang WiFi & Internet Fiber di Genteng, Banyuwangi",
    description:
      "Layanan internet fiber optik cepat tanpa FUP dan dedicated bisnis di Kecamatan Genteng, Banyuwangi mulai Rp 100.000/bulan.",
    nearbyAreas: [
      "Genteng Kulon",
      "Genteng Wetan",
      "Kembiritan",
      "Setail",
      "Kaligondo",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Mendukung pusat perdagangan, klinik, sekolah, dan perumahan di Genteng dengan koneksi fiber berkecepatan penuh dan dukungan NOC 24/7.",
    useCases: [
      "Internet dedicated klinik, rumah sakit, dan perkantoran di Genteng Kulon & Wetan",
      "WiFi rumah tangga, toko, dan ruko perdagangan di Kembiritan dan Setail",
      "Koneksi ujian ANBK/CBT untuk sekolah dan madrasah di Kecamatan Genteng",
    ],
    faqs: [
      {
        question: "Apakah tersedia paket Internet Dedicated untuk klinik atau kantor di Genteng?",
        answer:
          "Ya, tersedia paket Bisnis Lite 100 Mbps, Bisnis Pro 300 Mbps dengan SLA 99,5%, hingga Enterprise 1 Gbps+ lengkap dengan dukungan NOC 24/7.",
      },
      {
        question: "Apakah pemasangan WiFi rumah di Genteng dikenakan batasan kuota?",
        answer:
          "Tidak. Semua paket rumah di Genteng Kulon, Genteng Wetan, Kembiritan, Setail, dan Kaligondo bebas FUP dan kecepatannya tetap penuh sepanjang bulan.",
      },
    ],
  },
  {
    slug: "srono",
    name: "Srono",
    headline: "Pasang WiFi & Internet Fiber di Srono, Banyuwangi",
    description:
      "Pasang WiFi rumah unlimited tanpa FUP di Kecamatan Srono, Banyuwangi mulai Rp 100.000/bulan. Rute jaringan langsung dan anti lemot.",
    nearbyAreas: [
      "Bagorejo",
      "Kebaman",
      "Kepundungan",
      "Parijatah Kulon",
      "Parijatah Wetan",
      "Rejoagung",
      "Sukomaju",
      "Sumbersari",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Terhubung dengan jaringan distribusi fiber Banyuwangi selatan yang dirancang untuk meminimalkan gangguan saat jam sibuk.",
    useCases: [
      "WiFi keluarga tanpa FUP di Kebaman, Bagorejo, dan Rejoagung",
      "Internet sekolah, pesantren, dan kantor desa di Parijatah Kulon & Wetan",
      "WiFi gaming dan belajar daring dengan ping stabil di Kepundungan dan Sumbersari",
    ],
    faqs: [
      {
        question: "Berapa lama estimasi pemasangan WiFi baru di Kecamatan Srono?",
        answer:
          "Estimasi instalasi di wilayah Srono adalah 1-2 hari kerja setelah pengecekan titik ODP dan penjadwalan bersama tim teknisi kami.",
      },
      {
        question: "Apakah teknisi siap datang jika ada gangguan kabel di area Srono?",
        answer:
          "Ya, tim teknisi lokal Banyuwangi kami siap menangani gangguan di lapangan serta memberikan dukungan pelanggan 24/7 via WhatsApp.",
      },
    ],
  },
  {
    slug: "muncar",
    name: "Muncar",
    headline: "Pasang WiFi & Internet Fiber di Muncar, Banyuwangi",
    description:
      "Internet fiber optik cepat untuk rumah, cold storage, pabrik, dan kantor di Kecamatan Muncar, Banyuwangi mulai Rp 100.000/bulan.",
    nearbyAreas: [
      "Blambangan",
      "Kedungrejo",
      "Kedungringin",
      "Kumendung",
      "Sumberberas",
      "Sumbersewu",
      "Tambakrejo",
      "Tembokrejo",
      "Wringinputih",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Melayani kebutuhan operasional industri perikanan, UMKM, hingga WiFi keluarga di Muncar dengan stabilitas tinggi dan tanpa FUP.",
    useCases: [
      "Internet dedicated pabrik, cold storage, dan kantor perikanan di Kedungrejo dan Tembokrejo",
      "WiFi rumah tangga tanpa FUP di Sumberberas, Blambangan, dan Sumbersewu",
      "Koneksi stabil untuk CCTV, toko, dan usaha logistik di Kecamatan Muncar",
    ],
    faqs: [
      {
        question: "Apakah Laros Net melayani internet bisnis untuk pabrik atau cold storage di Muncar?",
        answer:
          "Ya, kami melayani Internet Dedicated 1:1 mulai 100 Mbps hingga 1 Gbps+ dengan target SLA uptime 99,5%, opsi IP Publik Statis, dan jalur backup redundancy.",
      },
      {
        question: "Apakah warga di Sumberberas dan Tembokrejo bisa pasang WiFi paket rumah Rp 100 ribuan?",
        answer:
          "Bisa, selama lokasi masuk jangkauan ODP kami. Paket Basic 15 Mbps Rp 100.000/bulan sudah unlimited tanpa FUP.",
      },
    ],
  },
  {
    slug: "singojuruh",
    name: "Singojuruh",
    headline: "Pasang WiFi & Internet Fiber di Singojuruh, Banyuwangi",
    description:
      "Pasang WiFi fiber optik tanpa FUP di Kecamatan Singojuruh, Banyuwangi mulai Rp 100.000/bulan. Proses pendaftaran mudah langsung via WhatsApp.",
    nearbyAreas: [
      "Alasmalang",
      "Benelan Kidul",
      "Cantuk",
      "Gambor",
      "Gumirih",
      "Kemiri",
      "Lemahbangkulon",
      "Padang",
      "Singojuruh",
      "Singolatren",
      "Sumberbaru",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Jalur fiber menjangkau kawasan perdesaan dan jalan utama Singojuruh agar warga tetap bisa menikmati internet cepat setara perkotaan.",
    useCases: [
      "WiFi rumah dan belajar daring di Alasmalang, Cantuk, dan Singolatren",
      "Koneksi internet kantor desa, sekolah, dan UMKM di jalan utama Singojuruh",
      "Internet stabil untuk WFH dan hiburan keluarga di Benelan Kidul dan Sumberbaru",
    ],
    faqs: [
      {
        question: "Apakah pemasangan di wilayah perdesaan Singojuruh tetap menggunakan kabel fiber?",
        answer:
          "Ya, layanan kami menggunakan jaringan kabel fiber optik penuh hingga ke modem (ONT) di rumah pelanggan sehingga lebih tahan cuaca dibanding nirkabel.",
      },
      {
        question: "Bagaimana cara mendaftar pasang WiFi di Kecamatan Singojuruh?",
        answer:
          "Pilih paket yang diinginkan di halaman ini, isi formulir pendaftaran dengan alamat dan pin lokasi peta, lalu kirim langsung ke WhatsApp tim kami.",
      },
    ],
  },
  {
    slug: "kalibaru",
    name: "Kalibaru",
    headline: "Pasang WiFi & Internet Fiber di Kalibaru, Banyuwangi",
    description:
      "Layanan internet fiber optik stabil di Kecamatan Kalibaru, Banyuwangi untuk rumah tangga, sekolah, dan usaha mulai Rp 100.000/bulan.",
    nearbyAreas: [
      "Banyuanyar",
      "Kajarharjo",
      "Kalibaru Kulon",
      "Kalibaru Manis",
      "Kalibaru Wetan",
      "Kebonrejo",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Membawa koneksi internet kabel fiber optik yang tahan cuaca untuk wilayah pegunungan dan perkebunan di Kalibaru.",
    useCases: [
      "Internet fiber tahan cuaca untuk wilayah pegunungan di Kalibaru Kulon & Wetan",
      "WiFi penginapan, kafe, dan usaha perkebunan di Kajarharjo dan Banyuanyar",
      "Koneksi sekolah dan rumah tangga tanpa FUP di Kalibaru Manis dan Kebonrejo",
    ],
    faqs: [
      {
        question: "Apakah koneksi fiber di Kalibaru terpengaruh saat hujan atau kabut?",
        answer:
          "Kabel fiber optik menghantarkan sinyal cahaya melalui jalur terisolasi sehingga jauh lebih tahan terhadap cuaca hujan maupun kabut pegunungan.",
      },
      {
        question: "Apakah tersedia paket untuk sekolah atau kantor perkebunan di Kalibaru?",
        answer:
          "Tersedia layanan Dedicated Internet 1:1 dan paket Bisnis Pro dengan dukungan SLA serta monitoring 24/7.",
      },
    ],
  },
  {
    slug: "songgon",
    name: "Songgon",
    headline: "Pasang WiFi & Internet Fiber di Songgon, Banyuwangi",
    description:
      "Pasang WiFi fiber optik unlimited tanpa FUP di Kecamatan Songgon, Banyuwangi mulai Rp 100.000/bulan untuk rumah, destinasi wisata, dan kantor.",
    nearbyAreas: [
      "Balak",
      "Bangunsari",
      "Bayu",
      "Bedewang",
      "Parangharjo",
      "Songgon",
      "Sragi",
      "Sumberarum",
      "Sumberbulu",
    ],
    installEstimate: "1-2 hari kerja",
    highlight:
      "Mendukung konektivitas desa wisata, kafe alam, sekolah, dan rumah warga di Kecamatan Songgon dengan jaringan fiber optik terkelola.",
    useCases: [
      "WiFi destinasi wisata, kafe alam, dan penginapan di Sumberarum, Bayu, dan Sumberbulu",
      "Internet rumah unlimited tanpa FUP di Balak, Bangunsari, dan Bedewang",
      "Koneksi stabil untuk sekolah dan layanan publik di Parangharjo dan Sragi",
    ],
    faqs: [
      {
        question: "Apakah desa wisata di Songgon seperti Sumberarum dan Bayu bisa pasang WiFi fiber?",
        answer:
          "Bisa. Jaringan kami menjangkau area Songgon dan terus diperluas. Kirimkan lokasi peta Anda via WhatsApp untuk pengecekan jarak titik ODP terdekat.",
      },
      {
        question: "Paket apa yang cocok untuk kafe wisata atau homestay di Songgon?",
        answer:
          "Paket Premium 50 Mbps (Rp 200.000/bulan) cocok untuk pengunjung kafe agar bisa streaming dan upload konten lancar tanpa khawatir kuota FUP habis.",
      },
    ],
  },
];

