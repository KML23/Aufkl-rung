/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StatusKader, Cadre, Role, Permission, Book, News, Agenda, MeetingMinutes, Announcement, ActivityLog } from "./types";

export const initialRoles: Role[] = [
  { id: "super_admin", name: "Super Admin", description: "Akses penuh ke seluruh sistem, manajemen permission, dan logs" },
  { id: "ketua_umum", name: "Ketua Umum", description: "Pimpinan tertinggi komisariat, akses ke semua modul dan notulen privat" },
  { id: "sekretaris_umum", name: "Sekretaris Umum", description: "Manajemen administrasi, surat menyurat, notulensi rapat, dan persuratan" },
  { id: "bendahara_umum", name: "Bendahara Umum", description: "Manajemen keuangan, laporan kas, dan anggaran program kerja" },
  { id: "kabid_organisasi", name: "Kabid Organisasi", description: "Manajemen struktur, kepengurusan, inventaris, dan periode aktif" },
  { id: "kabid_kader", name: "Kabid Kader", description: "Fokus perkaderan, tracing perkembangan kader, dan pelaksanaan DAD/DAM" },
  { id: "kabid_keilmuan", name: "Kabid Keilmuan", description: "Pengelolaan perpustakaan digital, modul keilmuan, dan diskusi filsafat" },
  { id: "kabid_hpkp", name: "Kabid HPKP", description: "Hubungan Perguruan Tinggi, Kemahasiswaan, dan Pemuda - Advokasi & opini publik" },
  { id: "kabid_media", name: "Kabid Media Propaganda", description: "Pengembangan website, poster dakwah, berita, and pemeliharaan SEO" },
  { id: "kabid_sosial", name: "Kabid Sosial Pemberdayaan Masyarakat", description: "Pengabdian masyarakat, bakti sosial, dan kerja sama kemanusiaan" },
  { id: "kabid_immawati", name: "Kabid Immawati", description: "Pembinaan kader perempuan (Immawati), kajian gender, dan kepemimpinan" },
  { id: "kabid_tabligh", name: "Kabid Tabligh dan Kajian Keislaman", description: "Penyusun materi dakwah Muhammadiyah, kajian rutin tafsir, dan ibadah" },
  { id: "anggota", name: "Anggota", description: "Akses default ke perpustakaan digital, profil pribadi, dan menu keanggotaan dasar" },
  { id: "alumni", name: "Alumni", description: "Database alumni, jejaring kerja, dan kontribusi bimbingan senior" }
];

export const initialPermissions: Permission[] = [
  // Modul Admin & RBAC
  { id: "manage_permissions", name: "Manage Permissions", category: "System", description: "Mengatur dynamic RBAC dan hak akses" },
  { id: "view_audit_logs", name: "View Audit Logs", category: "System", description: "Melihat riwayat aktivitas user (security)" },
  
  // Modul Pimpinan (Private)
  { id: "view_private_minutes", name: "View Private Minutes", category: "Pimpinan", description: "Melihat notulen rapat pimpinan internal harian" },
  { id: "create_announcement", name: "Create Announcement", category: "Pimpinan", description: "Membuat pengumuman penting & darurat komisariat" },
  { id: "manage_sop_docs", name: "Manage SOP", category: "Pimpinan", description: "Mengubah SOP, AD/ART dan pedoman tertulis" },

  // Modul Kader
  { id: "create_cadre", name: "Create Cadre Data", category: "Kader", description: "Menambahkan bio data anggota/cadre baru" },
  { id: "edit_cadre", name: "Edit Cadre Data", category: "Kader", description: "Mengubah riwayat perkaderan dan status keanggotaan" },
  { id: "export_kader_data", name: "Export/Import Cadre", category: "Kader", description: "Melakukan ekspor/impor data kader ke Excel/CSV" },

  // Modul Keilmuan
  { id: "manage_digital_library", name: "Manage Digilib", category: "Keilmuan", description: "Upload modul, e-book, jurnal, dan karya ilmiah" },

  // Modul HPKP
  { id: "manage_advocacy_posts", name: "Manage Advocacy", category: "HPKP", description: "Sikap kebijakan, artikel strategis, dan rilis aksi" },

  // Modul Media
  { id: "publish_news", name: "Publish News", category: "Media", description: "Menulis artikel berita, mengunggah galeri dan poster" },
  
  // Modul Bidang Lainnya
  { id: "manage_social_activities", name: "Manage Social Programs", category: "Sosial", description: "Pemberdayaan masyarakat & pelaporan dana sosial" },
  { id: "manage_immawati_data", name: "Manage Immawati", category: "Immawati", description: "Database kader perempuan & kajian keperempuanan" },
  { id: "manage_tabligh_events", name: "Manage Tabligh", category: "Tabligh", description: "Jadwal dakwah digital, materi tajdid, kemuhammadiyahan" }
];

// Mapping default roles to permissions
export const defaultRolePermissions: Record<string, string[]> = {
  super_admin: [
    "manage_permissions", "view_audit_logs", "view_private_minutes", "create_announcement", "manage_sop_docs",
    "create_cadre", "edit_cadre", "export_kader_data", "manage_digital_library", "manage_advocacy_posts",
    "publish_news", "manage_social_activities", "manage_immawati_data", "manage_tabligh_events"
  ],
  ketua_umum: [
    "view_private_minutes", "create_announcement", "manage_sop_docs", "create_cadre", "edit_cadre",
    "export_kader_data", "manage_digital_library", "manage_advocacy_posts", "publish_news"
  ],
  sekretaris_umum: [
    "view_private_minutes", "create_announcement", "manage_sop_docs", "create_cadre", "edit_cadre",
    "export_kader_data"
  ],
  bendahara_umum: [
    "view_private_minutes", "create_announcement"
  ],
  kabid_organisasi: [
    "view_private_minutes", "create_announcement", "manage_sop_docs"
  ],
  kabid_kader: [
    "view_private_minutes", "create_cadre", "edit_cadre", "export_kader_data", "create_announcement"
  ],
  kabid_keilmuan: [
    "view_private_minutes", "manage_digital_library", "create_announcement"
  ],
  kabid_hpkp: [
    "view_private_minutes", "manage_advocacy_posts", "create_announcement"
  ],
  kabid_media: [
    "view_private_minutes", "publish_news", "create_announcement"
  ],
  kabid_sosial: [
    "view_private_minutes", "manage_social_activities", "create_announcement"
  ],
  kabid_immawati: [
    "view_private_minutes", "manage_immawati_data", "create_announcement"
  ],
  kabid_tabligh: [
    "view_private_minutes", "manage_tabligh_events", "create_announcement"
  ],
  anggota: [],
  alumni: []
};

export const initialCadres: Cadre[] = [
  {
    id: "KAD001",
    name: "Muhammad Fathurrahman",
    nim: "220401010045",
    email: "fathur.aufklarung@gmail.com",
    phone: "081234567890",
    angkatan: "2022",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Informatika",
    roleInOrg: "Ketua Umum",
    statusKader: StatusKader.KADER_MADYA,
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", // Will fallback/use visually styled cards
    riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2022", "Darul Arqam Madya (DAM) PC IMM Sleman 2024", "Sekolah Ideopolitor 2024"],
    riwayatJabatan: ["Staf Bidang Hikmah (2022-2023)", "Kabid HPKP (2023-2024)", "Ketua Umum (2025-Sekarang)"],
    prestasi: ["Juara 1 National Website Design Competition", "Best Presenter Seminar Nasional Teknologi Hijau"],
    sertifikat: ["Sertifikat Kelulusan DAM", "Sertifikat Pemateri DAD"],
    gender: "L"
  },
  {
    id: "KAD002",
    name: "Siti Rahmawati",
    nim: "220401010078",
    email: "rahma.siti@gmail.com",
    phone: "089876543210",
    angkatan: "2022",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Kimia",
    roleInOrg: "Sekretaris Umum",
    statusKader: StatusKader.KADER_MADYA,
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2022", "Darul Arqam Madya (DAM) Sleman 2024"],
    riwayatJabatan: ["Staf Bidang Media (2022-2023)", "Sekretaris Umum (2024-Sekarang)"],
    prestasi: ["Mahasiswa Berprestasi Program Studi Teknik Kimia 2024"],
    sertifikat: ["Sertifikat Kelulusan DAM"],
    gender: "P"
  },
  {
    id: "KAD003",
    name: "Ahmad Dahlan Al-Hafiz",
    nim: "230401010102",
    email: "dahlan.hafiz@gmail.com",
    phone: "085233445566",
    angkatan: "2023",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Elektro",
    roleInOrg: "Kabid Tabligh & Kajian Keislaman",
    statusKader: StatusKader.KADER_DASAR,
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2023"],
    riwayatJabatan: ["Staf Bidang Tabligh (2023-2024)", "Kabid Tabligh (2024-Sekarang)"],
    prestasi: ["Juara II Musabaqah Syarhil Quran (MSQ) PTN/PTS se-DIY"],
    sertifikat: ["Sertifikat DAD Terbaik Komisariat"],
    gender: "L"
  },
  {
    id: "KAD004",
    name: "Immawati Fatmawati",
    nim: "230401020056",
    email: "fatma.aufklarung@gmail.com",
    phone: "081399887766",
    angkatan: "2304",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Sipil",
    roleInOrg: "Kabid Immawati",
    statusKader: StatusKader.KADER_DASAR,
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2023", "Latihan Instruktur Dasar (LID) DIY 2024"],
    riwayatJabatan: ["Staf Bidang Immawati (2023-2024)", "Kabid Immawati (2024-Sekarang)"],
    prestasi: ["Srikandi Engineering Innovator Grant 2024"],
    sertifikat: ["Sertifikat Kelulusan LID"],
    gender: "P"
  },
  {
    id: "KAD005",
    name: "Rizky Ramadhan",
    nim: "240401010190",
    email: "rizky.ramadhan03@gmail.com",
    phone: "087711223344",
    angkatan: "2024",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Mesin",
    roleInOrg: "Anggota Bidang Kader",
    statusKader: StatusKader.ANGGOTA,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2024"],
    riwayatJabatan: ["Staf Bidang Kader (2024-Sekarang)"],
    prestasi: [],
    sertifikat: ["Sertifikat DAD"],
    gender: "L"
  },
  {
    id: "KAD006",
    name: "Budi Santoso, S.T.",
    nim: "190401010111",
    email: "budi.santoso@alumni.com",
    phone: "081122334455",
    angkatan: "2019",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Mesin",
    roleInOrg: "Ketua Umum Demisioner (2021-2022)",
    statusKader: StatusKader.ALUMNI,
    photoUrl: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["DAD Aufklarung 2019", "DAM Sleman 2021", "Darul Arqam Paripurna (DAP) DPD DIY 2023"],
    riwayatJabatan: ["Ketua Bidang Organisasi (2020-2021)", "Ketua Umum (2021-2022)"],
    prestasi: ["Senior Mechanical Engineer di BUMN Konstruksi"],
    sertifikat: ["Sertifikat DAP"],
    gender: "L"
  },
  {
    id: "KAD007",
    name: "Irfan Rosyadi",
    nim: "240401010050",
    email: "irfan.engineering@gmail.com",
    phone: "083812348765",
    angkatan: "2024",
    komisariat: "Aufklarung Teknik",
    fakultas: "Fakultas Teknik",
    prodi: "Teknik Kimia",
    roleInOrg: "Calon Anggota",
    statusKader: StatusKader.CALON_ANGGOTA,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    riwayatKaderisasi: ["Masta (Masa Taaruf) IMM 2024"],
    riwayatJabatan: ["Peserta Pembinaan Calon Anggota (2024-Sekarang)"],
    prestasi: [],
    sertifikat: [],
    gender: "L"
  }
];

export const initialLibBooks: Book[] = [
  {
    id: "B001",
    title: "Sistem Perkaderan Ikatan (SPI)",
    author: "Dewan Pimpinan Pusat IMM",
    category: "Modul Kaderisasi",
    description: "Pedoman baku perkaderan Ikatan Mahasiswa Muhammadiyah sebagai acuan pelaksanaan DAD, DAM, DAP, dan perkaderan pendukung di seluruh tingkatan kepemimpinan.",
    fileSize: "4.8 MB",
    pdfPages: 182,
    downloadCount: 312,
    coverUrl: "",
    year: "2021"
  },
  {
    id: "B002",
    title: "Darul Arqam Dasar (DAD) Aufklarung Reader",
    author: "Tim Instruktur Aufklarung Teknik",
    category: "Modul Kaderisasi",
    description: "Kumpulan artikel pilihan mengenai Pancasila, Sejarah Muhammadiyah, Filsafat Berfikir, Ideologi IMM (Nilai Dasar Ikatan), dan pengantar Gerakan Kiri Islam.",
    fileSize: "8.2 MB",
    pdfPages: 215,
    downloadCount: 450,
    coverUrl: "",
    year: "2024"
  },
  {
    id: "B003",
    title: "Muhammadiyah Gerakan Praksis & Teologi Al-Ma'un",
    author: "Dr. K.H. Ahmad Dahlan",
    category: "Kemuhammadiyahan",
    description: "Refleksi historis bagaimana Muhammadiyah mengimplementasikan gagasan pembebasan kaum tertindas (dhu'afa dan mustadh'afin) melalui gerakan pendidikan, kesehatan, dan pelayanan sosial.",
    fileSize: "3.1 MB",
    pdfPages: 140,
    downloadCount: 220,
    coverUrl: "",
    year: "1988"
  },
  {
    id: "B004",
    title: "Filsafat Ilmu dan Teknologi: Etika Profesi Teknik",
    author: "Prof. Dr. Ir. Aufklarung, M.T.",
    category: "Teknik/Sains",
    description: "Kajian filsafat mengenai epistemologi sains modern dan tantangan moral insinyur muslim dalam merancang solusi teknologi yang berwawasan lingkungan dan humanis.",
    fileSize: "5.5 MB",
    pdfPages: 290,
    downloadCount: 165,
    coverUrl: "",
    year: "2022"
  },
  {
    id: "B005",
    title: "Kritik Atas Modernitas & Kapitalisme Teknologi",
    author: "Herbert Marcuse dkk.",
    category: "Sosial Politik",
    description: "Refleksi Mazhab Frankfurt terhadap reifikasi rasionalitas teknik dan dominasi kesadaran instrumental dalam masyarakat kapitalis modern. Buku kajian wajib Bidang MP/HPKP.",
    fileSize: "6.7 MB",
    pdfPages: 310,
    downloadCount: 189,
    coverUrl: "",
    year: "2015"
  },
  {
    id: "B006",
    title: "Teologi Gerakan Perempuan Islam: Refleksi Immawati",
    author: "Kornelis dkk.",
    category: "E-Book Umum",
    description: "Eksplorasi gagasan emansipatoris perempuan dalam Muhammadiyah, menegasi subordinasi, dan mendesain strategi organisasi insklusif berlandaskan gender kontemporer sains Islam.",
    fileSize: "2.9 MB",
    pdfPages: 125,
    downloadCount: 112,
    coverUrl: "",
    year: "2023"
  }
];

export const initialNews: News[] = [
  {
    id: "N001",
    title: "Pernyataan Sikap HPKP Aufklarung Teknik Terhadap Isu Privatisasi Ruang Publik Kota",
    slug: "pernyataan-sikap-hpkp-privatisasi-ruang-publik",
    content: "Ikatan Mahasiswa Muhammadiyah (IMM) Komisariat Aufklarung Fakultas Teknik menyatakan penolakan keras terhadap segala bentuk represi dan komersialisasi ruang hidup rakyat miskin kota. Pembangunan infrastruktur harus berorientasi pada kemaslahatan ekologis dan hak-hak dasar manusia, bukan kepentingan oligarki.\n\nBidang HPKP (Hubungan Perguruan Tinggi, Kemahasiswaan, dan Pemuda) menegaskan pentingnya moralitas sains, di mana insinyur lulusan universitas muhammadiyah harus mendedikasikan ilmunya untuk advokasi sipil dan perlindungan lingkungan.",
    excerpt: "IMM Aufklarung Teknik secara resmi menolak keras segala represi dan komersialisasi ruang hidup perkotaan serta mendesak penerapan etos sains kerakyatan.",
    category: "Sikap HPKP",
    tags: ["Advokasi", "HPKP", "Sosial Politik", "Sikap Resmi"],
    author: "Kanda Fatur (Ketua Umum)",
    date: "2026-06-05",
    imageUrl: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&auto=format&fit=crop&q=80",
    views: 184
  },
  {
    id: "N002",
    title: "Kajian Epistemologi Teknologi: Dekonstruksi Paradigma Positivisme Sains Modern",
    slug: "kajian-epistemologi-teknologi-aufklarung",
    content: "Bidang Keilmuan IMM Aufklarung Teknik sukses menyelenggarakan Kajian Rutin dwimingguan bertema Filsafat Ilmu dan Dekonstruksi Positivisme. Kajian ini mengkritik pandangan sains yang netral nilai. Nyatanya, perkembangan teknologi saat ini tak lepas dari hegemoni utilitas materialis barat.\n\nDalam paparannya, pemateri mendesak pentingnya 'Integritas Saintifik Muhammadiyah', di mana spiritualitas, keilmuan keteknikan, dan kemanusiaan terintegrasi secara utuh.",
    excerpt: "Kajian Bidang Keilmuan mengkritik keras netralitas sains barat, menekankan perlunya integrasi spiritualitas, keinsinyuran, dan nilai-nilai Al-Ma'un.",
    category: "Opini",
    tags: ["Filsafat", "Keilmuan", "Diskusi", "Teknologi"],
    author: "Immawan Al-Kindi (Kabid Keilmuan)",
    date: "2026-06-02",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80",
    views: 142
  },
  {
    id: "N003",
    title: "Satu Dekade IMM Aufklarung: Merawat Nalar Kritis di Menara Gading Teknik",
    slug: "satu-dekade-imm-aufklarung-teknik",
    content: "Didirikan di tengah kultur teknik yang cenderung pragmatis dan mekanis, IMM Aufklarung Teknik konsisten membelokkan arus kaderisasi ke ruang dialektika kritis. Menjelang satu dekade usianya, comisariat ini merancang agenda besar refleksi sejarah perjuangan gerakan mahasiswa.\n\nDari sekian banyak alumni yang berkiprah di sektor rekayasa, industri, akademisi, hingga pengambil kebijakan publik, semuanya berkumpul memberi panduan arah gerak perkaderan teknik masa depan.",
    excerpt: "Memperingati satu dekade berdarah-darah di Fakultas Teknik, IMM Aufklarung menggelar temu alumni dan orasi kebudayaan bertema 'Moral Insani, Nalar Teknik'.",
    category: "Kabar Komisariat",
    tags: ["Sejarah", "Anniversary", "Alumni", "Milad"],
    author: "Siti Rahmawati (Sekum)",
    date: "2026-05-28",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80",
    views: 298
  }
];

export const initialAgendas: Agenda[] = [
  {
    id: "A001",
    title: "Darul Arqam Dasar (DAD) Raya Komisariat Aufklarung FT 2026",
    date: "2026-06-15",
    time: "08:00 - Selesai (3 Hari 2 Malam)",
    location: "Pusat Diklat Muhammadiyah Kaliurang",
    type: "Kaderisasi",
    description: "Perkaderan formal tingkat utama organisasi untuk mencetak kader pimpinan yang akademis, religius, dan kritis. Pendaftaran dibuka untuk mahasiswa aktif Fakultas Teknik.",
    status: "Mendatang"
  },
  {
    id: "A002",
    title: "Kajian Immawati Kontemporer: Gender, Sains, dan Masa Depan Technopreneur",
    date: "2026-06-10",
    time: "15:30 - 17:30 WIB",
    location: "Selasar Masjid Kampus KH Mas Mansur & Zoom",
    type: "Kajian",
    description: "Bedah tulisan dan perumusan paradigma kepemimpinan perempuan dalam menyongsong iklim engineering yang sosiologis dan emansipatif.",
    status: "Mendatang"
  },
  {
    id: "A003",
    title: "Aksi Damai HPKP: Menggugat Eksploitasi Air Bawah Tanah Industri",
    date: "2026-06-12",
    time: "09:00 WIB - Selesai",
    location: "Titik Nol KM Kota Yogyakarta",
    type: "Aksi Advokasi",
    description: "Kolaborasi bersama Aliansi Rakyat Menolak Privatisasi Air Daerah. Bentuk pengabdian etis berlandaskan teknik hidrologi dan lingkungan kemanusiaan.",
    status: "Mendatang"
  },
  {
    id: "A004",
    title: "Rapat Kerja Tengah Periode (RKTP) PK IMM Aufklarung",
    date: "2026-05-15",
    time: "13:00 WIB",
    location: "Sekretariat Bersama IMM Aufklarung, Lantai 2",
    type: "Rapat",
    description: "Evaluasi program kerja bulanan serta pelurusan target perkaderan menyambut agenda DAD Kebangsaan dan Sekolah Sains Teknologi Lingkungan.",
    status: "Selesai"
  }
];

export const initialMeetingMinutes: MeetingMinutes[] = [
  {
    id: "M001",
    title: "Rapat Bidang Kader & Pimpinan Harian: Persiapan DAD Raya 2026",
    date: "2026-06-05",
    notulis: "Siti Rahmawati (Sekum)",
    pimpinanRapat: "Muhammad Fathurrahman (Ketu)",
    content: "Rapat internal harian membahas pembentukan Steering Committee (SC) dan Organizing Committee (OC) untuk DAD Raya Aufklarung Teknik 2026.\n\nSerta penyusunan anggaran kebutuhan logistik, negosiasi tempat di Kaliurang, dan koordinasi dengan Korkom & PC IMM Sleman perihal utusan instruktur pendamping.",
    decisions: [
      "SC disepakati dipimpin oleh Immawan Rizky (Kabid Kader)",
      "OC dikomandoi oleh Immawan Fajar (Teknik Mesin 24)",
      "Target peserta minimum 35 peserta dideklarasikan lulus seleksi berkas & screening ideologi",
      "Draft proposal harus rampung tanggal 8 Juni untuk diajukan ke Dekanat Fakultas Teknik"
    ],
    attachments: [
      { name: "Draft_Proposal_DAD_2026.docx", size: "1.2 MB" },
      { name: "SOP_Screening_DAD_Aufklarung.pdf", size: "840 KB" }
    ]
  },
  {
    id: "M002",
    title: "Evaluasi Hubungan Internal dekanat & Isu Advokasi Parkir Teknik",
    date: "2026-05-20",
    notulis: "Siti Rahmawati (Sekum)",
    pimpinanRapat: "Immawan Ilyas (Kabid HPKP)",
    content: "Rapat pimpinan merespon aduan mahasiswa mengenai sistem parkir berbayar baru di area Fakultas Teknik yang memberatkan mahasiswa miskin dan staf outsourcing.\n\nIMM sebagai wadah advokasi akan menghimpun angket kajian utilitas, menganalisis dasar hukum kelayakan parkir mandiri, dan berdialog dengan Wakil Dekan III Bidang Kemahasiswaan.",
    decisions: [
      "Mengadakan survey kuesioner digital ke seluruh mahasiswa Teknik mulai 22 Mei",
      "Penyusunan naskah kajian kelayakan teknik sipil & transportasi parkir FT",
      "Audiensi tertulis perdana diajukan dalam tenggat waktu 3 hari setelah data terhimpun"
    ],
    attachments: [
      { name: "Kuesioner_Aduan_Parkir.xlsx", size: "310 KB" }
    ]
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: "AN001",
    title: "🚨 DARURAT PERKADERAN: Pengumpulan Berkas Calon Peserta DAD Aufklarung Raya",
    content: "Diingatkan kepada seluruh penanggung jawab screening komisariat dan calon anggota pendaftar DAD Raya 2026, batas akhir pengisian formulir pendaftaran dan pengunggahan esai bertema 'Peranku untuk Masyarakat di Era Disrupsi Teknologi' diperpanjang hingga Rabu, 10 Juni 2026 pukul 23.59 WIB. Tidak ada perpanjangan susulan dedikasi!",
    type: "important",
    date: "2026-06-06",
    sender: "Bidang Kader PC IMM / SC DAD"
  },
  {
    id: "AN002",
    title: "Konsolidasi Akbar Teknik: Suara Mahasiswa FT Melawan Kenaikan UKT",
    content: "Panggilan juang untuk seluruh kader IMM Aufklarung Teknik dan Aliansi Mahasiswa Peduli Pendidikan. Forum Konsolidasi akan diadakan pada Senin malam, 8 Juni 2026 di Hall Teknik Sipil pukul 19.30 WIB. Menghadirkan narasumber tim ahli ekonomi publik muhammadiyah dan pakar hukum agraria. Solidaritas Adalah Kunci!",
    type: "emergency",
    date: "2026-06-07",
    sender: "Bidang HPKP Komisariat"
  },
  {
    id: "AN003",
    title: "Alhamdulillah: Rilis Digital Library Komisariat Aufklarung Versi 2.0 Web Ready",
    content: "Kabar gembira bagi pecinta diskursus literasi. Bidang Keilmuan bekerjasama dengan Bidang Propaganda telah meluncurkan sistem Digital Library terpadu di website baru kita. Kini seluruh kader dapat mengunduh materi DAD, buku-buku filsafat kiri, sosiologi, kemuhammadiyahan, serta jurnal teknik secara gratis. Gunakan password kaderisasi anda.",
    type: "normal",
    date: "2026-06-01",
    sender: "Bidang Keilmuan & Media"
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: "L001",
    user: "Muhammad Fathurrahman (Super Admin/Ketua)",
    action: "UPDATE_PERMISSION",
    timestamp: "2026-06-07T16:45:00Z",
    details: "Mengubah konfigurasi permission 'publish_news' untuk role 'Kabid Media Propaganda'",
    ipAddress: "192.168.1.100"
  },
  {
    id: "L002",
    user: "Siti Rahmawati (Sekretaris Umum)",
    action: "CREATE_CADRE",
    timestamp: "2026-06-07T15:20:00Z",
    details: "Menambahkan data anggota baru atas nama 'Irfan Rosyadi' (NIM: 240401010050)",
    ipAddress: "192.168.1.105"
  },
  {
    id: "L003",
    user: "Rizky Ramadhan (Kabid Kader)",
    action: "EXPORT_EXCEL",
    timestamp: "2026-06-07T14:10:00Z",
    details: "Melakukan ekspor 256 data kader aktif Komisariat Aufklarung Teknik ke file Excel 'kader_aktif_juni2026.xlsx'",
    ipAddress: "192.168.1.121"
  },
  {
    id: "L004",
    user: "Ahmad Dahlan Al-Hafiz (Tabligh)",
    action: "UPLOAD_BOOK",
    timestamp: "2026-06-06T09:30:00Z",
    details: "Menambahkan e-book 'Teologi Gerakan Perempuan Islam: Srikandi Transformatif'",
    ipAddress: "192.168.1.88"
  }
];

// Timeline sejarah singkat untuk Tentang Kami
export const historyTimeline = [
  { year: "2016", event: "Inisiasi & Deklarasi Berdirinya IMM Komisariat Aufklarung Fakultas Teknik oleh 5 pionir kader tangguh." },
  { year: "2018", event: "Penyelenggaraan Darul Arqam Dasar Mandiri pertama menyedot animo puluhan mahasiswa kritis Teknik Sipil & Elektro." },
  { year: "2020", event: "Era Pandemi Covid-21, digitalisasi kaderisasi, peluncuran 'Sains Al-Ma'un Digital Hub' penyedia bantuan alat medis." },
  { year: "2022", event: "Penganugerahan Komisariat Terproduktif Se-Regional Kaderisasi oleh Korkom dalam membendung apatis pragmatisme mahasiswa teknik." },
  { year: "2025", event: "Ekspansi jaringan alumni nasional, pembangunan Sekretariat Mandiri, serta perluncuran website integrasi multi-dashboard modern." }
];
