/* ============================================================================
   Percetakan Sakinah — Interactive Catalog, Estimator & Theme Engine
   Data synchronized strictly with KATALOG SAKINAH 2024 & Company Profile PDF
   ============================================================================ */

let WA_PHONE = '62895626621300';
const API_URL = 'api.php';

const DEFAULT_SITE_CONTENT = {
    pageTitle: 'Percetakan Sakinah — Katalog Harga & Company Profile Resmi | CV. Sakinah Asiah Cemerlang',
    metaDescription: 'Percetakan Sakinah (CV. Sakinah Asiah Cemerlang) Karawang. Layanan Digital Printing, Offset, Sablon DTF, Stiker A3+, Spanduk Flexi, Buku Yasin, Kartu Nama, Nota, Stempel & Reklame.',
    brandLogo: 'assets/images/logo-sakinah-mark.png',
    brandName: 'Percetakan Sakinah',
    brandTagline: 'CV. Sakinah Asiah Cemerlang',
    shortCity: 'Karawang',
    waNumber: '62895626621300',
    waDisplay: '0895-6266-21300',
    emailAddress: 'percetakansakinah@gmail.com',
    workshopAddress: 'Jl. Arif Rahman Hakim No. 16 B-C (Niaga)',
    mapQuery: '-6.306750510519954, 107.30134705208188',
    mapTitle: 'Lokasi Workshop di Google Maps',
    mapBtnLabel: 'Buka di Google Maps →',
    navKeunggulan: 'Keunggulan',
    navKatalog: 'Katalog Harga',
    navCaraOrder: 'Cara Order',
    navLegalitas: 'Legalitas',
    navKontak: 'Kontak',
    navCtaText: 'Order WA',
    heroEyebrow: 'CV. SAKINAH ASIAH CEMERLANG · KARAWANG',
    heroTitleLine1: 'Cetak Presisi.',
    heroTitleGradient: 'Warna Tanpa Kompromi.',
    heroSubtitle: 'Solusi terpadu Digital Printing, Offset Printing & Screen Printing untuk bisnis, instansi, dan acara Anda. Belum punya desain? Tim desainer kami siap wujudkan dengan proses cepat, rapi, dan harga transparan.',
    heroCtaPrimary: 'Lihat Katalog & Harga Resmi',
    heroCtaSecondary: 'WhatsApp 0895-6266-21300',
    heroImage: 'assets/images/hero-pro.jpg',
    heroChips: [
        { label: 'Kecepatan Layanan', value: 'Bisa Ditunggu · 1 Hari Jadi' },
        { label: 'Legalitas OSS Resmi', value: 'NIB 9120013041165' },
        { label: 'Lokasi Workshop', value: 'Jl. A.R. Hakim 16 B-C Karawang' },
    ],
    capKicker: 'COMPANY CAPABILITY',
    capTitle: 'Dirancang untuk skala UMKM hingga korporasi.',
    capSubtitle: 'Menggabungkan SDM berpengalaman dan armada mesin cetak modern untuk menjaga ketajaman warna, ketepatan waktu, dan harga yang efisien.',
    capCard1Image: 'assets/images/atelier-banner.jpg',
    capCard1Tag: 'Hardware & Production',
    capCard1Title: 'Alat Mesin Terlengkap & Terkini',
    capCard1Desc: 'Dari printer indoor/outdoor resolusi tinggi, mesin produksi A3+ cepat, sablon DTF presisi, hingga finishing offset & reklame outdoor.',
    capCard2Title: 'Tenaga Kerja Profesional',
    capCard2Desc: 'Desainer dan operator berpengalaman yang siap mengerjakan berbagai spesifikasi cetak, termasuk bantuan desain bagi Anda yang belum memiliki file siap cetak.',
    capCard3Title: 'Kecepatan Produksi',
    capCard3Desc: 'Layanan Print A3+ bisa ditunggu, sedangkan Stiker, Banner, Bendera, dan Stempel diproses cepat 1 hari jadi dengan kontrol mutu ketat.',
    capCard4Title: 'Harga Terjangkau & Transparan',
    capCard4Desc: 'Daftar harga katalog terbuka sejak awal, transaksi jujur dan efisien, serta tersedia harga khusus untuk pemesanan kuantitas grosir.',
    capCard5Tag: 'Partisi & Signage',
    capCard5Title: 'Billboard, Neon Box, Plang & Reklame',
    capCard5Desc: 'Melayani pembuatan media promosi luar ruang skala besar untuk toko, pabrik, instansi pemerintah, dan proyek komersial di Karawang & sekitarnya.',
    capCard5LinkText: 'Konsultasi Proyek Reklame →',
    capCard5Image1: 'assets/images/prod-neonbox.jpg',
    capCard5Image2: 'assets/images/prod-billboard.jpg',
    catKicker: 'KATALOG RESMI & DAFTAR HARGA',
    catTitle: 'Semua produk unggulan, lengkap dengan gambar & harga.',
    catSubtitle: 'Klik salah satu kartu produk untuk melihat spesifikasi detail, menghitung estimasi biaya berdasarkan ukuran/jumlah, dan langsung pesan via WhatsApp.',
    catSearchPlaceholder: 'Cari produk (cth: Flexi, Stiker A3+, Yasin, Kaos DTF, Nota, Stempel, Neon Box)...',
    catEmptyTitle: 'Produk tidak ditemukan',
    catEmptyDesc: 'Coba kata kunci lain atau pilih kategori "Semua" untuk melihat seluruh katalog Percetakan Sakinah.',
    catEmptyBtn: 'Tampilkan Semua Katalog',
    orderKicker: 'WORKFLOW & LAYANAN ONLINE',
    orderTitle: 'Praktis, mudah, dan cepat dalam 5 langkah.',
    orderSubtitle: 'Alur pemesanan resmi Percetakan Sakinah baik untuk datang langsung ke workshop maupun order online dari mana saja.',
    orderSteps: [
        { num: '01', title: 'Pesan Via WA / Email', desc: 'Hubungi 0895-6266-21300 atau email ke percetakansakinah@gmail.com untuk konsultasi kebutuhan cetak.' },
        { num: '02', title: 'Kirim File / Contoh Design', desc: 'Kirimkan file siap cetak atau referensi desain, ukuran, bahan, serta jumlah pesanan yang diinginkan.' },
        { num: '03', title: 'Pengerjaan & Konfirmasi Design', desc: 'Tim kami menyiapkan pratinjau/layout desain untuk Anda ACC sebelum naik ke mesin produksi.' },
        { num: '04', title: 'DP / Pembayaran Transfer', desc: 'Lakukan konfirmasi pembayaran DP atau pelunasan secara transparan melalui transfer maupun tunai di kasir.' },
        { num: '05', title: 'Proses Cetak Dikerjakan', desc: 'Pesanan langsung diproduksi di mesin berkecepatan tinggi, melewati finishing presisi, dan siap diambil/dikirim.' },
    ],
    legalKicker: 'PROFIL & LEGALITAS PERUSAHAAN',
    legalTitle: 'Berbadan hukum resmi, aman untuk tender & korporasi.',
    legalSubtitle: 'CV. Sakinah Asiah Cemerlang terdaftar resmi pada sistem Online Single Submission (OSS) Republik Indonesia untuk mendukung kerja sama bisnis B2B maupun instansi.',
    legalVerifiedBadge: 'Terverifikasi OSS Republik Indonesia',
    legalCardTitle: 'Identitas & Perizinan Usaha',
    legalRows: [
        { label: 'Nama Perusahaan', value: 'CV. SAKINAH ASIAH CEMERLANG' },
        { label: 'Nomor Induk Berusaha (NIB)', value: '9120013041165' },
        { label: 'NPWP Perusahaan', value: '93.100.746.2-408.000 (KPP Pratama Karawang Utara)' },
        { label: 'Kode & Bidang KBLI', value: '18111 · 18120 — Industri Pencetakan Umum & Jasa Penunjang Pencetakan' },
        { label: 'Legalitas Aktif', value: 'NIB, Surat Izin Usaha Perdagangan (SIUP) & Izin Usaha Industri (Berlaku Efektif — Ditetapkan 16 Oktober 2019)' },
        { label: 'Status Penanaman Modal', value: 'PMDN (Penanaman Modal Dalam Negeri)' },
        { label: 'Alamat Domisili Usaha', value: 'Jl. Arif Rahman Hakim Niaga No. 16 B-C, RT 002 / RW 017, Kel. Nagasari, Kec. Karawang Barat, Kab. Karawang, Jawa Barat' },
    ],
    visionTag: 'Visi Perusahaan',
    visionItems: [
        'Memberikan kualitas layanan dan hasil produk cetak terbaik bagi setiap pelanggan.',
        'Menghadirkan solusi promosi yang tepat guna sesuai kebutuhan perusahaan maupun UMKM.',
        'Menjaga ketepatan dan kecepatan waktu produksi yang efisien dengan hasil maksimal.',
        'Membangun hubungan kerja sama jangka panjang yang jujur antara konsumen dan mitra bisnis.',
    ],
    missionTag: 'Misi Perusahaan',
    missionItems: [
        'Menjadi perusahaan terbaik di Indonesia di bidang Percetakan, Digital Printing, Offset Printing, dan Screen Printing.',
        'Konsisten menghadirkan layanan berkualitas tinggi dengan penjualan yang transparan.',
        'Terus menghadirkan inovasi dan warna baru dalam dunia percetakan modern.',
    ],
    contactKicker: 'SIAP PRODUKSI HARI INI',
    contactTitle: 'Punya kebutuhan cetak mendesak atau pengadaan perusahaan?',
    contactSubtitle: 'Kunjungi workshop kami di pusat niaga Karawang atau kirim spesifikasi Anda lewat WhatsApp untuk estimasi cepat.',
    contactWaLabel: 'WhatsApp / Telepon',
    contactEmailLabel: 'Email Resmi',
    contactAddressLabel: 'Workshop Karawang',
    contactBtnWa: 'Chat WhatsApp Sekarang',
    contactBtnEmail: 'Kirim Email Penawaran',
    footerCopyright: '© 2026 Percetakan Sakinah — CV. Sakinah Asiah Cemerlang. All Rights Reserved.',
};

let CATALOG_ITEMS = [
    // === PRINT A3+ ===
    {
        id: 'hvs-a3',
        category: 'Print A3+',
        name: 'HVS Warna A3+',
        price: 3500,
        unit: 'lembar',
        mode: 'pcs',
        minQty: 1,
        process: 'Bisa Ditunggu',
        image: 'assets/images/prod-print-a3.jpg',
        desc: 'Cetak warna tajam di kertas HVS ukuran A3+, ideal untuk dokumen berwarna, soal, selebaran, dan konsep cetak cepat.',
        specs: ['Uk. Bahan 32 x 48 cm', 'Area Cetak 30,5 x 47 cm', 'Waktu Pengerjaan Cepat']
    },
    {
        id: 'artpaper-a3',
        category: 'Print A3+',
        name: 'Art Paper 120gr / 150gr A3+',
        price: 5000,
        unit: 'lembar',
        mode: 'pcs',
        minQty: 1,
        process: 'Bisa Ditunggu',
        image: 'assets/images/prod-brosur-comprop.jpg',
        desc: 'Kertas mengilap halus untuk brosur, pamflet, flyer promosi, dan company profile satuan hingga jumlah sedikit.',
        specs: ['Pilihan 120gr / 150gr', 'Uk. Bahan 32 x 48 cm', 'Area Cetak 30,5 x 47 cm']
    },
    {
        id: 'artcarton-a3',
        category: 'Print A3+',
        name: 'Art Carton 260gr A3+',
        price: 10000,
        unit: 'lembar',
        mode: 'pcs',
        minQty: 1,
        process: 'Bisa Ditunggu',
        image: 'assets/images/prod-print-a3.jpg',
        desc: 'Bahan karton tebal 260gr untuk poster, cover laporan, menu kafe, sertifikat, dan hang tag produk.',
        specs: ['Ketebalan 260gr', 'Uk. Bahan 32 x 48 cm', 'Area Cetak 30,5 x 47 cm']
    },

    // === STIKER A3+ & METERAN ===
    {
        id: 'stiker-a3-chromo',
        category: 'Stiker A3+ & Meteran',
        name: 'Stiker A3+ Chromo (Print & Cut)',
        price: 15000,
        unit: 'lembar A3+',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/cat-stiker.jpg',
        desc: 'Stiker kertas full color dengan permukaan mengkilap dan licin (glossy), sudah termasuk cutting bentuk custom.',
        specs: ['Bahan Kertas Chromo', 'Sudah Print & Cut', 'Full Color Glossy']
    },
    {
        id: 'stiker-a3-vinyl',
        category: 'Stiker A3+ & Meteran',
        name: 'Stiker A3+ Vinyl (Print & Cut)',
        price: 20000,
        unit: 'lembar A3+',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/cat-stiker.jpg',
        desc: 'Stiker berbahan dasar plastik putih elastis, tahan lama, tahan air, tersedia tampilan glossy maupun doff.',
        specs: ['Bahan Plastik Vinyl', 'Tahan Air & Elastis', 'Sudah Print & Cut']
    },
    {
        id: 'stiker-a3-transparant',
        category: 'Stiker A3+ & Meteran',
        name: 'Stiker A3+ Transparant (Print & Cut)',
        price: 20000,
        unit: 'lembar A3+',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/cat-stiker.jpg',
        desc: 'Stiker bening berdaya rekat kuat, tahan air, tak mudah sobek; favorit untuk label kemasan botol dan kosmetik.',
        specs: ['Material Bening Transparan', 'Tahan Air & Tidak Mudah Sobek', 'Sudah Print & Cut']
    },
    {
        id: 'stiker-vinyl-meteran',
        category: 'Stiker A3+ & Meteran',
        name: 'Stiker Vinyl Meteran',
        price: 75000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-vinyl-meteran.jpg',
        desc: 'Stiker vinyl format besar yang lebih kuat dari stiker A3+ untuk branding toko, poster, wallpaper, dan neon box.',
        specs: ['Area Bahan 100x100cm & 120x100cm', 'Outdoor / Indoor Tahan Cuaca']
    },
    {
        id: 'stiker-vinyl-laminasi',
        category: 'Stiker A3+ & Meteran',
        name: 'Stiker Vinyl Meteran + Laminasi',
        price: 125000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-vinyl-meteran.jpg',
        desc: 'Stiker vinyl meteran lengkap dengan lapisan pelindung Laminasi Glossy atau Doff agar ekstra tahan gores dan pudar.',
        specs: ['Laminasi Glossy / Doff', 'Area Bahan 100x100cm & 120x100cm']
    },
    {
        id: 'albatros-meteran',
        category: 'Stiker A3+ & Meteran',
        name: 'Kertas Albatros Meteran',
        price: 95000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-albatros.jpg',
        desc: 'Bahan kertas semi-gloss premium yang tahan sobek untuk poster indoor, foto, X-Banner, dan Roll Up Banner.',
        specs: ['Tekstur Semi-Gloss', 'Area Bahan 100x100cm & 120x100cm']
    },
    {
        id: 'albatros-laminasi',
        category: 'Stiker A3+ & Meteran',
        name: 'Kertas Albatros + Laminasi Glossy/Doff',
        price: 155000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-albatros.jpg',
        desc: 'Cetakan kertas Albatros berlapis laminasi glossy atau doff dengan ketahanan maksimal dan warna lebih dalam.',
        specs: ['Laminasi Glossy / Doff', 'Area Bahan 100x100cm & 120x100cm']
    },
    {
        id: 'stiker-oneway',
        category: 'Stiker A3+ & Meteran',
        name: 'Cetak Stiker One Way',
        price: 65000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-oneway.jpg',
        desc: 'Stiker berlubang satu arah untuk kaca mobil dan etalase toko; warna tahan lama dan tetap menjaga privasi dari luar.',
        specs: ['Area Bahan 100/120/150 x 100cm', 'Cocok Kaca Mobil & Etalase']
    },

    // === BANNER & BENDERA ===
    {
        id: 'flexi-china',
        category: 'Banner & Bendera',
        name: 'Flexi China 280gr (Banner / Spanduk)',
        price: 25000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-flexi-china.jpg',
        desc: 'Bahan spanduk & banner paling ekonomis untuk promosi acara, spanduk toko, dan banner outdoor/indoor.',
        specs: ['Ketebalan Bahan 280gr', 'Gratis Mata Ayam / Lipat Pas']
    },
    {
        id: 'flexi-korea',
        category: 'Banner & Bendera',
        name: 'Flexi Korea 440gr (Halus & Tebal)',
        price: 65000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-flexi-korea.jpg',
        desc: 'Bahan banner premium asal Korea bertekstur halus, tebal, dan awet untuk backdrop panggung serta spanduk jangka panjang.',
        specs: ['Ketebalan Bahan 440gr', 'Tekstur Halus High-Res']
    },
    {
        id: 'flexi-backlite',
        category: 'Banner & Bendera',
        name: 'Flexi Backlite (Neon Box / Sign Board)',
        price: 95000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-flexi-backlite.jpg',
        desc: 'Bahan tembus cahaya khusus neon box atau sign board agar tampilan visual menyala merata saat tersorot lampu belakang.',
        specs: ['Tembus Cahaya Lampu', 'Halus & Tebal untuk Neon Box']
    },
    {
        id: 'bendera-tc',
        category: 'Banner & Bendera',
        name: 'Cetak Bendera Custom Bahan TC',
        price: 75000,
        unit: 'm²',
        mode: 'm2',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-bendera.jpg',
        desc: 'Printing bendera custom desain suka-suka berbahan kain Teteron Cotton (TC) yang kuat dan tidak mudah melar.',
        specs: ['Kain TC (Katun + Polyester)', 'Contoh Ukuran 60x90, 80x120, 100x150cm']
    },

    // === KARTU NAMA & NOTA ===
    {
        id: 'kn-artcarton-1s',
        category: 'Kartu Nama & Nota',
        name: 'Kartu Nama Art Carton (1 Sisi)',
        price: 50000,
        unit: 'box',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-kartu-nama.jpg',
        desc: 'Kartu nama full colour berbahan Art Carton 1 sisi, dicetak rapi beserta kotak box penyimpanan.',
        specs: ['Bahan Art Carton', 'Cetak 1 Sisi Full Colour', 'Sudah Termasuk Box']
    },
    {
        id: 'kn-newtop-1s',
        category: 'Kartu Nama & Nota',
        name: 'Kartu Nama New Top (1 Sisi)',
        price: 70000,
        unit: 'box',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-kartu-nama.jpg',
        desc: 'Kartu nama bahan New Top dengan karakter kertas eksklusif bertekstur halus, cocok untuk profil eksekutif & bisnis.',
        specs: ['Bahan New Top', 'Cetak 1 Sisi Full Colour', 'Sudah Termasuk Box']
    },
    {
        id: 'kn-artcarton-2s',
        category: 'Kartu Nama & Nota',
        name: 'Kartu Nama Art Carton (2 Sisi)',
        price: 75000,
        unit: 'box',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-kartu-nama.jpg',
        desc: 'Kartu nama Art Carton cetak bolak-balik (2 sisi) untuk memuat informasi profil, QR Code, dan peta usaha.',
        specs: ['Bahan Art Carton', 'Cetak 2 Sisi Bolak-Balik']
    },
    {
        id: 'kn-newtop-2s',
        category: 'Kartu Nama & Nota',
        name: 'Kartu Nama New Top / 2 Sisi Premium',
        price: 95000,
        unit: 'box',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-kartu-nama.jpg',
        desc: 'Kartu nama cetak 2 sisi full colour varian premium 95rb/box untuk identitas perusahaan dan pimpinan usaha.',
        specs: ['Cetak 2 Sisi Full Colour', 'Varian Premium 95rb/box']
    },
    {
        id: 'nota-1ply-1w',
        category: 'Kartu Nama & Nota',
        name: 'Cetak Nota / Kwitansi 1 Ply (1 Warna)',
        price: 200000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-3 Hari Kerja',
        image: 'assets/images/prod-nota.jpg',
        desc: 'Nota, kwitansi, dan surat jalan custom 1 ply cetak 1 warna dengan beragam pilihan warna kertas.',
        specs: ['1 Ply (1 Warna)', 'Opsi Cacah +50rb & Nomerator +50rb']
    },
    {
        id: 'nota-1ply-2w',
        category: 'Kartu Nama & Nota',
        name: 'Cetak Nota / Kwitansi 1 Ply (2 Warna)',
        price: 250000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-3 Hari Kerja',
        image: 'assets/images/prod-nota.jpg',
        desc: 'Nota & kwitansi bisnis 1 ply cetak 2 warna untuk menonjolkan logo perusahaan dan identitas transaksi.',
        specs: ['1 Ply (2 Warna)', 'Opsi Cacah +50rb & Nomerator +50rb']
    },
    {
        id: 'nota-2ply-1w',
        category: 'Kartu Nama & Nota',
        name: 'Cetak Nota / Kwitansi 2 Ply (1 Warna)',
        price: 300000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-3 Hari Kerja',
        image: 'assets/images/prod-nota.jpg',
        desc: 'Nota NCR rangkap 2 ply cetak 1 warna (asli + arsip tembus langsung tanpa karbon tambahan).',
        specs: ['2 Ply Rangkap (1 Warna)', 'Opsi Cacah +50rb & Nomerator +50rb']
    },
    {
        id: 'nota-2ply-2w',
        category: 'Kartu Nama & Nota',
        name: 'Cetak Nota / Kwitansi 2 Ply (2 Warna)',
        price: 350000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-3 Hari Kerja',
        image: 'assets/images/prod-nota.jpg',
        desc: 'Nota NCR rangkap 2 ply cetak 2 warna dengan pilihan warna kertas putih, pink, kuning, hijau, atau biru.',
        specs: ['2 Ply Rangkap (2 Warna)', 'Opsi Cacah +50rb & Nomerator +50rb']
    },

    // === BUKU YASIN ===
    {
        id: 'yasin-hc-128',
        category: 'Buku Yasin',
        name: 'Buku Yasin Hard Cover (128 Halaman)',
        price: 25000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 50,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-yasin-hc.jpg',
        desc: 'Buku Yasin sampul keras (Hard Cover) elegan dengan ornament foil dan custom halaman foto almarhum/almarhumah.',
        specs: ['Isi Tebal 128 Hal', 'Bisa Custom Foto', 'Min. Pembuatan 50 pcs']
    },
    {
        id: 'yasin-hc-208',
        category: 'Buku Yasin',
        name: 'Buku Yasin Hard Cover (208 Halaman)',
        price: 30000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 50,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-yasin-hc.jpg',
        desc: 'Buku Yasin Hard Cover isi lengkap 208 halaman dengan beragam motif cover beludru dan motif floral mewah.',
        specs: ['Isi Tebal 208 Hal', 'Bisa Custom Foto', 'Min. Pembuatan 50 pcs']
    },
    {
        id: 'yasin-hc-405',
        category: 'Buku Yasin',
        name: 'Buku Yasin Hard Cover Majmu (405 Hal)',
        price: 45000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 50,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-yasin-hc.jpg',
        desc: 'Edisi lengkap Majmu Syarif 405 halaman berlapis Hard Cover premium dan custom sisipan doa serta foto keluarga.',
        specs: ['Majmu 405 Hal', 'Bisa Custom Foto', 'Min. Pembuatan 50 pcs']
    },
    {
        id: 'yasin-sc-128',
        category: 'Buku Yasin',
        name: 'Buku Yasin Soft Cover (128 Halaman)',
        price: 18000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 50,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-yasin-sc.jpg',
        desc: 'Buku Yasin ekonomis namun tetap berkelas dengan Cover Art Carton, Isi HVS Tebal 128 halaman, dan custom foto.',
        specs: ['Cover Art Carton & Isi HVS 128 Hal', 'Bisa Custom Foto', 'Min. 50 pcs']
    },

    // === KAOS, TOPI & ID CARD ===
    {
        id: 'kaos-30s-satuan',
        category: 'Kaos, Topi & ID Card',
        name: 'Kaos Custom 30s Sablon DTF (Satuan)',
        price: 85000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-kaos-dtf.jpg',
        desc: 'Kaos combed 30s adem dengan sablon DTF detail tajam, gradasi warna halus, dan tahan lama — bisa pesan satuan!',
        specs: ['Bahan Combed 30s', 'Sablon DTF High Detail', 'Bisa Order Satuan']
    },
    {
        id: 'kaos-30s-grosir',
        category: 'Kaos, Topi & ID Card',
        name: 'Kaos Custom 30s Sablon DTF (12 pcs)',
        price: 65000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 12,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-kaos-dtf.jpg',
        desc: 'Harga khusus paket komunitas, seragam panitia, dan brand clothing untuk pemesanan minimal 12 pcs kaos 30s DTF.',
        specs: ['Bahan Combed 30s', 'Paket Hemat Min. 12 pcs']
    },
    {
        id: 'kaos-24s-satuan',
        category: 'Kaos, Topi & ID Card',
        name: 'Kaos Custom 24s Sablon DTF (Satuan)',
        price: 95000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-kaos-dtf.jpg',
        desc: 'Kaos combed 24s lebih tebal dan kokoh dengan cetak sablon DTF full color tahan cuci & tidak mudah pudar.',
        specs: ['Bahan Combed 24s Tebal', 'Sablon DTF Full Color', 'Bisa Order Satuan']
    },
    {
        id: 'kaos-24s-grosir',
        category: 'Kaos, Topi & ID Card',
        name: 'Kaos Custom 24s Sablon DTF (12 pcs)',
        price: 75000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 12,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-kaos-dtf.jpg',
        desc: 'Paket hemat seragam perusahaan & event bahan combed 24s sablon DTF mulai minimal 12 pcs.',
        specs: ['Bahan Combed 24s Tebal', 'Paket Hemat Min. 12 pcs']
    },
    {
        id: 'idcard-sablon',
        category: 'Kaos, Topi & ID Card',
        name: 'ID Card + Lanyard Sablon (1 Set)',
        price: 25000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-idcard.jpg',
        desc: 'Paket ID Card PVC lengkap dengan tali lanyard sablon rapi untuk identifikasi karyawan perusahaan, event, maupun sekolah.',
        specs: ['1 Set ID Card + Lanyard Sablon', 'Cocok Karyawan & Panitia']
    },
    {
        id: 'idcard-printing',
        category: 'Kaos, Topi & ID Card',
        name: 'ID Card + Lanyard Printing (1 Set)',
        price: 35000,
        unit: 'set',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 2-4 Hari Kerja',
        image: 'assets/images/prod-idcard.jpg',
        desc: 'Tali lanyard full-color sublimation printing dua sisi berpadu ID Card berkualitas tinggi dengan kait besi kokoh.',
        specs: ['1 Set ID Card + Lanyard Full Print', 'Gradasi Warna Bebas']
    },
    {
        id: 'topi-jaring',
        category: 'Kaos, Topi & ID Card',
        name: 'Sablon Topi Jaring Custom',
        price: 20000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 12,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-topi.jpg',
        desc: 'Topi trucker/jaring custom logo perusahaan, klub, atau komunitas dengan sablon presisi dan nyaman dipakai.',
        specs: ['Model Topi Jaring', 'Minimal Order 12 pcs']
    },
    {
        id: 'topi-kain',
        category: 'Kaos, Topi & ID Card',
        name: 'Sablon Topi Kain Custom',
        price: 18000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 12,
        process: 'Proses 1-2 Hari Kerja',
        image: 'assets/images/prod-topi.jpg',
        desc: 'Topi bahan kain penuh dengan sablon custom suka-suka untuk merchandise promosi, seragam lapangan, dan gathering.',
        specs: ['Model Topi Kain', 'Minimal Order 12 pcs']
    },

    // === STEMPEL ===
    {
        id: 'stempel-flash-1w',
        category: 'Stempel',
        name: 'Stempel Otomatis / Flash (1 Warna)',
        price: 65000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-stempel-flash.jpg',
        desc: 'Stempel otomatis tanpa bantalan tinta terpisah, praktis dan tajam. Tersedia ukuran bulat & persegi lengkap.',
        specs: ['Bulat: 3.5 / 4 / 5 cm', 'Kotak: 6x2, 5x2, 3x1.5, 2x1.2 cm']
    },
    {
        id: 'stempel-flash-2w',
        category: 'Stempel',
        name: 'Stempel Otomatis / Flash (2 Warna)',
        price: 85000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-stempel-flash.jpg',
        desc: 'Stempel flash otomatis 2 warna tinta dalam satu cap untuk logo perusahaan dan stempel resmi instansi.',
        specs: ['2 Warna Tinta', 'Praktis Tinggal Tekan']
    },
    {
        id: 'stempel-manual',
        category: 'Stempel',
        name: 'Stempel Manual / Runaflek (1 Warna)',
        price: 50000,
        unit: 'pcs',
        mode: 'pcs',
        minQty: 1,
        process: 'Proses 1 Hari Jadi',
        image: 'assets/images/prod-stempel-manual.jpg',
        desc: 'Stempel gagang kayu klasik runaflek 1 warna (tanpa box) dengan ketajaman karet yang awet bertahun-tahun.',
        specs: ['Gagang Kayu Klasik', '1 Warna (Tanpa Box)', 'Ukuran Bulat & Persegi']
    },

    // === PARTISI, DISPLAY & CETAKAN LAIN (FROM COMPANY PROFILE) ===
    {
        id: 'xbanner-display',
        category: 'Partisi & Display',
        name: 'X-Banner & Y-Banner Display',
        price: null,
        unit: 'set',
        mode: 'custom',
        minQty: 1,
        process: 'Company Profile',
        image: 'assets/images/prod-xbanner.jpg',
        desc: 'Stand banner portabel lengkap dengan tiang X / Y yang ringan dan rapi untuk pameran, toko, maupun lobi kantor.',
        specs: ['Bahan Flexi / Albatros', 'Termasuk Tiang X / Y']
    },
    {
        id: 'rollup-albatros',
        category: 'Partisi & Display',
        name: 'Roll Up Banner Albatros',
        price: null,
        unit: 'set',
        mode: 'custom',
        minQty: 1,
        process: 'Company Profile',
        image: 'assets/images/prod-rollup.jpg',
        desc: 'Stand roll up aluminium premium dengan media cetak Albatros halus dan tas jinjing praktis untuk presentasi bisnis.',
        specs: ['Media Albatros Premium', 'Rangka Aluminium + Tas']
    },
    {
        id: 'neonbox-reklame',
        category: 'Partisi & Display',
        name: 'Neon Box & Reklame Toko',
        price: null,
        unit: 'unit',
        mode: 'custom',
        minQty: 1,
        process: 'Partisi Outdoor',
        image: 'assets/images/prod-neonbox.jpg',
        desc: 'Pembuatan dan pemasangan neon box akrilik/backlite serta papan reklame LED untuk memperkuat branding toko Anda.',
        specs: ['Rangka Besi & Akrilik / Backlite', 'Penerangan LED Hemat Daya']
    },
    {
        id: 'billboard-plang',
        category: 'Partisi & Display',
        name: 'Billboard & Plang Proyek / Perusahaan',
        price: null,
        unit: 'proyek',
        mode: 'custom',
        minQty: 1,
        process: 'Partisi Outdoor',
        image: 'assets/images/prod-billboard.jpg',
        desc: 'Konstruksi papan plang nama perusahaan, baliho, serta billboard reklame skala besar sesuai ukuran lokasi.',
        specs: ['Custom Ukuran & Rangka', 'Konsultasi Survei Lokasi']
    },
    {
        id: 'undangan-custom',
        category: 'Partisi & Display',
        name: 'Cetak Undangan & Company Profile',
        price: null,
        unit: 'pcs',
        mode: 'custom',
        minQty: 50,
        process: 'Offset & Digital',
        image: 'assets/images/prod-undangan.jpg',
        desc: 'Undangan pernikahan/acara eksklusif serta booklet Company Profile perusahaan dengan finishing lipat, pond, atau jilid.',
        specs: ['Desain Custom Elegan', 'Digital & Offset Printing']
    },
    {
        id: 'pin-ganci',
        category: 'Partisi & Display',
        name: 'Pin & Gantungan Kunci Souvenir',
        price: null,
        unit: 'pcs',
        mode: 'custom',
        minQty: 20,
        process: 'Merchandise',
        image: 'assets/images/prod-ganci.jpg',
        desc: 'Merchandise pin peniti dan gantungan kunci custom logo komunitas, seminar, promosi toko, serta souvenir acara.',
        specs: ['Tersedia Pin & Ganci', 'Print Laminasi Glossy/Doff']
    }
];

let activeCategory = 'Semua';
let searchTerm = '';
let activeModalProduct = null;
let adminAuthenticated = false;
let adminCsrfToken = null;
let admImageObjectUrl = null;
let SITE_CONTENT = JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT));
const siteObjectUrls = {};

function mergeSiteContent(custom) {
    const base = JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT));
    if (!custom || typeof custom !== 'object') return base;
    Object.keys(base).forEach((key) => {
        if (custom[key] === undefined || custom[key] === null) return;
        if (Array.isArray(base[key])) {
            if (Array.isArray(custom[key])) {
                base[key] = custom[key];
            }
        } else {
            const val = String(custom[key]);
            if (val !== '') {
                base[key] = val;
            }
        }
    });
    return base;
}

function setNodeText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function setNodeSrc(id, val) {
    const el = document.getElementById(id);
    if (el && val) el.src = val;
}

function buildWaHref(text) {
    return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
}

function applySiteContent(rawSite) {
    const s = mergeSiteContent(rawSite);
    SITE_CONTENT = s;
    WA_PHONE = (s.waNumber || '62895626621300').replace(/\D+/g, '') || '62895626621300';

    document.title = s.pageTitle;
    const metaDesc = document.getElementById('metaDescTag');
    if (metaDesc) metaDesc.setAttribute('content', s.metaDescription);
    const favicon = document.getElementById('siteFavicon');
    if (favicon) favicon.setAttribute('href', s.brandLogo);

    setNodeSrc('siteHeaderLogo', s.brandLogo);
    setNodeSrc('siteFooterLogo', s.brandLogo);
    setNodeText('siteBrandName', s.brandName);
    setNodeText('siteBrandTagline', s.brandTagline);

    setNodeText('navLinkKeunggulan', s.navKeunggulan);
    setNodeText('navLinkKatalog', s.navKatalog);
    setNodeText('navLinkCaraOrder', s.navCaraOrder);
    setNodeText('navLinkLegalitas', s.navLegalitas);
    setNodeText('navLinkKontak', s.navKontak);
    setNodeText('mobLinkKeunggulan', s.navKeunggulan);
    setNodeText('mobLinkKatalog', s.navKatalog);
    setNodeText('mobLinkCaraOrder', s.navCaraOrder);
    setNodeText('mobLinkLegalitas', s.navLegalitas);
    setNodeText('mobLinkKontak', s.navKontak);
    setNodeText('siteNavCtaText', s.navCtaText);

    const waGeneralHref = buildWaHref(`Halo ${s.brandName}, saya ingin konsultasi dan order cetakan.`);
    const navCtaBtn = document.getElementById('siteNavCtaBtn');
    if (navCtaBtn) navCtaBtn.href = waGeneralHref;

    // Hero
    setNodeText('siteHeroEyebrow', s.heroEyebrow);
    setNodeText('siteHeroTitle1', s.heroTitleLine1);
    setNodeText('siteHeroTitleGrad', s.heroTitleGradient);
    setNodeText('siteHeroSubtitle', s.heroSubtitle);
    setNodeText('siteHeroCta1', s.heroCtaPrimary);
    setNodeText('siteHeroCta2Text', s.heroCtaSecondary);
    setNodeSrc('siteHeroImg', s.heroImage);
    const heroCta2Btn = document.getElementById('siteHeroCta2Btn');
    if (heroCta2Btn) heroCta2Btn.href = buildWaHref(`Halo ${s.brandName}, saya ingin tanya penawaran cetak.`);

    const chipsEl = document.getElementById('siteHeroTelemetryGrid');
    if (chipsEl && Array.isArray(s.heroChips)) {
        chipsEl.innerHTML = s.heroChips.map(chip => `
            <div class="telemetry-chip">
                <span class="chip-label">${escapeHtml(chip.label)}</span>
                <strong class="chip-value">${escapeHtml(chip.value)}</strong>
            </div>
        `).join('');
    }

    // Keunggulan
    setNodeText('siteCapKicker', s.capKicker);
    setNodeText('siteCapTitle', s.capTitle);
    setNodeText('siteCapSubtitle', s.capSubtitle);
    setNodeSrc('siteCap1Img', s.capCard1Image);
    setNodeText('siteCap1Tag', s.capCard1Tag);
    setNodeText('siteCap1Title', s.capCard1Title);
    setNodeText('siteCap1Desc', s.capCard1Desc);
    setNodeText('siteCap2Title', s.capCard2Title);
    setNodeText('siteCap2Desc', s.capCard2Desc);
    setNodeText('siteCap3Title', s.capCard3Title);
    setNodeText('siteCap3Desc', s.capCard3Desc);
    setNodeText('siteCap4Title', s.capCard4Title);
    setNodeText('siteCap4Desc', s.capCard4Desc);
    setNodeText('siteCap5Tag', s.capCard5Tag);
    setNodeText('siteCap5Title', s.capCard5Title);
    setNodeText('siteCap5Desc', s.capCard5Desc);
    setNodeSrc('siteCap5Img1', s.capCard5Image1);
    setNodeSrc('siteCap5Img2', s.capCard5Image2);
    const cap5Link = document.getElementById('siteCap5Link');
    if (cap5Link) {
        cap5Link.textContent = s.capCard5LinkText;
        cap5Link.href = buildWaHref(`Halo ${s.brandName}, saya ingin konsultasi pembuatan ${s.capCard5Title}.`);
    }

    // Katalog Header & Empty State
    setNodeText('siteCatKicker', s.catKicker);
    setNodeText('siteCatTitle', s.catTitle);
    setNodeText('siteCatSubtitle', s.catSubtitle);
    const searchInp = document.getElementById('catalogSearchInput');
    if (searchInp) searchInp.placeholder = s.catSearchPlaceholder;
    setNodeText('siteCatEmptyTitle', s.catEmptyTitle);
    setNodeText('siteCatEmptyDesc', s.catEmptyDesc);
    setNodeText('resetCatalogFilterBtn', s.catEmptyBtn);

    // Cara Order
    setNodeText('siteOrderKicker', s.orderKicker);
    setNodeText('siteOrderTitle', s.orderTitle);
    setNodeText('siteOrderSubtitle', s.orderSubtitle);
    const stepsEl = document.getElementById('siteOrderStepsRail');
    if (stepsEl && Array.isArray(s.orderSteps)) {
        stepsEl.innerHTML = s.orderSteps.map(step => `
            <div class="step-node reveal is-visible">
                <span class="step-num">${escapeHtml(step.num)}</span>
                <h3>${escapeHtml(step.title)}</h3>
                <p>${escapeHtml(step.desc)}</p>
            </div>
        `).join('');
    }

    // Legalitas & Visi Misi
    setNodeText('siteLegalKicker', s.legalKicker);
    setNodeText('siteLegalTitle', s.legalTitle);
    setNodeText('siteLegalSubtitle', s.legalSubtitle);
    setNodeText('siteLegalVerifiedText', s.legalVerifiedBadge);
    setNodeText('siteLegalCardTitle', s.legalCardTitle);

    const legalList = document.getElementById('siteLegalSpecsList');
    if (legalList && Array.isArray(s.legalRows)) {
        legalList.innerHTML = s.legalRows.map(row => `
            <div class="spec-row">
                <dt>${escapeHtml(row.label)}</dt>
                <dd>${escapeHtml(row.value)}</dd>
            </div>
        `).join('');
    }

    setNodeText('siteVisionTag', s.visionTag);
    const visionList = document.getElementById('siteVisionList');
    if (visionList && Array.isArray(s.visionItems)) {
        visionList.innerHTML = s.visionItems.map(item => `<li>${escapeHtml(item)}</li>`).join('');
    }

    setNodeText('siteMissionTag', s.missionTag);
    const missionList = document.getElementById('siteMissionList');
    if (missionList && Array.isArray(s.missionItems)) {
        missionList.innerHTML = s.missionItems.map(item => `<li>${escapeHtml(item)}</li>`).join('');
    }

    // Kontak & Footer & Mobile Sheet
    setNodeText('siteContactKicker', s.contactKicker);
    setNodeText('siteContactTitle', s.contactTitle);
    setNodeText('siteContactSubtitle', s.contactSubtitle);
    setNodeText('siteContactWaLabel', s.contactWaLabel);
    setNodeText('siteContactWaVal', s.waDisplay);
    setNodeText('siteContactEmailLabel', s.contactEmailLabel);
    setNodeText('siteContactEmailVal', s.emailAddress);
    setNodeText('siteContactAddrLabel', s.contactAddressLabel);
    setNodeText('siteContactAddrVal', s.workshopAddress);

    const contactWaBtn = document.getElementById('siteContactWaBtn');
    if (contactWaBtn) {
        contactWaBtn.textContent = s.contactBtnWa;
        contactWaBtn.href = buildWaHref(`Halo ${s.brandName}, saya mau konsultasi cetak dan minta penawaran harga.`);
    }
    const contactEmailBtn = document.getElementById('siteContactEmailBtn');
    if (contactEmailBtn) {
        contactEmailBtn.textContent = s.contactBtnEmail;
        contactEmailBtn.href = `mailto:${s.emailAddress}?subject=${encodeURIComponent(`Permintaan Penawaran Cetak - ${s.brandName}`)}`;
    }

    setNodeText('siteMapTitle', s.mapTitle);
    setNodeText('siteMapSubtitle', s.workshopAddress);
    const mapQueryEncoded = encodeURIComponent(s.mapQuery || '-6.306750510519954, 107.30134705208188');
    const mapOpenBtn = document.getElementById('siteMapOpenBtn');
    if (mapOpenBtn) {
        mapOpenBtn.textContent = s.mapBtnLabel;
        mapOpenBtn.href = `https://www.google.com/maps/search/?api=1&query=${mapQueryEncoded}`;
    }
    const mapIframe = document.getElementById('siteMapIframe');
    if (mapIframe) {
        const nextMapSrc = `https://maps.google.com/maps?q=${mapQueryEncoded}&z=17&output=embed`;
        if (mapIframe.getAttribute('src') !== nextMapSrc) {
            mapIframe.setAttribute('src', nextMapSrc);
        }
    }

    setNodeText('siteFooterCopyright', s.footerCopyright);
    setNodeText('siteSheetSubtitle', `${s.brandName} · ${s.shortCity}`);
    setNodeText('siteSheetWaAddr', s.workshopAddress);
    const sheetWaBtn = document.getElementById('siteSheetWaBtn');
    if (sheetWaBtn) {
        sheetWaBtn.textContent = `Chat WhatsApp ${s.waDisplay}`;
        sheetWaBtn.href = waGeneralHref;
    }

    if (activeModalProduct) {
        recalcModalEstimate();
    }
}

function formatRupiah(amount) {
    if (amount === null || amount === undefined) return 'Konsultasi Harga';
    return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// === THEME TOGGLE ===
function syncThemeButton() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const lbl = document.getElementById('themeToggleText');
    const btn = document.getElementById('themeToggleBtn');
    const sheetDesc = document.getElementById('sheetThemeDesc');
    if (lbl) {
        lbl.textContent = current === 'dark' ? 'Terang' : 'Gelap';
    }
    if (btn) {
        btn.setAttribute('aria-pressed', current === 'dark' ? 'true' : 'false');
        btn.title = current === 'dark' ? 'Pindah ke Mode Terang' : 'Pindah ke Mode Gelap';
    }
    if (sheetDesc) {
        sheetDesc.textContent = current === 'dark' ? 'Saat ini Mode Gelap' : 'Saat ini Mode Terang';
    }
}

function toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';

    const apply = () => {
        root.setAttribute('data-theme', next);
        try {
            localStorage.setItem('sakinah_lp_theme', next);
        } catch (_) {}
        syncThemeButton();
    };

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && typeof document.startViewTransition === 'function') {
        root.classList.add('theme-transitioning');
        const vt = document.startViewTransition(() => {
            apply();
        });
        vt.finished.finally(() => {
            root.classList.remove('theme-transitioning');
        });
    } else {
        apply();
    }
}

// === CATALOG RENDERING & FILTER ===
function getCategories() {
    const seen = new Set();
    const list = ['Semua'];
    CATALOG_ITEMS.forEach(item => {
        if (!seen.has(item.category)) {
            seen.add(item.category);
            list.push(item.category);
        }
    });
    return list;
}

function renderCategoryPills() {
    const container = document.getElementById('categoryPills');
    if (!container) return;

    const cats = getCategories();
    container.innerHTML = cats.map(cat => {
        const count = cat === 'Semua'
            ? CATALOG_ITEMS.length
            : CATALOG_ITEMS.filter(x => x.category === cat).length;
        const activeCls = cat === activeCategory ? 'is-active' : '';
        return `
            <button type="button"
                    class="cat-pill ${activeCls}"
                    onclick="selectCategory('${escapeHtml(cat)}')">
                ${escapeHtml(cat)} (${count})
            </button>
        `;
    }).join('');
}

function selectCategory(cat) {
    activeCategory = cat;
    renderCategoryPills();
    renderCatalogGrid();
}

function renderCatalogGrid() {
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('catalogEmptyState');
    const counter = document.getElementById('catalogCounterText');
    if (!grid) return;

    const q = searchTerm.trim().toLowerCase();
    const filtered = CATALOG_ITEMS.filter(item => {
        const catOk = activeCategory === 'Semua' || item.category === activeCategory;
        if (!catOk) return false;
        if (q === '') return true;
        return item.name.toLowerCase().includes(q)
            || item.category.toLowerCase().includes(q)
            || item.desc.toLowerCase().includes(q)
            || item.specs.some(s => s.toLowerCase().includes(q));
    });

    if (counter) {
        counter.textContent = `${filtered.length} dari ${CATALOG_ITEMS.length} Produk & Layanan`;
    }

    if (filtered.length === 0) {
        grid.innerHTML = '';
        empty?.classList.remove('hidden');
        return;
    }

    empty?.classList.add('hidden');
    grid.innerHTML = filtered.map(item => {
        const priceHtml = item.price !== null
            ? `<div class="product-price">${formatRupiah(item.price)}</div><span class="product-unit">per ${escapeHtml(item.unit)}</span>`
            : `<div class="product-price">Custom / Survei</div><span class="product-unit">Hubungi WA untuk penawaran</span>`;

        const editChip = adminAuthenticated
            ? `<span role="button" tabindex="0" class="product-admin-edit-chip" onclick="event.stopPropagation(); openAdminProductModal('${escapeHtml(item.id)}');">Edit</span>`
            : '';

        return `
            <button type="button" class="product-card" onclick="openProductModal('${escapeHtml(item.id)}')">
                <div class="product-thumb">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">
                    <span class="product-badge-process">${escapeHtml(item.process)}</span>
                    ${editChip}
                </div>
                <div class="product-body">
                    <div>
                        <div class="product-cat-lbl">${escapeHtml(item.category)}</div>
                        <h3 class="product-title">${escapeHtml(item.name)}</h3>
                        <p class="product-note">${escapeHtml((item.specs && item.specs[0]) || '')}</p>
                    </div>
                    <div class="product-footer">
                        <div>${priceHtml}</div>
                        <span class="product-pill-go">Detail &rarr;</span>
                    </div>
                </div>
            </button>
        `;
    }).join('');
}

// === FLOATING PRODUCT DETAIL MODAL & ESTIMATOR ===
function openProductModal(id) {
    const item = CATALOG_ITEMS.find(x => x.id === id);
    if (!item) return;
    activeModalProduct = item;

    document.getElementById('modalProductImg').src = item.image;
    document.getElementById('modalProductImg').alt = item.name;
    document.getElementById('modalProductBadge').textContent = item.category;
    document.getElementById('modalProductProcess').textContent = item.process;
    document.getElementById('modalProductTitle').textContent = item.name;
    document.getElementById('modalProductPrice').textContent = item.price !== null ? formatRupiah(item.price) : 'Konsultasi Harga';
    document.getElementById('modalProductUnit').textContent = item.price !== null ? `/ ${item.unit}` : '· Sesuai ukuran & spesifikasi';
    document.getElementById('modalProductDesc').textContent = item.desc;

    document.getElementById('modalProductSpecs').innerHTML = item.specs
        .map(s => `<span class="spec-chip">${escapeHtml(s)}</span>`)
        .join('');

    const areaPane = document.getElementById('calcAreaInputs');
    const qtyPane = document.getElementById('calcQtyInputs');
    const calcBox = document.querySelector('.modal-calc-box');

    if (item.mode === 'm2') {
        calcBox.classList.remove('hidden');
        areaPane.classList.remove('hidden');
        qtyPane.classList.add('hidden');
        document.getElementById('calcWidthM').value = 2;
        document.getElementById('calcHeightM').value = 1;
        document.getElementById('calcAreaQty').value = 1;
    } else if (item.mode === 'pcs') {
        calcBox.classList.remove('hidden');
        areaPane.classList.add('hidden');
        qtyPane.classList.remove('hidden');
        document.getElementById('calcQty').min = item.minQty || 1;
        document.getElementById('calcQty').value = item.minQty || 1;
        document.getElementById('calcQtyUnitLbl').textContent = item.unit;
    } else {
        calcBox.classList.add('hidden');
    }

    recalcModalEstimate();

    const adminEditBtn = document.getElementById('modalAdminEditBtn');
    if (adminEditBtn) {
        adminEditBtn.classList.toggle('hidden', !adminAuthenticated);
    }

    const modal = document.getElementById('productModal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal')?.classList.add('hidden');
    document.body.style.overflow = '';
    activeModalProduct = null;
}

function recalcModalEstimate() {
    if (!activeModalProduct) return;
    const item = activeModalProduct;
    const estEl = document.getElementById('calcEstimateTotal');
    const waBtn = document.getElementById('modalWaOrderBtn');

    let waMessage = `Halo ${SITE_CONTENT.brandName}, saya ingin memesan:\n*${item.name}*`;

    if (item.mode === 'm2' && item.price !== null) {
        const w = Math.max(0.1, parseFloat(document.getElementById('calcWidthM').value) || 1);
        const h = Math.max(0.1, parseFloat(document.getElementById('calcHeightM').value) || 1);
        const q = Math.max(1, parseInt(document.getElementById('calcAreaQty').value) || 1);
        const total = Math.round(w * h * q * item.price);
        estEl.textContent = formatRupiah(total);
        waMessage += `\nUkuran: ${w}m x ${h}m\nJumlah: ${q} pcs\nEstimasi: ${formatRupiah(total)}`;
    } else if (item.mode === 'pcs' && item.price !== null) {
        const q = Math.max(1, parseInt(document.getElementById('calcQty').value) || 1);
        const total = Math.round(q * item.price);
        estEl.textContent = formatRupiah(total);
        waMessage += `\nJumlah: ${q} ${item.unit}\nEstimasi: ${formatRupiah(total)}`;
    } else {
        waMessage += `\nMohon info penawaran harga dan estimasi pengerjaan.`;
    }

    waBtn.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(waMessage)}`;
}

// === ADMIN PANEL, SERVER SESSION & SECURE EDITOR ===
function showLpToast(message) {
    const toast = document.getElementById('lpToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(window.__lpToastTimer);
    window.__lpToastTimer = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3200);
}

function syncAdminUi() {
    const bar = document.getElementById('adminFloatingBar');
    const footerBtn = document.getElementById('footerAdminBtn');
    const modalEditBtn = document.getElementById('modalAdminEditBtn');
    const sheetAdminTitle = document.getElementById('sheetAdminTitle');

    bar?.classList.toggle('hidden', !adminAuthenticated);
    if (footerBtn) {
        footerBtn.textContent = adminAuthenticated ? 'Panel Admin (Aktif)' : 'Admin';
    }
    if (sheetAdminTitle) {
        sheetAdminTitle.textContent = adminAuthenticated ? 'Panel Admin (Aktif)' : 'Admin Login';
    }
    if (modalEditBtn) {
        modalEditBtn.classList.toggle('hidden', !adminAuthenticated);
    }
    document.querySelectorAll('.admin-section-edit-pill').forEach(btn => {
        btn.classList.toggle('hidden', !adminAuthenticated);
    });
    renderCategoryPills();
    renderCatalogGrid();
}

async function bootstrapCatalogAndSession() {
    try {
        const res = await fetch(`${API_URL}?action=bootstrap`, {
            method: 'GET',
            credentials: 'same-origin',
            headers: { 'Accept': 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.items) && data.items.length > 0) {
            CATALOG_ITEMS = data.items;
        }
        if (data.site && typeof data.site === 'object') {
            applySiteContent(data.site);
        }
        adminAuthenticated = Boolean(data.authenticated);
        adminCsrfToken = data.csrf_token || null;
        syncAdminUi();
    } catch (_) {
        // Tetap gunakan fallback data katalog statis jika endpoint PHP tidak aktif
    }
}

function openAdminLoginModal() {
    if (adminAuthenticated) {
        openAdminProductModal();
        return;
    }
    const err = document.getElementById('adminLoginError');
    const inp = document.getElementById('adminLoginPassword');
    err?.classList.add('hidden');
    if (inp) inp.value = '';
    document.getElementById('adminLoginModal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => inp?.focus(), 40);
}

function closeAdminLoginModal() {
    document.getElementById('adminLoginModal')?.classList.add('hidden');
    document.body.style.overflow = '';
    const inp = document.getElementById('adminLoginPassword');
    if (inp) inp.value = '';
}

async function submitAdminLogin(e) {
    e.preventDefault();
    const err = document.getElementById('adminLoginError');
    const btn = document.getElementById('adminLoginSubmitBtn');
    const pass = document.getElementById('adminLoginPassword')?.value || '';

    err?.classList.add('hidden');
    btn.disabled = true;
    btn.textContent = 'Memverifikasi...';

    try {
        const res = await fetch(`${API_URL}?action=login`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ password: pass }),
        });
        const data = await res.json().catch(() => null);
        if (!data || typeof data !== 'object') {
            err.textContent = `Server PHP tidak aktif di alamat ini (HTTP ${res.status}). Buka lewat Laragon atau server PHP, bukan Live Server.`;
            err.classList.remove('hidden');
            return;
        }
        if (!res.ok || !data.ok) {
            err.textContent = data.message || 'Gagal masuk ke mode admin.';
            err.classList.remove('hidden');
            return;
        }

        adminAuthenticated = true;
        adminCsrfToken = data.csrf_token || null;
        closeAdminLoginModal();
        syncAdminUi();
        showLpToast('Mode Admin aktif. Anda dapat mengubah harga, gambar, dan produk.');
    } catch (_) {
        err.textContent = 'Koneksi ke server gagal. Pastikan situs berjalan di PHP/Laragon.';
        err.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Masuk ke Mode Admin';
    }
}

async function adminLogout() {
    try {
        await fetch(`${API_URL}?action=logout`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': adminCsrfToken || '',
            },
        });
    } catch (_) {}
    adminAuthenticated = false;
    adminCsrfToken = null;
    syncAdminUi();
    showLpToast('Keluar dari Mode Admin.');
}

function populateCategoryDatalist() {
    const dl = document.getElementById('admCategoryList');
    if (!dl) return;
    const cats = getCategories().filter(c => c !== 'Semua');
    dl.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}">`).join('');
}

function openAdminProductModal(productId = null) {
    if (!adminAuthenticated) {
        openAdminLoginModal();
        return;
    }

    const item = productId ? CATALOG_ITEMS.find(x => x.id === productId) : null;
    const isEdit = Boolean(item);

    populateCategoryDatalist();

    document.getElementById('adminEditorError')?.classList.add('hidden');
    document.getElementById('adminProductModalTitle').textContent = isEdit ? `Edit: ${item.name}` : 'Tambah Produk Katalog Baru';
    document.getElementById('admProdId').value = item ? item.id : '';
    document.getElementById('admExistingImg').value = item ? item.image : 'assets/images/hero-pro.jpg';
    document.getElementById('admImagePreview').src = item ? item.image : 'assets/images/hero-pro.jpg';
    document.getElementById('admImageFile').value = '';
    document.getElementById('admName').value = item ? item.name : '';
    document.getElementById('admCategory').value = item ? item.category : 'Banner & Bendera';
    document.getElementById('admPrice').value = (item && item.price !== null) ? item.price : '';
    document.getElementById('admUnit').value = item ? item.unit : 'pcs';
    document.getElementById('admMode').value = item ? item.mode : 'pcs';
    document.getElementById('admMinQty').value = item ? (item.minQty || 1) : 1;
    document.getElementById('admProcess').value = item ? item.process : 'Proses 1 Hari Jadi';
    document.getElementById('admDesc').value = item ? item.desc : '';
    document.getElementById('admSpecs').value = item && Array.isArray(item.specs) ? item.specs.join('\n') : '';

    const delBtn = document.getElementById('admDeleteBtn');
    if (delBtn) {
        delBtn.classList.toggle('hidden', !isEdit);
        delete delBtn.dataset.armed;
        delBtn.textContent = 'Hapus Produk';
    }

    closeProductModal();
    document.getElementById('adminProductModal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAdminProductModal() {
    document.getElementById('adminProductModal')?.classList.add('hidden');
    document.body.style.overflow = '';
    if (admImageObjectUrl) {
        URL.revokeObjectURL(admImageObjectUrl);
        admImageObjectUrl = null;
    }
}

async function submitAdminProduct(e) {
    e.preventDefault();
    const err = document.getElementById('adminEditorError');
    const btn = document.getElementById('admSaveBtn');
    err?.classList.add('hidden');

    const fd = new FormData();
    fd.append('csrf_token', adminCsrfToken || '');
    fd.append('id', document.getElementById('admProdId').value);
    fd.append('image', document.getElementById('admExistingImg').value);
    fd.append('name', document.getElementById('admName').value.trim());
    fd.append('category', document.getElementById('admCategory').value.trim());
    fd.append('price', document.getElementById('admPrice').value.trim());
    fd.append('unit', document.getElementById('admUnit').value.trim());
    fd.append('mode', document.getElementById('admMode').value);
    fd.append('minQty', document.getElementById('admMinQty').value);
    fd.append('process', document.getElementById('admProcess').value.trim());
    fd.append('desc', document.getElementById('admDesc').value.trim());
    fd.append('specs', document.getElementById('admSpecs').value);

    const fileInp = document.getElementById('admImageFile');
    if (fileInp?.files && fileInp.files[0]) {
        fd.append('image_file', fileInp.files[0]);
    }

    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    try {
        const res = await fetch(`${API_URL}?action=save_product`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': adminCsrfToken || '',
            },
            body: fd,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
            if (res.status === 401) {
                adminAuthenticated = false;
                syncAdminUi();
            }
            err.textContent = data.message || 'Gagal menyimpan produk.';
            err.classList.remove('hidden');
            return;
        }

        if (Array.isArray(data.items)) {
            CATALOG_ITEMS = data.items;
        }
        closeAdminProductModal();
        renderCategoryPills();
        renderCatalogGrid();
        showLpToast(data.message || 'Katalog berhasil disimpan.');
    } catch (_) {
        err.textContent = 'Gangguan koneksi saat menyimpan perubahan.';
        err.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Simpan Produk';
    }
}

async function deleteAdminProduct() {
    const id = document.getElementById('admProdId')?.value || '';
    const delBtn = document.getElementById('admDeleteBtn');
    const err = document.getElementById('adminEditorError');
    if (!id || !delBtn) return;

    if (delBtn.dataset.armed !== '1') {
        delBtn.dataset.armed = '1';
        delBtn.textContent = 'Klik Sekali Lagi untuk Hapus Permanen';
        return;
    }

    delBtn.disabled = true;
    delBtn.textContent = 'Menghapus...';

    try {
        const res = await fetch(`${API_URL}?action=delete_product`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': adminCsrfToken || '',
            },
            body: JSON.stringify({ id }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
            err.textContent = data.message || 'Gagal menghapus produk.';
            err.classList.remove('hidden');
            return;
        }
        if (Array.isArray(data.items)) {
            CATALOG_ITEMS = data.items;
        }
        closeAdminProductModal();
        renderCategoryPills();
        renderCatalogGrid();
        showLpToast(data.message || 'Produk dihapus.');
    } catch (_) {
        err.textContent = 'Gagal menghubungi server.';
        err.classList.remove('hidden');
    } finally {
        delBtn.disabled = false;
        delete delBtn.dataset.armed;
        delBtn.textContent = 'Hapus Produk';
    }
}

function openAdminPasswordModal() {
    if (!adminAuthenticated) {
        openAdminLoginModal();
        return;
    }
    document.getElementById('adminPassError')?.classList.add('hidden');
    document.getElementById('admCurrPass').value = '';
    document.getElementById('admNewPass').value = '';
    document.getElementById('admConfirmPass').value = '';
    document.getElementById('adminPasswordModal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAdminPasswordModal() {
    document.getElementById('adminPasswordModal')?.classList.add('hidden');
    document.body.style.overflow = '';
}

const SITE_SIMPLE_KEYS = [
    'brandName', 'brandTagline', 'shortCity', 'waNumber', 'waDisplay', 'emailAddress',
    'workshopAddress', 'mapQuery', 'pageTitle', 'metaDescription',
    'navKeunggulan', 'navKatalog', 'navCaraOrder', 'navLegalitas', 'navKontak', 'navCtaText',
    'footerCopyright',
    'heroEyebrow', 'heroTitleLine1', 'heroTitleGradient', 'heroSubtitle', 'heroCtaPrimary', 'heroCtaSecondary',
    'capKicker', 'capTitle', 'capSubtitle',
    'capCard1Tag', 'capCard1Title', 'capCard1Desc',
    'capCard2Title', 'capCard2Desc', 'capCard3Title', 'capCard3Desc', 'capCard4Title', 'capCard4Desc',
    'capCard5Tag', 'capCard5Title', 'capCard5Desc', 'capCard5LinkText',
    'catKicker', 'catTitle', 'catSubtitle', 'catSearchPlaceholder', 'catEmptyTitle', 'catEmptyDesc', 'catEmptyBtn',
    'orderKicker', 'orderTitle', 'orderSubtitle',
    'legalKicker', 'legalTitle', 'legalSubtitle', 'legalVerifiedBadge', 'legalCardTitle',
    'visionTag', 'missionTag',
    'contactKicker', 'contactTitle', 'contactSubtitle',
    'contactWaLabel', 'contactEmailLabel', 'contactAddressLabel', 'contactBtnWa', 'contactBtnEmail',
    'mapTitle', 'mapBtnLabel',
];

const SITE_IMAGE_KEYS = ['brandLogo', 'heroImage', 'capCard1Image', 'capCard5Image1', 'capCard5Image2'];

function switchSiteEditorTab(tabName) {
    document.querySelectorAll('#siteEditorTabs [data-site-tab]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-site-tab') === tabName);
    });
    document.querySelectorAll('#adminSiteForm [data-site-pane]').forEach(pane => {
        pane.classList.toggle('is-active', pane.getAttribute('data-site-pane') === tabName);
    });
    const scrollBox = document.querySelector('#adminSiteForm .site-tab-scroll');
    if (scrollBox) scrollBox.scrollTop = 0;
}

function appendOrderStepRow(step = { num: '', title: '', desc: '' }) {
    const host = document.getElementById('siteOrderStepsEditor');
    if (!host) return;
    const row = document.createElement('div');
    row.className = 'site-repeat-row is-step';
    row.innerHTML = `
        <label class="admin-field">
            <span>No</span>
            <input type="text" data-step-field="num" maxlength="10" value="${escapeHtml(step.num)}">
        </label>
        <label class="admin-field">
            <span>Judul Langkah</span>
            <input type="text" data-step-field="title" maxlength="100" value="${escapeHtml(step.title)}">
        </label>
        <label class="admin-field">
            <span>Keterangan</span>
            <input type="text" data-step-field="desc" maxlength="350" value="${escapeHtml(step.desc)}">
        </label>
        <button type="button" class="site-repeat-remove" aria-label="Hapus langkah">&times;</button>
    `;
    row.querySelector('.site-repeat-remove')?.addEventListener('click', () => row.remove());
    host.appendChild(row);
}

function appendLegalRow(item = { label: '', value: '' }) {
    const host = document.getElementById('siteLegalRowsEditor');
    if (!host) return;
    const row = document.createElement('div');
    row.className = 'site-repeat-row is-legal';
    row.innerHTML = `
        <label class="admin-field">
            <span>Label Identitas</span>
            <input type="text" data-legal-field="label" maxlength="100" value="${escapeHtml(item.label)}">
        </label>
        <label class="admin-field">
            <span>Isi / Nilai</span>
            <input type="text" data-legal-field="value" maxlength="400" value="${escapeHtml(item.value)}">
        </label>
        <button type="button" class="site-repeat-remove" aria-label="Hapus baris">&times;</button>
    `;
    row.querySelector('.site-repeat-remove')?.addEventListener('click', () => row.remove());
    host.appendChild(row);
}

function openAdminSiteModal(initialTab = 'brand') {
    if (!adminAuthenticated) {
        openAdminLoginModal();
        return;
    }

    const s = SITE_CONTENT;
    document.getElementById('adminSiteError')?.classList.add('hidden');

    SITE_SIMPLE_KEYS.forEach(key => {
        const el = document.getElementById(`siteInp_${key}`);
        if (el) el.value = s[key] ?? '';
    });

    SITE_IMAGE_KEYS.forEach(key => {
        const prev = document.getElementById(`sitePrev_${key}`);
        const fileInp = document.getElementById(`siteFile_${key}`);
        if (prev) prev.src = s[key] || '';
        if (fileInp) fileInp.value = '';
    });

    for (let i = 0; i < 3; i++) {
        const chip = (s.heroChips && s.heroChips[i]) || { label: '', value: '' };
        const lbl = document.getElementById(`siteInp_heroChip${i}Label`);
        const val = document.getElementById(`siteInp_heroChip${i}Value`);
        if (lbl) lbl.value = chip.label || '';
        if (val) val.value = chip.value || '';
    }

    const stepsHost = document.getElementById('siteOrderStepsEditor');
    if (stepsHost) {
        stepsHost.innerHTML = '';
        (s.orderSteps || []).forEach(st => appendOrderStepRow(st));
    }

    const legalHost = document.getElementById('siteLegalRowsEditor');
    if (legalHost) {
        legalHost.innerHTML = '';
        (s.legalRows || []).forEach(lr => appendLegalRow(lr));
    }

    const visionInp = document.getElementById('siteInp_visionItems');
    if (visionInp) visionInp.value = (s.visionItems || []).join('\n');
    const missionInp = document.getElementById('siteInp_missionItems');
    if (missionInp) missionInp.value = (s.missionItems || []).join('\n');

    switchSiteEditorTab(initialTab);
    document.getElementById('adminSiteModal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAdminSiteModal() {
    document.getElementById('adminSiteModal')?.classList.add('hidden');
    document.body.style.overflow = '';
    Object.keys(siteObjectUrls).forEach(k => {
        if (siteObjectUrls[k]) {
            URL.revokeObjectURL(siteObjectUrls[k]);
            delete siteObjectUrls[k];
        }
    });
}

async function submitAdminSite(e) {
    e.preventDefault();
    const err = document.getElementById('adminSiteError');
    const btn = document.getElementById('admSiteSaveBtn');
    err?.classList.add('hidden');

    const payload = {};
    SITE_SIMPLE_KEYS.forEach(key => {
        const el = document.getElementById(`siteInp_${key}`);
        if (el) payload[key] = el.value.trim();
    });
    SITE_IMAGE_KEYS.forEach(key => {
        payload[key] = SITE_CONTENT[key];
    });

    payload.heroChips = [0, 1, 2].map(i => ({
        label: document.getElementById(`siteInp_heroChip${i}Label`)?.value.trim() || '',
        value: document.getElementById(`siteInp_heroChip${i}Value`)?.value.trim() || '',
    }));

    payload.orderSteps = Array.from(document.querySelectorAll('#siteOrderStepsEditor .site-repeat-row')).map(row => ({
        num: row.querySelector('[data-step-field="num"]')?.value.trim() || '',
        title: row.querySelector('[data-step-field="title"]')?.value.trim() || '',
        desc: row.querySelector('[data-step-field="desc"]')?.value.trim() || '',
    })).filter(st => st.title !== '' || st.desc !== '');

    payload.legalRows = Array.from(document.querySelectorAll('#siteLegalRowsEditor .site-repeat-row')).map(row => ({
        label: row.querySelector('[data-legal-field="label"]')?.value.trim() || '',
        value: row.querySelector('[data-legal-field="value"]')?.value.trim() || '',
    })).filter(lr => lr.label !== '' || lr.value !== '');

    payload.visionItems = (document.getElementById('siteInp_visionItems')?.value || '')
        .split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    payload.missionItems = (document.getElementById('siteInp_missionItems')?.value || '')
        .split(/\r?\n/).map(x => x.trim()).filter(Boolean);

    const fd = new FormData();
    fd.append('csrf_token', adminCsrfToken || '');
    fd.append('site_json', JSON.stringify(payload));
    SITE_IMAGE_KEYS.forEach(key => {
        const fileInp = document.getElementById(`siteFile_${key}`);
        if (fileInp?.files && fileInp.files[0]) {
            fd.append(`img_${key}`, fileInp.files[0]);
        }
    });

    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    try {
        const res = await fetch(`${API_URL}?action=save_site`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': adminCsrfToken || '',
            },
            body: fd,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
            if (res.status === 401) {
                adminAuthenticated = false;
                syncAdminUi();
            }
            err.textContent = data.message || 'Gagal menyimpan teks situs.';
            err.classList.remove('hidden');
            return;
        }

        if (data.site && typeof data.site === 'object') {
            applySiteContent(data.site);
        }
        closeAdminSiteModal();
        showLpToast(data.message || 'Teks & profil situs diperbarui.');
    } catch (_) {
        err.textContent = 'Gangguan koneksi saat menyimpan teks situs.';
        err.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Simpan Semua Perubahan';
    }
}

async function submitAdminPassword(e) {
    e.preventDefault();
    const err = document.getElementById('adminPassError');
    const btn = document.getElementById('admSavePassBtn');
    err?.classList.add('hidden');

    const payload = {
        current_password: document.getElementById('admCurrPass').value,
        new_password: document.getElementById('admNewPass').value,
        confirm_password: document.getElementById('admConfirmPass').value,
    };

    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    try {
        const res = await fetch(`${API_URL}?action=change_password`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': adminCsrfToken || '',
            },
            body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
            err.textContent = data.message || 'Gagal mengganti password.';
            err.classList.remove('hidden');
            return;
        }
        if (data.csrf_token) {
            adminCsrfToken = data.csrf_token;
        }
        closeAdminPasswordModal();
        showLpToast(data.message || 'Password admin diperbarui.');
    } catch (_) {
        err.textContent = 'Gagal menghubungi server.';
        err.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Simpan Password Baru';
    }
}

function toggleMobileSheet(open) {
    const sheet = document.getElementById('lpMobileSheet');
    const backdrop = document.getElementById('lpMobileSheetBackdrop');
    if (!sheet || !backdrop) return;
    if (open) {
        backdrop.classList.remove('hidden');
        requestAnimationFrame(() => sheet.classList.add('is-open'));
        document.body.style.overflow = 'hidden';
    } else {
        sheet.classList.remove('is-open');
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function updateActiveMobileDockTab() {
    const scrollPos = window.scrollY + 180;
    const sections = ['legalitas', 'katalog', 'keunggulan', 'top'];
    let activeId = 'top';
    for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
            activeId = id;
            break;
        }
    }
    document.querySelectorAll('#lpMobileBottomNav [data-dock-target]').forEach(el => {
        el.classList.toggle('is-active', el.getAttribute('data-dock-target') === activeId);
    });
}

// === SCROLL REVEAL & BOOT ===
document.addEventListener('DOMContentLoaded', () => {
    syncThemeButton();
    renderCategoryPills();
    renderCatalogGrid();
    bootstrapCatalogAndSession();

    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
    document.getElementById('mobDockMoreBtn')?.addEventListener('click', () => toggleMobileSheet(true));
    document.getElementById('closeMobileSheetBtn')?.addEventListener('click', () => toggleMobileSheet(false));
    document.getElementById('lpMobileSheetBackdrop')?.addEventListener('click', () => toggleMobileSheet(false));
    document.querySelectorAll('[data-sheet-close]').forEach(el => {
        el.addEventListener('click', () => toggleMobileSheet(false));
    });
    document.getElementById('sheetThemeBtn')?.addEventListener('click', () => {
        toggleMobileSheet(false);
        toggleTheme();
    });
    document.getElementById('sheetAdminBtn')?.addEventListener('click', () => {
        toggleMobileSheet(false);
        openAdminLoginModal();
    });
    window.addEventListener('scroll', updateActiveMobileDockTab, { passive: true });
    updateActiveMobileDockTab();
    document.getElementById('footerAdminBtn')?.addEventListener('click', openAdminLoginModal);
    document.getElementById('adminAddProductBtn')?.addEventListener('click', () => openAdminProductModal(null));
    document.getElementById('adminEditSiteBtn')?.addEventListener('click', () => openAdminSiteModal('brand'));
    document.getElementById('adminChangePassBtn')?.addEventListener('click', openAdminPasswordModal);
    document.getElementById('adminLogoutBtn')?.addEventListener('click', adminLogout);
    document.getElementById('modalAdminEditBtn')?.addEventListener('click', () => {
        if (activeModalProduct) openAdminProductModal(activeModalProduct.id);
    });

    document.querySelectorAll('[data-open-site-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            openAdminSiteModal(btn.getAttribute('data-open-site-tab') || 'brand');
        });
    });
    document.querySelectorAll('#siteEditorTabs [data-site-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            switchSiteEditorTab(btn.getAttribute('data-site-tab') || 'brand');
        });
    });
    document.getElementById('siteAddOrderStepBtn')?.addEventListener('click', () => {
        const count = document.querySelectorAll('#siteOrderStepsEditor .site-repeat-row').length;
        appendOrderStepRow({ num: String(count + 1).padStart(2, '0'), title: '', desc: '' });
    });
    document.getElementById('siteAddLegalRowBtn')?.addEventListener('click', () => {
        appendLegalRow({ label: '', value: '' });
    });

    SITE_IMAGE_KEYS.forEach(key => {
        document.getElementById(`siteFile_${key}`)?.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            if (siteObjectUrls[key]) URL.revokeObjectURL(siteObjectUrls[key]);
            siteObjectUrls[key] = URL.createObjectURL(file);
            const prev = document.getElementById(`sitePrev_${key}`);
            if (prev) prev.src = siteObjectUrls[key];
        });
    });

    document.getElementById('adminLoginForm')?.addEventListener('submit', submitAdminLogin);
    document.getElementById('adminProductForm')?.addEventListener('submit', submitAdminProduct);
    document.getElementById('admDeleteBtn')?.addEventListener('click', deleteAdminProduct);
    document.getElementById('adminSiteForm')?.addEventListener('submit', submitAdminSite);
    document.getElementById('adminPassForm')?.addEventListener('submit', submitAdminPassword);

    document.getElementById('admImageFile')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (admImageObjectUrl) URL.revokeObjectURL(admImageObjectUrl);
        admImageObjectUrl = URL.createObjectURL(file);
        document.getElementById('admImagePreview').src = admImageObjectUrl;
    });

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    mobileBtn?.addEventListener('click', () => {
        mobileDrawer?.classList.toggle('is-open');
    });
    mobileDrawer?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
    });

    const searchInp = document.getElementById('catalogSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    searchInp?.addEventListener('input', () => {
        searchTerm = searchInp.value;
        clearBtn?.classList.toggle('hidden', searchTerm.trim() === '');
        renderCatalogGrid();
    });
    clearBtn?.addEventListener('click', () => {
        searchInp.value = '';
        searchTerm = '';
        clearBtn.classList.add('hidden');
        renderCatalogGrid();
    });
    document.getElementById('resetCatalogFilterBtn')?.addEventListener('click', () => {
        searchInp.value = '';
        searchTerm = '';
        clearBtn?.classList.add('hidden');
        selectCategory('Semua');
    });

    ['calcWidthM', 'calcHeightM', 'calcAreaQty', 'calcQty'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', recalcModalEstimate);
    });

    document.getElementById('closeModalBtn')?.addEventListener('click', closeProductModal);
    document.getElementById('closeLoginModalBtn')?.addEventListener('click', closeAdminLoginModal);
    document.getElementById('closeProductEditorBtn')?.addEventListener('click', closeAdminProductModal);
    document.getElementById('admCancelBtn')?.addEventListener('click', closeAdminProductModal);
    document.getElementById('closeSiteEditorBtn')?.addEventListener('click', closeAdminSiteModal);
    document.getElementById('admSiteCancelBtn')?.addEventListener('click', closeAdminSiteModal);
    document.getElementById('closePassModalBtn')?.addEventListener('click', closeAdminPasswordModal);

    ['productModal', 'adminLoginModal', 'adminProductModal', 'adminSiteModal', 'adminPasswordModal'].forEach(id => {
        document.getElementById(id)?.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                if (id === 'productModal') closeProductModal();
                if (id === 'adminLoginModal') closeAdminLoginModal();
                if (id === 'adminProductModal') closeAdminProductModal();
                if (id === 'adminSiteModal') closeAdminSiteModal();
                if (id === 'adminPasswordModal') closeAdminPasswordModal();
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeAdminLoginModal();
            closeAdminProductModal();
            closeAdminSiteModal();
            closeAdminPasswordModal();
            toggleMobileSheet(false);
        }
    });

    // Smooth Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
