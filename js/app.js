(function () {
  "use strict";

  // Data
  var CATEGORIES = {
    nasional: {
      label: "Nasional",
      desc: "Peristiwa dan kebijakan yang menyangkut kehidupan masyarakat di seluruh Indonesia.",
    },
    politik: {
      label: "Politik",
      desc: "Kabar dari parlemen, pemerintahan, dan dinamika kebijakan publik.",
    },
    ekonomi: {
      label: "Ekonomi",
      desc: "Pasar, harga kebutuhan, dunia usaha, dan perkembangan ekonomi nasional.",
    },
    teknologi: {
      label: "Teknologi",
      desc: "Inovasi, jaringan, startup, dan keamanan digital yang memengaruhi keseharian.",
    },
    olahraga: {
      label: "Olahraga",
      desc: "Hasil pertandingan, persiapan atlet, dan kabar dari berbagai cabang olahraga.",
    },
    lifestyle: {
      label: "Lifestyle",
      desc: "Gaya hidup, kebiasaan baru, kuliner, dan tren yang sedang dibicarakan.",
    },
    pendidikan: {
      label: "Pendidikan",
      desc: "Kebijakan sekolah, beasiswa, guru, dan perkembangan dunia belajar.",
    },
    daerah: {
      label: "Daerah",
      desc: "Cerita dari kota dan kabupaten, dari Sabang sampai Merauke.",
    },
  };

  var PLACEHOLDER_IMAGE =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">' +
        '<rect width="800" height="450" fill="#D8D5CE"/>' +
        '<text x="400" y="235" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="700" fill="#67645E">NUSANTARA NEWS</text>' +
        "</svg>",
    );

  // Mengambil waktu saat ini secara real-time.
  function getNow() {
    return new Date();
  }

  // featured = tampil di bagian headline homepage, jadi tidak diulang di "Berita terbaru".
  var NEWS = [
    {
      id: 1,
      kategori: "nasional",
      featured: true,
      title: "BNPB: 2.505 KK Terdampak Banjir di Cilacap, 471 Jiwa Mengungsi",
      desc: "Banjir akibat hujan lebat sejak 27 November merendam enam kecamatan di Kabupaten Cilacap, Jawa Tengah.",
      author: "M. Riezko Bima Elko Prasetyo",
      date: "2026-11-30T17:44",
      read: 3,
      photo: "assets/images/berita-01-banjir-cilacap.jpg",
      alt: "Pejabat BNPB memaparkan data banjir Cilacap dalam konferensi pers daring",
      credit:
        "Berton Panjaitan memaparkan data banjir dalam konferensi pers BNPB. Foto: ANTARA/Tri Meilani Ameliya",
      body: [
        "Badan Nasional Penanggulangan Bencana (BNPB) menyampaikan bahwa 2.505 kepala keluarga terdampak banjir di Kabupaten Cilacap, Jawa Tengah. Banjir dipicu hujan lebat yang mulai turun sejak 27 November 2026 dan menggenangi enam kecamatan.",
        "Sebanyak 471 jiwa mengungsi. Petugas gabungan yang dikoordinasikan BPBD Cilacap mendampingi warga terdampak di lapangan. Menurut Direktorat Pengendalian Operasi BNPB, sedikitnya 832 rumah terendam, selain sekolah, ruko, dan lahan persawahan.",
        "Kerusakan juga terjadi pada empat titik tanggul sungai, sementara ruas jalan provinsi yang menghubungkan Cilacap dan Jeruklegi ikut terdampak. Informasi ini disampaikan dalam konferensi pers daring dari Jakarta pada Senin (30/11).",
      ],
      quote: {
        text: "2.505 kepala keluarga terdampak yang tersebar di enam kecamatan, 471 jiwa mengungsi.",
        by: "Berton Panjaitan, Plt. Kepala Pusat Data, Informasi, dan Komunikasi Kebencanaan BNPB",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888643/bnpb-2505-kk-korban-banjir-di-cilacap-dalam-pendampingan-petugas",
      },
    },
    {
      id: 2,
      kategori: "politik",
      featured: true,
      title: "Baleg DPR Setujui RUU Masyarakat Adat Jadi Usul Inisiatif DPR",
      desc: "Rancangan yang terdiri atas 16 bab dan 62 pasal itu sudah 18 tahun berada dalam daftar prolegnas.",
      author: "Fath Putra Mulya",
      date: "2026-11-30T15:38",
      read: 4,
      photo: "assets/images/berita-02-ruu-masyarakat-adat.jpg",
      alt: "Wakil Ketua DPR memimpin rapat pleno Baleg tentang RUU Masyarakat Adat di Gedung DPR",
      credit:
        "Sturman Panjaitan memimpin rapat pleno Baleg DPR, Jakarta (30/11/2026). Foto: ANTARA/Fath Putra Mulya (kredit YouTube TVR Parlemen)",
      body: [
        "Badan Legislasi (Baleg) DPR menyetujui hasil penyusunan Rancangan Undang-Undang (RUU) Masyarakat Adat untuk dilanjutkan sebagai usul inisiatif DPR. Keputusan diambil dalam rapat pleno di Gedung DPR, Jakarta, Senin (30/11), setelah seluruh fraksi menyampaikan pandangan mini.",
        "Panitia kerja menyepakati tujuh pokok pengaturan dalam rancangan yang terdiri atas 16 bab dan 62 pasal tersebut. Isinya mencakup mekanisme pengakuan masyarakat adat, penegasan hak-hak mereka, penyelesaian sengketa, perlindungan dari ancaman dan kekerasan, sistem informasi terpadu, serta kelanjutan pengakuan bagi masyarakat adat yang sudah ditetapkan pemerintah daerah.",
        "Panja menilai RUU ini telah memenuhi syarat formal dan prosedur pembentukan peraturan perundang-undangan. Rancangan tersebut sudah masuk program legislasi nasional selama 18 tahun tanpa berhasil diselesaikan.",
      ],
      quote: {
        text: "Ini adalah amanat konstitusi yang tertinggal, utang sejarah yang harus kita lunasi.",
        by: "Martin Manurung, Ketua Panja RUU Masyarakat Adat dan Wakil Ketua Baleg DPR",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888203/baleg-setujui-ruu-masyarakat-adat-jadi-usul-inisiatif-dpr",
      },
    },
    {
      id: 3,
      kategori: "ekonomi",
      featured: true,
      title: "Kemenkeu Yakin Ekonomi Indonesia 2026 Tumbuh 5,5–5,6 Persen",
      desc: "Realisasi pertumbuhan hingga kuartal III 2026 mencapai 5,47 persen, di atas target APBN sebesar 5,4 persen.",
      author: "Rizka Khaerunnisa",
      date: "2026-11-30T14:53",
      read: 3,
      photo: "assets/images/berita-03-pertumbuhan-ekonomi-2026.jpg",
      alt: "Pejabat Kemenkeu berbicara dalam talkshow Dialog Penting di Jakarta",
      credit:
        'Hidayat Amir dalam talkshow "Dialog Penting" Garuda TV, Jakarta (30/11/2026). Foto: ANTARA/Rizka Khaerunnisa',
      body: [
        "Kementerian Keuangan memperkirakan pertumbuhan ekonomi Indonesia sepanjang 2026 berada di kisaran 5,5–5,6 persen. Angka itu lebih tinggi dari target dalam APBN 2026 sebesar 5,4 persen, sementara realisasi hingga kuartal III 2026 tercatat 5,47 persen.",
        "Plt. Direktur Jenderal Strategi Ekonomi dan Fiskal Kemenkeu, Hidayat Amir, menyebut beberapa faktor pendorong, di antaranya belanja pemerintah yang dipercepat sejak awal tahun sehingga efek penggandanya lebih cepat terasa. Konsumsi rumah tangga juga tumbuh di atas 5 persen dan investasi tumbuh positif.",
        "Di sisi lain, kinerja ekspor dan impor masih tertekan oleh ketidakpastian ekonomi global. Pemerintah masih menunggu data pertumbuhan kuartal IV sebelum angka setahun penuh dipastikan.",
      ],
      quote: {
        text: "Kita cukup confident bahwa sampai full year nanti bisa tumbuh di angka 5,5–5,6 persen.",
        by: "Hidayat Amir, Plt. Dirjen Strategi Ekonomi dan Fiskal Kemenkeu",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888047/kemenkeu-yakin-pertumbuhan-ekonomi-sepanjang-2026-bisa-56-persen",
      },
    },
    {
      id: 4,
      kategori: "pendidikan",
      featured: true,
      title:
        "Kemenag Buka Seleksi 5.840 Formasi CPNS Dosen di 76 Kampus Keagamaan Negeri",
      desc: "Pendaftaran dibuka 27 November hingga 21 Desember 2026 melalui portal SSCASN BKN tanpa dipungut biaya.",
      author: "Asep Firmansyah",
      date: "2026-11-30T16:28",
      read: 4,
      photo: "assets/images/berita-04-cpns-dosen-ptkn.jpg",
      alt: "Sekretaris Jenderal Kementerian Agama Kamaruddin Amin",
      credit: "Sekjen Kemenag Kamaruddin Amin. Foto: ANTARA/HO-Kemenag",
      body: [
        "Kementerian Agama membuka seleksi CPNS dengan total 5.840 formasi, seluruhnya untuk dosen di 76 Perguruan Tinggi Keagamaan Negeri (PTKN). Rinciannya, 4.823 formasi di 41 universitas, 776 formasi di 24 institut, dan 241 formasi di 11 sekolah tinggi keagamaan negeri.",
        "Pendaftaran dilakukan secara daring melalui SSCASN BKN pada 27 November hingga 21 Desember 2026. Pelamar hanya boleh memilih satu instansi dan satu jenis formasi, dan seluruh tahapan seleksi tidak dipungut biaya.",
        "Seleksi administrasi berlangsung hingga 4 Januari 2027, disusul Seleksi Kompetensi Dasar (SKD) pada Februari 2027 dan Seleksi Kompetensi Bidang (SKB) pada Maret–April 2027. Pengumuman hasil akhir dijadwalkan pada 15–20 April 2027.",
      ],
      quote: {
        text: "Kelulusan pelamar ditentukan oleh kemampuan dan kompetensi pelamar.",
        by: "Kamaruddin Amin, Sekretaris Jenderal Kemenag",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888399/kemenag-buka-seleksi-5840-formasi-cpns-dosen-ptkn",
      },
    },
    {
      id: 5,
      kategori: "daerah",
      featured: true,
      title: "Polisi Amankan 172 Orang Usai Kerusuhan di Polresta Malang Kota",
      desc: "Sebanyak 101 pria dewasa dibawa ke Polda Jatim, sementara orang tua dari 63 anak di bawah umur dipanggil untuk pembinaan.",
      author: "Avirista Midaada",
      date: "2026-11-30T00:10",
      read: 4,
      photo: "assets/images/berita-05-kerusuhan-polresta-malang.jpg",
      alt: "Polisi mengawal terduga pelaku kerusuhan Polresta Malang menuju Polda Jawa Timur",
      credit:
        "Terduga pelaku kerusuhan dibawa ke Polda Jatim. Foto: Okezone/Avirista Midaada",
      body: [
        "Polisi mengamankan 172 orang setelah kerusuhan yang melibatkan massa di sekitar Polresta Malang Kota, Jawa Timur. Kerusuhan berlangsung sejak Sabtu malam (28/11) hingga dini hari Minggu (29/11). Dari jumlah tersebut, 101 orang adalah pria dewasa, 8 perempuan, dan 63 anak di bawah umur.",
        "Ratusan orang sempat mengepung kantor Polresta Malang Kota di Jalan Jaksa Agung Suprapto, membakar pembatas jalan dan rambu, serta merusak fasilitas umum. Situasi baru terkendali sekitar pukul 03.00 WIB setelah personel gabungan TNI dan Polri diturunkan.",
        "Ke-101 pria dewasa dibawa ke Mapolda Jawa Timur untuk diperiksa lebih lanjut, sedangkan orang tua dari anak-anak dipanggil untuk dipertemukan dan menjalani pembinaan. Pemberitaan Okezone mengaitkan peristiwa ini dengan kematian seorang pelajar SMA di Kota Malang, tetapi pemicu pastinya belum dijelaskan secara rinci.",
      ],
      quote: {
        text: "101 orang laki-laki dewasa akan kami bawa ke Polda Jatim untuk dilakukan pemeriksaan lebih lanjut.",
        by: "Kombes Pol Jules Abraham Abast, Kabid Humas Polda Jawa Timur",
      },
      source: {
        name: "Okezone",
        url: "https://news.okezone.com/read/2026/11/30/340/3256964/101-terduga-pelaku-penyerangan-polresta-malang-dibawa-ke-polda-jatim",
      },
    },
    {
      id: 6,
      kategori: "teknologi",
      title:
        "Bakom Usul Tiang dan Menara PLN Dipakai untuk Atasi Blank Spot di Daerah Bencana",
      desc: "Kepala Bakom ingin tiang listrik PLN dipasangi penguat sinyal tanpa menunggu alokasi anggaran Komdigi.",
      author: "Prisca Triferna Violleta dan Rio Feisal",
      date: "2026-11-30T12:59",
      read: 3,
      image: "assets/images/berita-06-bakom-menara-pln.jpg",
      photo: "assets/images/berita-06-bakom-menara-pln.jpg",
      alt: "Kepala Badan Komunikasi Pemerintah Syahganda Nainggolan",
      credit: "Kepala Bakom RI Syahganda Nainggolan. Foto: ANTARA/HO-Bakom RI",
      body: [
        "Kepala Badan Komunikasi Pemerintah (Bakom) RI Syahganda Nainggolan mengusulkan pemanfaatan tiang dan menara listrik PLN untuk memasang penguat sinyal di wilayah rawan bencana yang belum terjangkau jaringan seluler (blank spot). Usulan itu disampaikan dalam rapat koordinasi di Kementerian Dalam Negeri, Jakarta, menindaklanjuti arahan Presiden Prabowo Subianto soal penanganan dan antisipasi bencana.",
        "Syahganda mengaku telah berdiskusi dengan Direktur PLN Suroso agar tiang-tiang listrik dapat dipinjam tanpa harus menunggu alokasi anggaran Komdigi. Ia juga berencana bertemu direksi Telkomsel serta melibatkan perusahaan swasta dan BUMN yang memiliki menara atau tiang yang sesuai.",
        "Ia mencontohkan terputusnya komunikasi saat banjir di Aceh dan Sumatra tahun lalu yang disebabkan rusaknya infrastruktur jaringan.",
      ],
      quote: {
        text: "Kita akan cari akal agar sesingkat-singkatnya.",
        by: "Syahganda Nainggolan, Kepala Bakom RI",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5887727/bakom-usul-gunakan-menara-pln-atasi-blank-spot-di-daerah-bencana",
      },
    },
    {
      id: 7,
      kategori: "olahraga",
      title:
        "FIFA Kucurkan Rp204 Miliar untuk Sepak Bola Indonesia pada 2023–2026",
      desc: "Dana sekitar 11,1 juta dolar AS itu antara lain untuk Pusat Latihan Nasional PSSI di IKN, pembinaan usia muda, dan sepak bola putri.",
      author: "Zaro Ezza Syachniar",
      date: "2026-11-30T15:49",
      read: 3,
      image: "assets/images/berita-07-fifa-dana-sepak-bola.jpg",
      photo: "assets/images/berita-07-fifa-dana-sepak-bola.jpg",
      alt: "Kantor FIFA di Jakarta",
      credit: "Ilustrasi kantor FIFA. Foto: ANTARA FOTO/Hafidz Mubarak A",
      body: [
        "FIFA menyalurkan dana sekitar 11,1 juta dolar AS atau setara Rp204 miliar untuk pengembangan sepak bola Indonesia sepanjang 2023–2026, menurut keterangan PSSI. Sebagian besar, sekitar 5,5 juta dolar AS (Rp99,1 miliar), disalurkan lewat FIFA Forward Programme untuk Pusat Latihan Nasional PSSI di Ibu Kota Nusantara (IKN) yang meraih FIFA Forward Gold Award.",
        "Dana lain dipakai untuk pengembangan bakat usia muda, pendidikan dan lisensi pelatih, sepak bola putri, program Football for Schools dengan lebih dari 200 ribu bola yang dikirim, dua lapangan mini FIFA Arena di Ciputat dan Jakarta Barat, serta FIFA Boots for All.",
        "Untuk periode 2027–2030, FIFA mengusulkan pendanaan 25 juta dolar AS (sekitar Rp459 miliar) per asosiasi anggota, termasuk PSSI, dengan syarat persetujuan formal dan pemenuhan ketentuan.",
      ],
      quote: {
        text: "Pendanaan sebesar Rp204 miliar sepanjang periode 2023–2026 merupakan bentuk keseriusan FIFA.",
        by: "Lead Manager FIFA Indonesia Office (FIO)",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888243/fifa-kucurkan-rp204-miliar-untuk-sepak-bola-indonesia-pada-2023-2026",
      },
    },
    {
      id: 8,
      kategori: "lifestyle",
      title:
        'Tren "Men of Fajr" Viral, Anak Muda Ramai-Ramai Salat Subuh Berjamaah di Masjid',
      desc: "Video anak laki-laki dan remaja berjalan bersama ke masjid untuk salat Subuh menuai respons positif warganet.",
      author: "Muhammad Sukardi",
      date: "2026-11-30T16:27",
      read: 3,
      image: "assets/images/berita-08-men-of-fajr.jpg",
      photo: "assets/images/berita-08-men-of-fajr.jpg",
      alt: "Ilustrasi anak laki-laki berjalan bersama menuju masjid saat subuh",
      credit: "Ilustrasi AI. Foto: iNews.id",
      body: [
        "Gerakan Men of Fajr, juga disebut Rijal al-Fajr, ramai di media sosial setelah beredar video anak laki-laki dan remaja berjalan bersama menuju masjid untuk salat Subuh berjamaah. Gerakan ini mengajak anak muda laki-laki bangun lebih awal dan menunaikan salat Subuh berjamaah di masjid.",
        "Banyak warganet memberi tanggapan positif dan menilainya sebagai contoh yang menginspirasi untuk menghidupkan kembali tradisi salat berjamaah di kalangan generasi muda.",
        "Deskripsi halaman iNews.id menyebut tren ini bermula dari enam anak di Aljazair, lalu menyebar ke sejumlah negara.",
      ],
      source: {
        name: "iNews.id",
        url: "https://www.inews.id/lifestyle/muslim/men-of-fajr-viral-di-medsos-gerakan-anak-muda-ramaikan-masjid-saat-subuh",
      },
    },
    {
      id: 9,
      kategori: "daerah",
      title:
        "Ambulans Desa di Tuban Dirusak dan Dibakar Massa Buntut Kecelakaan Motor",
      desc: "Warga Desa Sidonganti mempertanyakan mengapa korban kecelakaan tidak diantar memakai mobil siaga desa.",
      author: "Tim iNews Media Group",
      date: "2026-11-30T04:00",
      read: 3,
      photo: "assets/images/berita-09-ambulans-desa-tuban.jpg",
      alt: "Ambulans desa yang dibakar massa di Tuban, Jawa Timur",
      credit: "Ambulans desa yang dibakar massa. Foto: Okezone",
      body: [
        "Sebuah mobil siaga desa atau ambulans di Desa Sidonganti, Kecamatan Kerek, Kabupaten Tuban, Jawa Timur, dirusak lalu dibakar massa pada Minggu (29/11). Peristiwa itu berawal dari kecelakaan sepeda motor di depan balai desa.",
        "Warga yang berkumpul mempertanyakan mengapa korban kecelakaan tidak diantar memakai mobil siaga desa. Pihak desa lalu mencari sopir ambulans yang saat itu sedang berada di ladang.",
        "Setelah dirusak, kendaraan ditarik hingga Jembatan Banyuurip dan dibakar di sana. Tidak ada laporan korban jiwa dalam peristiwa pembakaran tersebut, tetapi fasilitas desa untuk layanan darurat itu hangus.",
      ],
      quote: {
        text: "Setelah dirusak dan akhirnya digeret sampai ke Jembatan Banyuurip, akhirnya sekarang dibakar.",
        by: "Ahmadi, Kepala Desa Sidonganti",
      },
      source: {
        name: "Okezone",
        url: "https://news.okezone.com/read/2026/11/30/340/3256985/ambulans-dibakar-massa-dan-dilempar-ke-sungai-buntut-korban-kecelakaan-ditelantarkan",
      },
    },
    {
      id: 10,
      kategori: "ekonomi",
      title: "BPOM Lepas Ekspor Perdana Cendol Kaleng dari Bali ke Belanda",
      desc: "Produsen UMKM asal Denpasar mengirim 75 ribu kaleng dan menargetkan pasar seluruh Eropa.",
      author: "Dewa Ketut Sudiarta Wiguna",
      date: "2026-11-30T14:16",
      read: 3,
      photo: "assets/images/berita-10-ekspor-cendol-belanda.jpg",
      alt: "Kepala BPOM bersama pelaku UMKM melepas ekspor perdana cendol kaleng di Denpasar",
      credit:
        "Taruna Ikrar (ketiga dari kanan) melepas ekspor perdana cendol kaleng di Denpasar, Bali (30/11/2026). Foto: ANTARA/Dewa Ketut Sudiarta Wiguna",
      body: [
        "Badan Pengawas Obat dan Makanan (BPOM) melepas ekspor perdana minuman cendol dalam kaleng dari pelaku UMKM di Denpasar, Bali, ke Belanda pada Senin (30/11). Menurut produsen, sebanyak 75 ribu kaleng diekspor dalam pengiriman perdana ini.",
        "Kepala BPOM menilai ekspor tersebut menunjukkan produk UMKM mampu naik kelas dan menembus pasar internasional. Pendampingan BPOM mencakup tata cara pengolahan pangan, jejaring usaha, akses permodalan, dan jaminan produk.",
        "Produsen, perusahaan Akusara Adhidrawa Rasa dengan merek Cendol18, menargetkan ekspor ke seluruh Eropa.",
      ],
      quote: {
        text: "Cendol18 ini saya kira yang pertama tembus ke pasar Eropa, khususnya Belanda.",
        by: "Taruna Ikrar, Kepala BPOM RI",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5887915/bpom-lepas-ekspor-perdana-minuman-cendol-dari-bali-ke-belanda",
      },
    },
    {
      id: 11,
      kategori: "pendidikan",
      title: "Sekolah Rakyat Baru di Kaltim Disiapkan Tampung 6.000 Siswa",
      desc: "Tiga lokasi di Kutai Kartanegara, Penajam Paser Utara, dan Bontang dirancang masing-masing untuk 2.000 siswa.",
      author: "Ahmad Rifandi",
      date: "2026-11-30T13:15",
      read: 3,
      image: "assets/images/berita-11-sekolah-rakyat-kaltim.jpg",
      photo: "assets/images/berita-11-sekolah-rakyat-kaltim.jpg",
      alt: "Kegiatan siswa di Sekolah Rakyat Terintegrasi 58 Kalimantan Timur di Samarinda",
      credit:
        "Kegiatan siswa di Sekolah Rakyat Terintegrasi 58 Kalimantan Timur, Samarinda. Foto: ANTARA/Ahmad Rifandi",
      body: [
        "Pemerintah Provinsi Kalimantan Timur memproyeksikan tiga lokasi Sekolah Rakyat baru yang siap menampung sekitar 6.000 siswa dari keluarga kurang mampu. Lokasinya berada di Desa Bukit Biru (Kutai Kartanegara), Penajam Paser Utara, dan Kota Bontang, masing-masing dirancang untuk 2.000 siswa jenjang SD hingga SMP.",
        "Lahan di Bukit Biru sudah siap, sedangkan dokumen analisis mengenai dampak lingkungan (AMDAL) ditargetkan rampung Desember 2026 oleh Kementerian Pekerjaan Umum. Pembangunan fisik didanai Kementerian PU bersama Kementerian Sosial, dengan prioritas penerima dari keluarga desil 1 dan desil 2.",
        "Sekolah Rakyat Palaran yang telah beroperasi saat ini menampung 489 peserta didik dan berencana menambah 90 siswa baru.",
      ],
      quote: {
        text: "Kami berkomitmen mendampingi anak-anak dari keluarga rentan.",
        by: "Jaya Mualimin, Kepala Dinas Sosial Kaltim",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5887771/sekolah-rakyat-baru-di-kaltim-siap-tampung-6000-siswa",
      },
    },
    {
      id: 12,
      kategori: "nasional",
      title:
        "Setahun Menata Kembali Sumatera: Rp12,34 Triliun Disalurkan untuk Pemulihan",
      desc: "Jalan nasional terdampak banjir bandang dan longsor di Aceh, Sumatera Barat, dan Sumatera Utara disebut telah kembali berfungsi.",
      author: "Tri Meilani Ameliya",
      date: "2026-11-30T14:21",
      read: 4,
      photo: "assets/images/berita-12-setahun-sumatera.jpg",
      alt: "Alat berat memindahkan batu fondasi untuk pembangunan hunian tetap di Padang",
      credit:
        "Arsip: pembangunan hunian tetap di Balai Gadang, Padang (29/10/2026). Foto: ANTARA FOTO/Fitra Yogi",
      body: [
        "Setahun setelah banjir bandang dan tanah longsor merusak ribuan rumah dan fasilitas umum di Aceh, Sumatera Barat, dan Sumatera Utara, lumpur di jalan sudah bersih, meski sebagian jejak bencana masih terlihat.",
        "Pemerintah membentuk Satuan Tugas Percepatan Rehabilitasi dan Rekonstruksi Pascabencana Sumatera. Hingga November 2026, dana Rp12,34 triliun telah disalurkan kepada pemerintah daerah di tiga provinsi tersebut, dan seluruh jalan nasional yang terdampak disebut sudah kembali berfungsi.",
        "Bantuan juga mengalir dari masyarakat di berbagai daerah. Dokumentasi ANTARA pada akhir Oktober 2026 memperlihatkan pembangunan hunian tetap di kawasan Balai Gadang, Padang.",
      ],
      quote: {
        text: "Banyak kemajuan telah dicapai, tetapi masih ada pekerjaan besar yang harus diselesaikan.",
        by: "Fifi Aleyda Yahya, Dirjen Komunikasi Publik dan Media Kemkomdigi",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5887955/setahun-menata-kembali-sumatera",
      },
    },
    {
      id: 13,
      kategori: "ekonomi",
      title: "Bulog Salurkan 294 Ribu Ton Jagung SPHP untuk Jaga Harga Telur",
      desc: "Jagung dijual Rp5.000 per kilogram di gudang Bulog untuk membantu peternak ayam petelur skala kecil.",
      author: "Muhammad Harianto",
      date: "2026-11-30T15:26",
      read: 3,
      image: "assets/images/berita-13-bulog-jagung-sphp.jpg",
      photo: "assets/images/berita-13-bulog-jagung-sphp.jpg",
      alt: "Direktur Utama Perum Bulog dalam kegiatan panen jagung",
      credit:
        "Dirut Perum Bulog Ahmad Rizal Ramdhani (kanan) dalam kegiatan panen jagung. Foto: ANTARA/HO-Bulog",
      body: [
        "Perum Bulog mencatat realisasi penyaluran jagung program Stabilisasi Pasokan dan Harga Pangan (SPHP) sepanjang 2026 mencapai 294.046 ton. Program ini bertujuan meringankan biaya pakan bagi peternak ayam, terutama peternak petelur skala kecil, sekaligus menjaga pasokan dan harga telur nasional.",
        "Pemerintah menetapkan alokasi total 391.680 ton untuk 2026. Pada tahap pertama, 228.580 ton dari alokasi 241.688 ton (94,58 persen) telah tersalurkan, sedangkan pada tahap kedua baru 65.466 ton dari tambahan alokasi 149.992 ton.",
        "Harga jagung SPHP dipatok Rp5.000 per kilogram bila diambil di gudang Bulog, dan maksimal Rp5.500 per kilogram jika diantar ke peternak melalui koperasi atau distributor resmi.",
      ],
      quote: {
        text: "Realisasi penyaluran jagung SPHP sepanjang 2026 telah mencapai 294.046 ton.",
        by: "Ahmad Rizal Ramdhani, Direktur Utama Perum Bulog",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888155/bulog-salurkan-294-ribu-ton-jagung-sphp-jaga-harga-telur-nasional",
      },
    },
    {
      id: 14,
      kategori: "ekonomi",
      title: "LPS Siapkan 101 Personel untuk Program Penjaminan Polis Asuransi",
      desc: "Program ditargetkan berjalan pada pertengahan 2027; undang-undang mewajibkan pelaksanaannya paling lambat Januari 2028.",
      author: "Aria Ananda",
      date: "2026-11-30T17:44",
      read: 3,
      photo: "assets/images/berita-14-lps-penjaminan-polis.jpg",
      alt: "Wakil Ketua Dewan Komisioner LPS dalam konferensi pers di Jakarta",
      credit:
        "Farid Azhar Nasution dalam konferensi pers penetapan tingkat bunga penjaminan LPS, Jakarta (30/11/2026). Foto: ANTARA/Aria Ananda",
      body: [
        "Lembaga Penjamin Simpanan (LPS) menyiapkan 101 personel untuk menjalankan Program Penjaminan Polis asuransi. Sebanyak 75 orang ditempatkan di fungsi inti asuransi dan 26 orang di fungsi pendukung.",
        "Program ini ditargetkan mulai berjalan pada pertengahan 2027. Undang-undang mewajibkan pelaksanaannya paling lambat Januari 2028. LPS juga telah merekrut tenaga aktuaris secara khusus.",
        "Keterangan ini disampaikan Wakil Ketua Dewan Komisioner LPS dalam konferensi pers penetapan tingkat bunga penjaminan di Jakarta, Senin (30/11).",
      ],
      quote: {
        text: "Pertengahan tahun 2027 sudah bisa dimulai atau selambat-lambatnya akhir tahun 2027.",
        by: "Farid Azhar Nasution, Wakil Ketua Dewan Komisioner LPS",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888647/lps-siapkan-101-personel-untuk-program-penjaminan-polis-asuransi",
      },
    },
    {
      id: 15,
      kategori: "teknologi",
      title:
        "BAKTI: Internet Satelit SATRIA-1 Jaga Konektivitas Wilayah Pascabencana Sumatera",
      desc: "Sebanyak 621 lokasi akses internet tersedia di wilayah terdampak banjir di Aceh, Sumatera Utara, dan Sumatera Barat.",
      author: "Livia Kristianti",
      date: "2026-11-30T15:46",
      read: 4,
      image: "assets/images/berita-15-bakti-satria1-sumatera.jpg",
      photo: "assets/images/berita-15-bakti-satria1-sumatera.jpg",
      alt: "Pekerja menyelesaikan antena stasiun bumi satelit di Aceh Besar",
      credit:
        "Arsip: pekerja menyelesaikan antena stasiun bumi satelit PSN di Aceh Besar (19/5/2024). Foto: ANTARA",
      body: [
        "BAKTI Kementerian Komunikasi dan Digital menyatakan satelit SATRIA-1 berperan menjaga konektivitas digital dan layanan publik di wilayah pascabencana Sumatera. Layanan internet berbasis SATRIA-1 mampu mencapai 20 Mbps per lokasi.",
        "Pada fase tanggap darurat, 20 titik akses internet darurat disiagakan di wilayah banjir Aceh, Sumatera Utara, dan Sumatera Barat, bekerja sama dengan BNPB, BPBD, dan Basarnas. BAKTI menyediakan total 621 lokasi akses internet di wilayah terdampak, sebagian besar melayani sektor pendidikan dan kantor pemerintahan.",
        "Evaluasi pada 1–31 Oktober 2026 mencatat 378 titik (60,9 persen) berutilisasi tinggi dengan total 124.183 pengguna: Aceh (254 lokasi, 77.320 pengguna), Sumatera Utara (104 lokasi, 38.759 pengguna), dan Sumatera Barat (20 lokasi, 8.104 pengguna).",
      ],
      quote: {
        text: "Ketersediaan akses telekomunikasi pada awal bencana dapat meningkatkan kecepatan faktor pemulihan pascabencana.",
        by: "Darien Aldiano, Plt. Direktur Operasi Infrastruktur dan TI BAKTI Kemkomdigi",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888231/bakti-ungkap-peran-satria-1-jaga-konektivitas-pascabencana-sumatera",
      },
    },
    {
      id: 16,
      kategori: "teknologi",
      title:
        "BSSN Koordinasikan Penanganan Insiden Siber yang Menimpa Layanan Mekari Jurnal",
      desc: "Sebagian besar layanan Mekari dinonaktifkan sementara; sejumlah perusahaan sempat kesulitan memproses penggajian.",
      author: "Sri Dewi Larasati dan Farhan Arda Nugraha",
      date: "2026-11-29T13:09",
      read: 4,
      photo: "assets/images/berita-16-insiden-siber-mekari.jpg",
      alt: "Ilustrasi ketahanan siber",
      credit: "Ilustrasi ketahanan siber. Foto: ANTARA/HO-Synology",
      body: [
        "Badan Siber dan Sandi Negara (BSSN) mengoordinasikan penanganan insiden keamanan siber yang dilaporkan penyedia layanan penggajian dan akuntansi Mekari Jurnal. Pemberitahuan insiden dikirim Mekari lewat surel pada Jumat (27/11).",
        "Lewat Instagram pada 25 November, Mekari menyatakan tim keamanannya menemukan aktivitas tidak biasa yang ternyata serangan siber dari luar. Sebagai langkah pencegahan, sebagian besar layanan dinonaktifkan sementara. Pengguna mengeluhkan gangguan di media sosial dan beberapa perusahaan sempat kesulitan memproses gaji tepat waktu.",
        "BSSN menyebut Mekari masih melakukan investigasi mandiri dan menawarkan laporan lanjutan setelah layanan pulih dan investigasi forensik selesai. BSSN mengimbau penyedia layanan digital memperkuat audit, tata kelola keamanan informasi, dan penanganan insiden, termasuk pencadangan dan pemulihan data.",
      ],
      quote: {
        text: "BSSN menindaklanjuti informasi tersebut sesuai dengan tugas dan kewenangannya.",
        by: "Dr. Prabaswari, Juru Bicara BSSN",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5886175/bssn-koordinasikan-penanganan-insiden-keamanan-siber-mekari",
      },
    },
    {
      id: 17,
      kategori: "olahraga",
      title: "Dewa United Hajar PSM Makassar 3-0 pada Pekan ke-11 Super League",
      desc: "Tiga gol tercipta dari Taisei Marukawa, Pedro Carvalho, dan Alfharezzi Buffon; PSM bermain dengan sepuluh pemain sejak babak pertama.",
      author: "Hendri Sukma Indrawan",
      date: "2026-11-28T22:12",
      read: 3,
      image: "assets/images/berita-17-dewa-united-psm.jpg",
      photo: "assets/images/berita-17-dewa-united-psm.jpg",
      alt: "Pemain PSM Makassar dan Dewa United berebut bola",
      credit:
        "Dusan Lagator (PSM) dan Pedro Augusto (Dewa United) berebut bola. Foto: ANTARA FOTO/Hasrul Said",
      body: [
        "Dewa United mengalahkan PSM Makassar 3-0 pada pekan ke-11 Super League 2026/2027 di Stadion BJ Habibie, Parepare, Sabtu (28/11). Tiga gol dicetak Taisei Marukawa (menit ke-18), Pedro Carvalho (menit ke-31), dan Alfharezzi Buffon (menit ke-57).",
        "PSM harus bermain dengan sepuluh pemain sejak babak pertama setelah Resky Fandi diganjar kartu merah langsung lewat tinjauan VAR akibat tekel berbahaya terhadap Alta Ballah.",
        "Menurut laporan ANTARA, hasil ini membuat Dewa United berada di posisi kedua dengan 23 poin, terpaut dua poin dari Persija di puncak klasemen, sedangkan PSM berada di peringkat ke-12 dengan 11 poin.",
      ],
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5885531/dewa-united-raih-tiga-poin-setelah-hajar-psm-makassar-3-0",
      },
    },
    {
      id: 18,
      kategori: "olahraga",
      title: "DPRD DKI Harap Persija Beri Kado Juara Sambut Lima Abad Jakarta",
      desc: "Persija genap berusia 98 tahun; anggota DPRD DKI berharap momentum ini memperkuat kekompakan tim.",
      author: "Arief Setyadi",
      date: "2026-11-30T09:05",
      read: 2,
      photo: "assets/images/berita-18-persija-hut-98.jpg",
      alt: "Anggota DPRD DKI Jakarta Fraksi PKS Nabila Alhabsyi",
      credit:
        "Anggota DPRD DKI Jakarta Fraksi PKS, Nabila Alhabsyi. Foto: Ist/Okezone",
      body: [
        "Anggota DPRD DKI Jakarta dari Fraksi PKS, Nabila Alhabsyi, berharap Persija Jakarta meraih gelar juara ketika Jakarta memasuki usia lima abad. Harapan itu disampaikan bertepatan dengan hari jadi ke-98 klub tersebut.",
        "Ia menyebut hari jadi itu dapat menjadi momentum untuk memperkuat kekompakan tim, meningkatkan kualitas permainan, dan mengumpulkan lebih banyak prestasi di kompetisi nasional.",
      ],
      quote: {
        text: "Menjelang usia lima abad Jakarta, semoga Persija bisa menghadirkan kado istimewa berupa torehan juara.",
        by: "Nabila Alhabsyi, anggota DPRD DKI Jakarta Fraksi PKS",
      },
      source: {
        name: "Okezone",
        url: "https://news.okezone.com/read/2026/11/30/338/3257007/dprd-dki-harap-persija-beri-kado-juara-sambut-lima-abad-jakarta",
      },
    },
    {
      id: 19,
      kategori: "olahraga",
      title:
        "Malaysia Terbuka Tambah Cabang Olahraga SEA Games 2027 Usai Diplomasi Prabowo",
      desc: "Perdana Menteri Anwar Ibrahim menyatakan tidak keberatan selama usulan disetujui Federasi SEA Games (SEAGF).",
      author: "Muhammad Ramdan",
      date: "2026-11-28T20:28",
      read: 3,
      photo: "assets/images/berita-19-sea-games-2027-cabang.jpg",
      alt: "Atlet panjat tebing Indonesia Puja Lestari pada final speed putri SEA Games 2025",
      credit:
        "Ilustrasi: Puja Lestari (kiri) pada final speed putri SEA Games 2025, Bangkok (13/12/2025). Foto: ANTARA FOTO/Nova Wahyudi",
      body: [
        "Perdana Menteri Malaysia Anwar Ibrahim menyatakan Malaysia terbuka terhadap penambahan cabang olahraga pada SEA Games 2027 setelah diplomasi Presiden Prabowo Subianto. Menurut Anwar, Malaysia tidak keberatan dengan usulan Indonesia, terutama untuk cabang Olimpiade, selama disetujui Federasi SEA Games (SEAGF).",
        "Anwar mengatakan Prabowo secara pribadi meminta dua atau tiga cabang yang diusulkan Indonesia dipertandingkan. Pernyataan itu disampaikan saat peluncuran Hari Olahraga Nasional 2026 di Sirkuit Internasional Sepang, Malaysia.",
        "Sebelumnya, Menpora Erick Thohir mengirim surat kepada SEAGF dan kementerian olahraga Malaysia. Menteri Belia dan Sukan Malaysia, Taufiq, menyebut surat itu diterima pada 13 November sebagai permintaan pertimbangan, bukan boikot, dan akan dijawab melalui mekanisme pemilihan cabang yang berlaku.",
      ],
      quote: {
        text: "Kami mendukung penambahan cabang olahraga dan tidak ingin menghalanginya.",
        by: "Anwar Ibrahim, Perdana Menteri Malaysia",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5885355/malaysia-terbuka-tambah-cabang-sea-games-2027-usai-diplomasi-prabowo",
      },
    },
    {
      id: 20,
      kategori: "politik",
      title:
        "Prabowo Kritik Ekonom yang Meramal Rupiah Ambruk dalam HUT ke-62 Golkar",
      desc: "Presiden menuding pihak yang terus meramal rupiah akan collapse menginginkan rakyat tetap miskin, seperti dilaporkan Okezone.",
      author: "Riyan Rizki Roshali",
      date: "2026-11-30T09:56",
      read: 3,
      photo: "assets/images/berita-20-prabowo-ekonom-rupiah.jpg",
      alt: "Presiden Prabowo Subianto berpidato dalam peringatan HUT Partai Golkar",
      credit: "Presiden Prabowo Subianto (tangkapan layar). Foto: Okezone",
      body: [
        "Presiden Prabowo Subianto mengkritik para profesor dan ekonom yang berulang kali memprediksi rupiah akan ambruk. Kritik itu disampaikan dalam peringatan HUT ke-62 Partai Golkar pada Minggu (29/11), sebagaimana dilaporkan Okezone.",
        "Prabowo menyebut mereka tidak sekadar meramalkan, tetapi seolah berdoa agar rupiah terpuruk. Ia juga mempertanyakan mengapa pihak yang sama diam ketika kekayaan negara diambil hingga ratusan bahkan ribuan triliun rupiah.",
      ],
      quote: {
        text: "Bukan kau ramalkan, kau memang berdoa rupiah collapse.",
        by: "Prabowo Subianto, Presiden Republik Indonesia",
      },
      source: {
        name: "Okezone",
        url: "https://news.okezone.com/read/2026/11/30/337/3257017/prabowo-semprot-profesor-ramal-rupiah-hancur-kau-ingin-rakyat-miskin",
      },
    },
    {
      id: 21,
      kategori: "lifestyle",
      title:
        "Kemenpar Raih Penghargaan Trip.com dan Bukukan 13.650 Pemesanan Wisata dari Tiongkok",
      desc: "Kampanye bersama Trip.com Group mempromosikan Bali, Jakarta, Labuan Bajo, Lombok, dan sejumlah destinasi lain.",
      author: "Farika Nur Khotimah",
      date: "2026-11-24T09:45",
      read: 3,
      photo: "assets/images/berita-21-kemenpar-tripcom.jpg",
      alt: "Perwakilan Kementerian Pariwisata menerima penghargaan dari Trip.com Group di Sydney",
      credit:
        "Kemenpar menerima penghargaan Excellent Partner of the Year dari Trip.com Group di Sydney. Foto: ANTARA/HO-Kementerian Pariwisata",
      body: [
        "Kementerian Pariwisata (Kemenpar) mencatat 13.650 pemesanan perjalanan ke Indonesia lewat kampanye promosi bersama Trip.com Group di pasar Tiongkok, yang digelar pada momentum Tahun Baru Imlek 2026 dan libur nasional Tiongkok.",
        'Kemenpar menerima penghargaan "Excellent Partner of the Year" dari Trip.com Group dalam 2026 Trip.Best Awards di Sydney Olympic Park, Australia. Ini pengakuan kedua berturut-turut setelah tahun lalu meraih "Strategic Partnership Destination of the Year" di Istanbul, Turki.',
        "Kampanye tidak hanya mempromosikan Bali, tetapi juga Jakarta, Batam, Bintan, Surabaya, Semarang, Yogyakarta, Labuan Bajo, dan Lombok. Kemenpar juga mengikuti Luxperience 2026 di Sydney pada 17–20 November untuk menyasar segmen wisata mewah.",
      ],
      quote: {
        text: "Dengan semangat Go Beyond Ordinary, kami berkomitmen terus membuka peluang kolaborasi baru.",
        by: "Ni Made Ayu Marthini, Deputi Bidang Pemasaran Kemenpar",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5874035/kemenpar-bukukan-13650-pemesanan-wisata-lewat-promosi-di-tiongkok",
      },
    },
    {
      id: 22,
      kategori: "nasional",
      title: "Polri Gelar Sidang Etik Jenderal LSP secara In Absentia",
      desc: "Sidang tetap berjalan karena terduga pelanggar tidak hadir untuk kedua kalinya.",
      author: "Nadia Putri Rahmani",
      date: "2026-11-30T11:13",
      read: 4,
      photo: "assets/images/berita-22-sidang-etik-lsp.jpg",
      alt: "Karopenmas Divhumas Polri berbicara kepada wartawan di gedung Divpropam, Jakarta",
      credit:
        "Karopenmas Divhumas Polri Brigjen Pol Trunoyudo Wisnu Andiko di gedung Divpropam, Jakarta (27/11/2026). Foto: ANTARA FOTO/Sulthony Hasanuddin",
      body: [
        "Divisi Propam Polri menggelar sidang Komisi Kode Etik Polri (KKEP) terhadap seorang jenderal berinisial LSP secara in absentia di gedung Divpropam Polri, Jakarta, Senin (30/11). Sidang dimulai pukul 09.00 WIB dan dipimpin Komjen Pol Hendro Pandowo.",
        "Persidangan dilanjutkan tanpa kehadiran terduga pelanggar karena yang bersangkutan tidak hadir untuk kedua kalinya. Majelis akan melanjutkan dengan pemeriksaan saksi dan pendalaman fakta. Putusan KKEP bersifat final dan mengikat tanpa upaya banding.",
        "ANTARA melaporkan bahwa dalam perkara dugaan penyadapan ilegal terhadap presiden, Polri menetapkan empat perwira tinggi sebagai tersangka, termasuk LSP. Dalam kasus makar yang terkait, enam personel Polri ditetapkan sebagai tersangka, juga termasuk LSP.",
      ],
      quote: {
        text: "Ketidakhadiran terduga pelanggar tidak menghentikan proses penegakan kode etik.",
        by: "Brigjen Pol Trunoyudo Wisnu Andiko, Karopenmas Divhumas Polri",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5887475/polri-gelar-sidang-etik-jenderal-lsp-secara-in-absentia",
      },
    },
    {
      id: 23,
      kategori: "politik",
      title:
        "Wakil Ketua MPR: Pembahasan RUU Energi Baru dan Terbarukan Capai 90 Persen",
      desc: "Satu hal yang masih dibahas untuk disepakati adalah pasal sewa jaringan.",
      author: "Putu Indah Savitri",
      date: "2026-11-30T17:26",
      read: 4,
      photo: "assets/images/berita-23-ruu-ebet.jpg",
      alt: "Wakil Ketua MPR Eddy Soeparno ditemui wartawan di sela seminar nasional di Jakarta",
      credit:
        "Eddy Soeparno ditemui wartawan di sela seminar nasional, Jakarta (30/11/2026). Foto: ANTARA/Putu Indah Savitri",
      body: [
        "Wakil Ketua MPR RI Eddy Soeparno menyebut pembahasan RUU Energi Baru dan Energi Terbarukan (EBET) sudah 90 persen selesai. Hal itu disampaikannya di Jakarta dalam seminar nasional tentang peran sektor jasa keuangan dalam nilai ekonomi karbon.",
        "RUU ini akan menjadi dasar hukum percepatan transisi energi rendah karbon sekaligus peta jalan. Cakupannya meliputi target transisi energi, sumber energi terbarukan dan energi baru termasuk nuklir, perizinan usaha, TKDN, harga, insentif, pendanaan, pengawasan, riset, hingga partisipasi publik.",
        "Sejumlah isu masih terbuka, antara lain definisi energi baru, power wheeling, mekanisme harga dan insentif, serta pendanaan. Saat ini pembahasan difokuskan pada pasal sewa jaringan. Komisi XII DPR sendiri tengah memprioritaskan RUU Migas dan RUU Pengendalian Perubahan Iklim.",
      ],
      quote: {
        text: "Rancangan Undang-Undang Energi Baru Terbarukan ini sudah 90 persen selesai.",
        by: "Eddy Soeparno, Wakil Ketua MPR RI",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888603/wakil-ketua-mpr-sebut-perkembangan-ruu-ebet-capai-90-persen",
      },
    },
    {
      id: 24,
      kategori: "pendidikan",
      title: "Polisi Dalami Dugaan Perundungan terhadap Siswa SMPN 23 Makassar",
      desc: "Korban mengalami luka akibat tendangan di perut dan pukulan saat masa orientasi sekolah.",
      author: "M Darwin Fatir",
      date: "2026-11-30T17:41",
      read: 3,
      image: "assets/images/berita-24-perundungan-smpn23-makassar.jpg",
      photo: "assets/images/berita-24-perundungan-smpn23-makassar.jpg",
      alt: "Kapolrestabes Makassar menjawab pertanyaan wartawan soal kasus perundungan",
      credit:
        "Kapolrestabes Makassar Kombes Pol Arya Perdana menjawab pertanyaan wartawan (30/11/2026). Foto: ANTARA/Darwin",
      body: [
        "Penyidik Satreskrim Polrestabes Makassar mendalami dugaan perundungan terhadap seorang siswa baru saat masa orientasi di SMPN 23 Makassar. Hasil visum menunjukkan korban mengalami luka akibat tendangan di perut, cakaran, dan pemukulan.",
        "Polisi menerima laporan setelah kejadian pada 27 November 2026. Dua orang telah dilaporkan, namun polisi menduga pelaku lebih dari dua orang. Motif sementara diduga terkait senioritas antara kakak kelas dan adik kelas, dan masih didalami.",
        "Korban tidak dirawat inap tetapi dua kali berobat ke dokter. Polisi menyiapkan pendampingan psikologis bersama UPTD PPA Kota Makassar dan tim PPA Polrestabes, serta akan meminta keterangan Dinas Pendidikan Kota Makassar dan pihak sekolah. Kepala Dinas Pendidikan meminta sekolah menyelidiki secara objektif dan merahasiakan identitas siswa yang terlibat.",
      ],
      quote: {
        text: "Kami curiga mungkin lebih dari dua orang.",
        by: "Kombes Pol Arya Perdana, Kapolrestabes Makassar",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888635/polisi-dalami-dugaan-perundungan-terhadap-siswa-smpn-23-makassar",
      },
    },
    {
      id: 25,
      kategori: "daerah",
      title: "Program MBG Diperluas hingga Pulau Terluar Enggano di Bengkulu",
      desc: "KPPG Kelas 1 Bengkulu menargetkan sekitar 1.000 penerima manfaat di pulau yang berjarak 156 kilometer dari Kota Bengkulu.",
      author: "Boyke Ledy Watra",
      date: "2026-11-30T15:24",
      read: 3,
      image: "assets/images/berita-25-mbg-enggano-bengkulu.jpg",
      photo: "assets/images/berita-25-mbg-enggano-bengkulu.jpg",
      alt: "Peresmian Kantor Pelayanan Kebutuhan Gizi Kelas 1 Bengkulu",
      credit:
        "Peresmian Kantor Pelayanan Kebutuhan Gizi (KPPG) Kelas 1 Bengkulu. Foto: ANTARA/HO-Pemprov Bengkulu",
      body: [
        "Kantor Pelayanan Kebutuhan Gizi (KPPG) Kelas 1 Bengkulu menyatakan program Makan Bergizi Gratis (MBG) kini menjangkau Pulau Enggano, salah satu pulau terluar di Provinsi Bengkulu yang berjarak sekitar 156 kilometer (90 mil laut) dari Kota Bengkulu. Di pulau itu, MBG ditargetkan menjangkau sekitar 1.000 penerima manfaat.",
        "Di Bengkulu, 145 dapur layanan gizi (SPPG) telah beroperasi dan 30 lainnya siap beroperasi. Program ini telah menjangkau 356.520 penerima manfaat, termasuk ibu hamil, ibu menyusui, dan pelajar, dengan dana sekitar Rp1,4 triliun yang telah disalurkan.",
        "Selain perluasan jangkauan, pengelolaan limbah pangan juga disorot, antara lain mengolah sisa makanan menjadi pupuk dan pakan ikan serta memanfaatkan minyak jelantah dan kardus.",
      ],
      quote: {
        text: "Perluasan jangkauan pelayanan juga menjadi perhatian, termasuk bagi masyarakat di wilayah kepulauan.",
        by: "Nurjaeni, Kepala Perwakilan KPPG Kelas 1 Bengkulu",
      },
      source: {
        name: "ANTARA",
        url: "https://www.antaranews.com/berita/5888147/pemerintah-perluas-mbg-di-bengkulu-hingga-pulau-terluar-enggano",
      },
    },
  ];

  var POPULAR_IDS = [5, 22, 20, 1, 8];

  /* ---------------------------------------------------------
     2. UTILITAS
     --------------------------------------------------------- */
  var MONTHS = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  var DAY_NAMES = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ];

  // Geser tanggal berita agar mengikuti tanggal sekarang:
  // berita terbaru tampil 5 menit lalu, jarak antar berita tetap sama.
  (function syncNewsDates() {
    var newest = Math.max.apply(
      null,
      NEWS.map(function (n) {
        return new Date(n.date).getTime();
      }),
    );
    var offset = getNow().getTime() - 5 * 60000 - newest;

    NEWS.forEach(function (n) {
      var d = new Date(new Date(n.date).getTime() + offset);
      n.date =
        d.getFullYear() +
        "-" +
        String(d.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(d.getDate()).padStart(2, "0") +
        "T" +
        String(d.getHours()).padStart(2, "0") +
        ":" +
        String(d.getMinutes()).padStart(2, "0");
    });

    // Tanggal yang ditulis langsung di file HTML juga ikut digeser.
    var days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    var months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember",
    ];
    var pad2 = function (x) {
      return String(x).padStart(2, "0");
    };

    Array.prototype.forEach.call(
      document.querySelectorAll("time[datetime]"),
      function (el) {
        var isHeader = el.classList.contains("topbar__date");
        var d = isHeader
          ? getNow()
          : new Date(new Date(el.getAttribute("datetime")).getTime() + offset);
        var date =
          d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());

        el.setAttribute(
          "datetime",
          isHeader
            ? date
            : date + "T" + pad2(d.getHours()) + ":" + pad2(d.getMinutes()),
        );

        if (isHeader) {
          el.textContent =
            days[d.getDay()] + ", " + d.getDate() + " " +
            months[d.getMonth()] + " " + d.getFullYear();
        } else if (el.textContent.indexOf("WIB") !== -1) {
          el.textContent =
            d.getDate() + " " + months[d.getMonth()].slice(0, 3) + " " +
            d.getFullYear() + ", " + pad2(d.getHours()) + "." +
            pad2(d.getMinutes()) + " WIB";
        }
      },
    );
  })();

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }
  function $$(selector, root) {
    return Array.prototype.slice.call(
      (root || document).querySelectorAll(selector),
    );
  }

  function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function formatDate(iso) {
    var d = new Date(iso);
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function formatDateTime(iso) {
    var d = new Date(iso);
    return (
      formatDate(iso) +
      ", " +
      pad(d.getHours()) +
      "." +
      pad(d.getMinutes()) +
      " WIB"
    );
  }

  function relativeTime(iso) {
    var d = new Date(iso);
    var now = getNow();
    var diffMs = now - d;

    if (diffMs < 0) return formatDate(iso);

    var minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return "Baru saja";
    if (minutes < 60) return minutes + " menit lalu";

    var hours = Math.floor(diffMs / 36e5);
    if (hours < 24) return hours + " jam lalu";

    var yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return "Kemarin";

    return formatDate(iso);
  }

  function formatFullLiveDateTime(dateObj) {
    var dayName = DAY_NAMES[dateObj.getDay()];
    var day = dateObj.getDate();
    var month = MONTHS[dateObj.getMonth()];
    var year = dateObj.getFullYear();
    var time =
      pad(dateObj.getHours()) +
      ":" +
      pad(dateObj.getMinutes()) +
      ":" +
      pad(dateObj.getSeconds());
    return dayName + ", " + day + " " + month + " " + year + " | " + time + " WIB";
  }

  function initLiveClock() {
    function updateAllTimes() {
      var now = getNow();

      var headerDateEl = $("#current-date") || $("#live-clock");
      if (headerDateEl) {
        headerDateEl.textContent = formatFullLiveDateTime(now);
      }

      $$("time[datetime]").forEach(function (el) {
        var iso = el.getAttribute("datetime");
        if (el.classList.contains("topbar__date")) return;
        if (iso && el.textContent.indexOf("WIB") === -1) {
          el.textContent = relativeTime(iso);
        }
      });
    }

    updateAllTimes();
    window.setInterval(updateAllTimes, 1000);
  }

  function byDateDesc(a, b) {
    return new Date(b.date) - new Date(a.date);
  }
  function getNews(id) {
    id = Number(id);
    for (var i = 0; i < NEWS.length; i++) {
      if (NEWS[i].id === id) return NEWS[i];
    }
    return null;
  }
  function categoryLabel(slug) {
    return CATEGORIES[slug] ? CATEGORIES[slug].label : slug;
  }
  function articleUrl(n) {
    return "berita.html?id=" + n.id;
  }
  function categoryUrl(slug) {
    return "kategori.html?kategori=" + slug;
  }
  function imageFor(n) {
    return n.photo || n.image || PLACEHOLDER_IMAGE;
  }
  function imageAlt(n) {
    return (
      n.alt ||
      "Foto ilustrasi berita " + categoryLabel(n.kategori).toLowerCase()
    );
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* abaikan */
    }
  }

  function highlight(text, tokens) {
    if (!tokens || !tokens.length) return escapeHTML(text);
    var pattern = tokens
      .map(function (t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("|");
    var regex = new RegExp("(" + pattern + ")", "gi");
    return text
      .split(regex)
      .map(function (part, i) {
        return i % 2 === 1
          ? "<mark>" + escapeHTML(part) + "</mark>"
          : escapeHTML(part);
      })
      .join("");
  }

  /* ---------------------------------------------------------
     3. TEMPLATE KOMPONEN
     --------------------------------------------------------- */
  var BOOKMARK_ICON =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';

  function bookmarkButton(n) {
    return (
      '<button type="button" class="bookmark-btn" data-bookmark-id="' +
      n.id +
      '" aria-pressed="false" ' +
      'aria-label="Simpan berita: ' +
      escapeHTML(n.title) +
      '">' +
      BOOKMARK_ICON +
      "</button>"
    );
  }

  // Daftar horizontal: bergambar jika berita punya foto sendiri, selain itu teks saja.
  function rowStory(n, tokens) {
    var hasImage = Boolean(n.image);
    var media = hasImage
      ? '<a href="' +
        articleUrl(n) +
        '" class="row-story__media"><img src="' +
        escapeHTML(n.image) +
        '" alt="' +
        escapeHTML(imageAlt(n)) +
        '" class="w-full h-full object-cover" width="600" height="400" loading="lazy"></a>'
      : "";
    return (
      '<article class="row-story' +
      (hasImage ? "" : " row-story--text") +
      '" data-id="' +
      n.id +
      '" data-kategori="' +
      n.kategori +
      '">' +
      media +
      '<div class="row-story__body">' +
      '<p class="kicker"><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></p>" +
      '<h3 class="row-story__title"><a href="' +
      articleUrl(n) +
      '">' +
      highlight(n.title, tokens) +
      "</a></h3>" +
      '<p class="row-story__desc">' +
      highlight(n.desc, tokens) +
      "</p>" +
      '<div class="meta"><span>' +
      escapeHTML(n.author) +
      '</span><time datetime="' +
      n.date +
      '">' +
      relativeTime(n.date) +
      "</time></div>" +
      "</div>" +
      bookmarkButton(n) +
      "</article>"
    );
  }

  function leadStory(n) {
    return (
      '<article class="lead-story" data-id="' +
      n.id +
      '" data-kategori="' +
      n.kategori +
      '">' +
      '<a href="' +
      articleUrl(n) +
      '" class="lead-story__media block"><img src="' +
      escapeHTML(imageFor(n)) +
      '" alt="' +
      escapeHTML(imageAlt(n)) +
      '" class="w-full h-full object-cover" width="1400" height="788"></a>' +
      '<div class="lead-story__body">' +
      '<p class="kicker"><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></p>" +
      '<h2 class="lead-story__title"><a href="' +
      articleUrl(n) +
      '">' +
      escapeHTML(n.title) +
      "</a></h2>" +
      '<p class="lead-story__desc">' +
      escapeHTML(n.desc) +
      "</p>" +
      '<div class="meta"><span>' +
      escapeHTML(n.author) +
      '</span><time datetime="' +
      n.date +
      '">' +
      formatDateTime(n.date) +
      "</time><span>" +
      n.read +
      " menit baca</span></div>" +
      "</div>" +
      "</article>"
    );
  }

  function techCard(n) {
    return (
      '<article class="tech-card" data-id="' +
      n.id +
      '" data-kategori="' +
      n.kategori +
      '">' +
      '<a href="' +
      articleUrl(n) +
      '" class="tech-card__media block"><img src="' +
      escapeHTML(imageFor(n)) +
      '" alt="' +
      escapeHTML(imageAlt(n)) +
      '" class="w-full h-full object-cover" width="700" height="467" loading="lazy"></a>' +
      '<p class="kicker" style="margin-top:.75rem"><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></p>" +
      '<h3 class="tech-card__title" style="margin-top:0"><a href="' +
      articleUrl(n) +
      '">' +
      escapeHTML(n.title) +
      "</a></h3>" +
      '<div class="meta"><time datetime="' +
      n.date +
      '">' +
      relativeTime(n.date) +
      "</time></div>" +
      "</article>"
    );
  }

  function popularItem(n, index) {
    return (
      '<li class="popular-item" data-id="' +
      n.id +
      '">' +
      '<span class="popular-item__rank" aria-hidden="true">' +
      (index + 1) +
      "</span>" +
      "<div>" +
      '<h3 class="popular-item__title"><a href="' +
      articleUrl(n) +
      '">' +
      escapeHTML(n.title) +
      "</a></h3>" +
      '<div class="meta"><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></div>" +
      "</div>" +
      "</li>"
    );
  }

  function renderPopular() {
    var list = $("#popular-list");
    if (!list) return;
    list.innerHTML = POPULAR_IDS.map(getNews)
      .filter(Boolean)
      .map(popularItem)
      .join("");
  }

  function emptyState(title, text, extra) {
    return (
      '<div class="empty-state"><h2 class="empty-state__title">' +
      title +
      "</h2>" +
      '<p class="empty-state__text">' +
      text +
      "</p>" +
      (extra || "") +
      "</div>"
    );
  }

  function categoryLinks() {
    return (
      '<div class="topic-links">' +
      Object.keys(CATEGORIES)
        .map(function (slug) {
          return (
            '<a href="' +
            categoryUrl(slug) +
            '">' +
            CATEGORIES[slug].label +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  /* ---------------------------------------------------------
     4. TEMA GELAP / TERANG
     --------------------------------------------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var toggle = $("#theme-toggle");
    var label = $("#theme-toggle-label");
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
    if (label)
      label.textContent = theme === "dark" ? "Mode terang" : "Mode gelap";
  }

  function initTheme() {
    var saved = storageGet("nn_theme");
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
    var toggle = $("#theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        storageSet("nn_theme", next);
        applyTheme(next);
      });
    }
  }

  /* ---------------------------------------------------------
     5. HEADER: menu mobile, panel pencarian, navigasi aktif
     --------------------------------------------------------- */
  function initHeader() {
    var menuBtn = $("#menu-toggle");
    var menu = $("#mobile-menu");
    var searchBtn = $("#search-toggle");
    var panel = $("#search-panel");
    var searchInput = $("#search-input");

    function setMenu(open) {
      if (!menuBtn || !menu) return;
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        open ? "Tutup menu navigasi" : "Buka menu navigasi",
      );
    }

    function setSearch(open) {
      if (!searchBtn || !panel) return;
      panel.hidden = !open;
      searchBtn.setAttribute("aria-expanded", String(open));
      searchBtn.setAttribute(
        "aria-label",
        open ? "Tutup pencarian" : "Buka pencarian",
      );
      if (open && searchInput) searchInput.focus();
    }

    if (menuBtn)
      menuBtn.addEventListener("click", function () {
        var open = menuBtn.getAttribute("aria-expanded") !== "true";
        setMenu(open);
        if (open) setSearch(false);
      });

    if (searchBtn)
      searchBtn.addEventListener("click", function () {
        var open = searchBtn.getAttribute("aria-expanded") !== "true";
        setSearch(open);
        if (open) setMenu(false);
      });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (menuBtn && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
      if (searchBtn && searchBtn.getAttribute("aria-expanded") === "true") {
        setSearch(false);
        searchBtn.focus();
      }
    });

    // Tutup menu mobile otomatis saat layar melebar ke ukuran desktop.
    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 1024px)");
      var onChange = function (e) {
        if (e.matches) setMenu(false);
      };
      if (desktop.addEventListener)
        desktop.addEventListener("change", onChange);
    }
  }

  function setActiveNav(slug) {
    $$(".nav-primary__link").forEach(function (link) {
      var active = link.getAttribute("href") === categoryUrl(slug);
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------------------------------------------------------
     6. BOOKMARK (localStorage)
     --------------------------------------------------------- */
  var BOOKMARK_KEY = "nn_bookmarks";

  function getBookmarks() {
    try {
      var list = JSON.parse(storageGet(BOOKMARK_KEY) || "[]");
      return Array.isArray(list)
        ? list.map(Number).filter(Number.isFinite)
        : [];
    } catch (e) {
      return [];
    }
  }

  function syncBookmarks() {
    var saved = getBookmarks();
    var count = $("#bookmark-count");
    if (count) count.textContent = String(saved.length);
    $$("[data-bookmark-id]").forEach(function (btn) {
      var isSaved =
        saved.indexOf(Number(btn.getAttribute("data-bookmark-id"))) !== -1;
      btn.setAttribute("aria-pressed", String(isSaved));
      var label = $(".bookmark-label", btn);
      if (label) label.textContent = isSaved ? "Tersimpan" : "Simpan";
    });
  }

  function toggleBookmark(id) {
    var saved = getBookmarks();
    var index = saved.indexOf(id);
    if (index === -1) saved.push(id);
    else saved.splice(index, 1);
    storageSet(BOOKMARK_KEY, JSON.stringify(saved));
    syncBookmarks();
    document.dispatchEvent(new CustomEvent("bookmarkschange"));
  }

  function initBookmarks() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-bookmark-id]");
      if (!btn) return;
      toggleBookmark(Number(btn.getAttribute("data-bookmark-id")));
    });
    syncBookmarks();
  }

  /* ---------------------------------------------------------
     7. TOMBOL KEMBALI KE ATAS
     --------------------------------------------------------- */
  function initBackToTop() {
    var btn = $("#back-to-top");
    if (!btn) return;
    function update() {
      btn.hidden = window.scrollY < 600;
    }
    window.addEventListener("scroll", update, { passive: true });
    btn.addEventListener("click", function () {
      var reduce =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    update();
  }

  /* ---------------------------------------------------------
     8. NEWSLETTER
     --------------------------------------------------------- */
  function initNewsletter() {
    var form = $("#newsletter-form");
    if (!form) return;
    var input = $("#newsletter-email");
    var msg = $("#newsletter-msg");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = input.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        input.setAttribute("aria-invalid", "true");
        msg.className = "newsletter__msg is-error";
        msg.textContent =
          "Masukkan alamat email yang valid, misalnya nama@email.com.";
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
      storageSet("nn_newsletter", email);
      msg.className = "newsletter__msg";
      msg.textContent =
        "Terima kasih. " +
        email +
        " sudah terdaftar untuk ringkasan berita pagi.";
      form.reset();
    });
  }

  /* ---------------------------------------------------------
     9. HALAMAN: HOMEPAGE
     --------------------------------------------------------- */
  function initHome() {
    var list = $("#latest-list");
    var empty = $("#latest-empty");
    if (!list) return;

    function render(filter) {
      var items = NEWS.filter(function (n) {
        return !n.featured && (filter === "semua" || n.kategori === filter);
      })
        .sort(byDateDesc)
        .slice(0, 6);
      list.innerHTML = items
        .map(function (n) {
          return rowStory(n);
        })
        .join("");
      if (empty) empty.hidden = items.length > 0;
      syncBookmarks();
    }

    $$(".filter-btn[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$(".filter-btn[data-filter]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render(btn.getAttribute("data-filter"));
      });
    });

    render("semua");
    renderPopular();
  }

  /* ---------------------------------------------------------
     10. HALAMAN: KATEGORI
     --------------------------------------------------------- */
  function initKategori() {
    var params = new URLSearchParams(window.location.search);
    var slug = (params.get("kategori") || "").toLowerCase();
    var cat = CATEGORIES[slug];
    var label = cat ? cat.label : "Semua berita";
    var items = NEWS.filter(function (n) {
      return !cat || n.kategori === slug;
    }).sort(byDateDesc);

    document.title = label + " - NUSANTARA NEWS";
    $("#kategori-title").textContent = label;
    $("#kategori-desc").textContent = cat
      ? cat.desc
      : "Seluruh berita terbaru dari semua kategori NUSANTARA NEWS.";
    $("#kategori-count").textContent = items.length + " berita";
    $("#crumb-current").textContent = label;
    if (cat) setActiveNav(slug);

    var tabs = $("#kategori-tabs");
    tabs.innerHTML =
      '<a href="kategori.html" class="filter-btn"' +
      (cat ? "" : ' aria-current="page"') +
      ">Semua</a>" +
      Object.keys(CATEGORIES)
        .map(function (key) {
          return (
            '<a href="' +
            categoryUrl(key) +
            '" class="filter-btn"' +
            (key === slug ? ' aria-current="page"' : "") +
            ">" +
            CATEGORIES[key].label +
            "</a>"
          );
        })
        .join("");

    var leadBox = $("#kategori-lead");
    var list = $("#kategori-list");
    var more = $("#load-more");
    var PAGE_SIZE = 6;
    var shown = 0;

    if (!items.length) {
      list.innerHTML = emptyState(
        "Belum ada berita di kategori ini",
        "Redaksi belum menerbitkan berita untuk kategori ini. Coba kategori lain.",
        categoryLinks(),
      );
      more.parentNode.hidden = true;
      return;
    }

    leadBox.innerHTML = leadStory(items[0]);
    var rest = items.slice(1);

    function showMore() {
      var chunk = rest.slice(shown, shown + PAGE_SIZE);
      list.insertAdjacentHTML(
        "beforeend",
        chunk
          .map(function (n) {
            return rowStory(n);
          })
          .join(""),
      );
      shown += chunk.length;
      more.parentNode.hidden = shown >= rest.length;
      syncBookmarks();
    }

    more.addEventListener("click", showMore);
    showMore();
    renderPopular();
  }

  /* ---------------------------------------------------------
     11. HALAMAN: DETAIL BERITA
     --------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy") ? resolve() : reject();
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(area);
    });
  }

  function initBerita() {
    var root = $("#artikel");
    var id = new URLSearchParams(window.location.search).get("id");
    var n = getNews(id);

    if (!n) {
      document.title = "Berita tidak ditemukan - NUSANTARA NEWS";
      root.innerHTML = emptyState(
        "Berita tidak ditemukan",
        "Tautan yang Anda buka mungkin salah atau berita sudah dipindahkan. Kembali ke beranda atau pilih kategori.",
        categoryLinks(),
      );
      renderPopular();
      return;
    }

    document.title = n.title + " - NUSANTARA NEWS";
    var metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", n.desc);
    setActiveNav(n.kategori);

    var url = window.location.href;
    var shareText = encodeURIComponent(n.title + " " + url);
    var body = n.body.slice();
    var quoteHTML = n.quote
      ? '<blockquote class="pullquote"><p>&ldquo;' +
        escapeHTML(n.quote.text) +
        "&rdquo;</p><cite>" +
        escapeHTML(n.quote.by) +
        "</cite></blockquote>"
      : "";
    var sourceHTML = n.source
      ? '<p class="article__source">Diolah dari laporan <a href="' +
        escapeHTML(n.source.url) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHTML(n.source.name) +
        "</a>. Hak cipta teks dan foto asli ada pada media sumber.</p>"
      : "";
    var bodyHTML =
      body
        .slice(0, 2)
        .map(function (p) {
          return "<p>" + escapeHTML(p) + "</p>";
        })
        .join("") +
      quoteHTML +
      body
        .slice(2)
        .map(function (p) {
          return "<p>" + escapeHTML(p) + "</p>";
        })
        .join("");

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><ol>' +
      '<li><a href="index.html">Beranda</a></li>' +
      '<li><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></li>" +
      '<li aria-current="page">' +
      escapeHTML(n.title) +
      "</li>" +
      "</ol></nav>" +
      '<header style="margin-top:1.25rem">' +
      '<p class="kicker"><a href="' +
      categoryUrl(n.kategori) +
      '">' +
      categoryLabel(n.kategori) +
      "</a></p>" +
      '<h1 class="article__title">' +
      escapeHTML(n.title) +
      "</h1>" +
      '<p class="article__desc">' +
      escapeHTML(n.desc) +
      "</p>" +
      '<div class="article__byline">' +
      "<div>" +
      '<p class="article__author">' +
      escapeHTML(n.author) +
      "</p>" +
      '<div class="meta"><time datetime="' +
      n.date +
      '">' +
      formatDateTime(n.date) +
      "</time><span>" +
      n.read +
      " menit baca</span></div>" +
      "</div>" +
      '<div class="share-bar" role="group" aria-label="Bagikan dan simpan berita">' +
      '<button type="button" class="share-btn" id="copy-link">Salin tautan</button>' +
      '<a class="share-btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' +
      shareText +
      '">WhatsApp</a>' +
      '<a class="share-btn" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=' +
      encodeURIComponent(url) +
      '">Facebook</a>' +
      '<button type="button" class="share-btn" data-bookmark-id="' +
      n.id +
      '" aria-pressed="false">' +
      BOOKMARK_ICON +
      '<span class="bookmark-label">Simpan</span></button>' +
      "</div>" +
      "</div>" +
      '<p class="share-status" id="share-status" role="status" aria-live="polite"></p>' +
      "</header>" +
      '<figure class="article__figure">' +
      '<div class="img-wrap"><img src="' +
      escapeHTML(imageFor(n)) +
      '" alt="' +
      escapeHTML(imageAlt(n)) +
      '" class="w-full h-full object-cover" width="1400" height="788" fetchpriority="high"></div>' +
      "<figcaption>" +
      escapeHTML(n.credit || "Foto: NUSANTARA NEWS") +
      "</figcaption>" +
      "</figure>" +
      '<div class="article__body">' +
      bodyHTML +
      "</div>" +
      sourceHTML;

    // Salin tautan
    var copyBtn = $("#copy-link");
    var status = $("#share-status");
    copyBtn.addEventListener("click", function () {
      copyText(url)
        .then(function () {
          status.textContent = "Tautan berita disalin.";
        })
        .catch(function () {
          status.textContent =
            "Tautan tidak bisa disalin otomatis. Salin dari bilah alamat browser.";
        });
      window.setTimeout(function () {
        status.textContent = "";
      }, 2500);
    });

    // Berita terkait: kategori yang sama dulu, lalu berita terbaru lainnya.
    var others = NEWS.filter(function (x) {
      return x.id !== n.id;
    }).sort(byDateDesc);
    var related = others
      .filter(function (x) {
        return x.kategori === n.kategori;
      })
      .concat(
        others.filter(function (x) {
          return x.kategori !== n.kategori;
        }),
      )
      .slice(0, 3);
    $("#related-list").innerHTML = related.map(techCard).join("");
    $("#related-section").hidden = false;

    // Bilah progres membaca
    var bar = $("#read-progress");
    var ticking = false;
    function updateProgress() {
      var rect = root.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var ratio = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      bar.style.width = ratio * 100 + "%";
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true },
    );
    updateProgress();

    renderPopular();
    syncBookmarks();
  }

  /* ---------------------------------------------------------
     12. HALAMAN: PENCARIAN
     --------------------------------------------------------- */
  function searchNews(query) {
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return { items: [], tokens: [] };
    var scored = [];
    NEWS.forEach(function (n) {
      var title = n.title.toLowerCase();
      var cat = categoryLabel(n.kategori).toLowerCase();
      var desc = n.desc.toLowerCase();
      var score = 0;
      var matchAll = tokens.every(function (t) {
        var inTitle = title.indexOf(t) !== -1;
        var inCat = cat.indexOf(t) !== -1;
        var inDesc = desc.indexOf(t) !== -1;
        if (inTitle) score += 3;
        if (inCat) score += 2;
        if (inDesc) score += 1;
        return inTitle || inCat || inDesc;
      });
      if (matchAll) scored.push({ n: n, score: score });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || byDateDesc(a.n, b.n);
    });
    return {
      items: scored.map(function (s) {
        return s.n;
      }),
      tokens: tokens,
    };
  }

  function initPencarian() {
    var params = new URLSearchParams(window.location.search);
    var bookmarkMode = params.get("bookmark") === "1";
    var form = $("#page-search-form");
    var input = $("#page-search-input");
    var results = $("#search-results");
    var status = $("#search-status");
    var title = $("#search-title");
    var crumb = $("#crumb-current");
    var timer = null;

    function renderBookmarks() {
      var saved = getBookmarks().slice().reverse();
      var items = saved.map(getNews).filter(Boolean);
      status.textContent = items.length + " berita tersimpan di perangkat ini.";
      results.innerHTML = items.length
        ? items
            .map(function (n) {
              return rowStory(n);
            })
            .join("")
        : emptyState(
            "Belum ada berita tersimpan",
            "Tekan ikon penanda pada berita untuk menyimpannya. Daftar ini hanya tersimpan di browser Anda.",
            '<div class="topic-links"><a href="index.html">Kembali ke beranda</a></div>',
          );
      syncBookmarks();
    }

    function renderSearch(query) {
      var q = query.trim();
      if (!q) {
        status.textContent =
          "Ketik kata kunci untuk mencari judul, kategori, atau ringkasan berita.";
        var latest = NEWS.slice().sort(byDateDesc).slice(0, 6);
        results.innerHTML =
          '<h2 class="section-title" style="margin-top:1.5rem">Berita terbaru</h2>' +
          latest
            .map(function (n) {
              return rowStory(n);
            })
            .join("");
        syncBookmarks();
        return;
      }
      var found = searchNews(q);
      document.title = "Hasil pencarian: " + q + " - NUSANTARA NEWS";
      if (!found.items.length) {
        status.textContent = '0 hasil untuk "' + q + '".';
        results.innerHTML = emptyState(
          "Tidak ada berita untuk &ldquo;" + escapeHTML(q) + "&rdquo;",
          "Periksa ejaan kata kunci, atau coba kata yang lebih umum. Anda juga bisa menelusuri berita lewat kategori.",
          categoryLinks(),
        );
        return;
      }
      status.textContent = found.items.length + ' hasil untuk "' + q + '".';
      results.innerHTML = found.items
        .map(function (n) {
          return rowStory(n, found.tokens);
        })
        .join("");
      syncBookmarks();
    }

    if (bookmarkMode) {
      title.textContent = "Berita tersimpan";
      crumb.textContent = "Berita tersimpan";
      document.title = "Berita tersimpan - NUSANTARA NEWS";
      form.hidden = true;
      renderBookmarks();
      document.addEventListener("bookmarkschange", renderBookmarks);
    } else {
      var initial = params.get("q") || "";
      input.value = initial;
      renderSearch(initial);

      input.addEventListener("input", function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          renderSearch(input.value);
          if (window.history && window.history.replaceState) {
            var next = input.value.trim()
              ? "pencarian.html?q=" + encodeURIComponent(input.value.trim())
              : "pencarian.html";
            window.history.replaceState(null, "", next);
          }
        }, 150);
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        window.clearTimeout(timer);
        renderSearch(input.value);
      });
    }
    renderPopular();
  }

  /* ---------------------------------------------------------
     13. GAMBAR CADANGAN
     --------------------------------------------------------- */
  function initImageFallback() {
    function useFallback(img) {
      if (img.dataset.fallback) return;
      img.dataset.fallback = "1";
      img.src = PLACEHOLDER_IMAGE;
    }
    // Event error tidak bubbling, jadi dipasang pada fase capture.
    document.addEventListener(
      "error",
      function (e) {
        if (e.target && e.target.tagName === "IMG") useFallback(e.target);
      },
      true,
    );
    // Gambar yang sudah gagal sebelum script ini berjalan.
    $$("img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src"))
        useFallback(img);
    });
  }

  /* ---------------------------------------------------------
     14. INISIALISASI
     --------------------------------------------------------- */
  function init() {
    initTheme();
    initHeader();
    initBookmarks();
    initBackToTop();
    initNewsletter();
    initImageFallback();
    initLiveClock();

    var page = document.body.getAttribute("data-page");
    if (page === "home") initHome();
    else if (page === "kategori") initKategori();
    else if (page === "berita") initBerita();
    else if (page === "pencarian") initPencarian();
    else if (page === "tentang") renderPopular();

    syncBookmarks();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
