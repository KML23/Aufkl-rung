/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import { 
  ArrowRight, 
  BookOpen, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  Award, 
  Search, 
  Download, 
  Eye, 
  ChevronRight, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  User, 
  Share2, 
  Heart,
  Maximize2,
  Bookmark,
  Smartphone,
  ChevronLeft
} from "lucide-react";
import { Cadre, Book, News, Agenda, StatusKader } from "../types";
import { historyTimeline } from "../data";

interface PublicPortalProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "light" | "dark";
  cadres: Cadre[];
  onAddCadre: (newCadre: Cadre) => void;
  books: Book[];
  onDownloadBook: (bookId: string) => void;
  news: News[];
  agendas: Agenda[];
}

export default function PublicPortal({
  activeTab,
  setActiveTab,
  theme,
  cadres,
  onAddCadre,
  books,
  onDownloadBook,
  news,
  agendas
}: PublicPortalProps) {
  // Recruitment Form State
  const [formData, setFormData] = useState({
    name: "",
    nim: "",
    email: "",
    phone: "",
    angkatan: "2025",
    prodi: "Teknik Informatika",
    gender: "L" as "L" | "P"
  });
  const [isJoinedSubmitting, setIsJoinedSubmitting] = useState(false);
  const [successJoinMsg, setSuccessJoinMsg] = useState("");

  // Digilib State
  const [selectedBookCategory, setSelectedBookCategory] = useState<string>("Semua");
  const [searchBookTerm, setSearchBookTerm] = useState("");
  const [readingBook, setReadingBook] = useState<Book | null>(null);
  const [readingPage, setReadingPage] = useState(1);

  // News State
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<string>("Semua");
  const [searchNewsTerm, setSearchNewsTerm] = useState("");
  const [readingNews, setReadingNews] = useState<News | null>(null);

  // Gallery state
  const [activeGalleryAlbum, setActiveGalleryAlbum] = useState<"Semua" | "Kaderisasi" | "Kajian" | "Aksi">("Semua");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Structural Active Period state
  const [structuralPeriod, setStructuralPeriod] = useState<"2025-2026" | "2023-2024">("2025-2026");

  // Contact State
  const [contactForm, setContactForm] = useState({ name: "", email: "", msg: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Filtered lists
  const filteredBooks = books.filter(b => {
    const matchesCat = selectedBookCategory === "Semua" || b.category === selectedBookCategory;
    const matchesKeyword = b.title.toLowerCase().includes(searchBookTerm.toLowerCase()) || b.author.toLowerCase().includes(searchBookTerm.toLowerCase());
    return matchesCat && matchesKeyword;
  });

  const filteredNews = news.filter(n => {
    const matchesCat = selectedNewsCategory === "Semua" || n.category === selectedNewsCategory;
    const matchesKeyword = n.title.toLowerCase().includes(searchNewsTerm.toLowerCase()) || n.content.toLowerCase().includes(searchNewsTerm.toLowerCase());
    return matchesCat && matchesKeyword;
  });

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.nim || !formData.email || !formData.phone) {
      alert("Harap lengkapi semua field pendaftaran.");
      return;
    }
    setIsJoinedSubmitting(true);
    setTimeout(() => {
      const isNimExists = cadres.some(c => c.nim === formData.nim);
      if (isNimExists) {
        setIsJoinedSubmitting(false);
        alert("NIM ini sudah terdaftar di database kaderisasi kami!");
        return;
      }
      
      const newCadreObj: Cadre = {
        id: `KAD${Date.now().toString().slice(-4)}`,
        name: formData.name,
        nim: formData.nim,
        email: formData.email,
        phone: formData.phone,
        angkatan: formData.angkatan,
        komisariat: "Aufklarung Teknik",
        fakultas: "Fakultas Teknik",
        prodi: formData.prodi,
        roleInOrg: "Calon Kader Baru",
        statusKader: StatusKader.CALON_ANGGOTA,
        photoUrl: "",
        riwayatKaderisasi: ["Masta (Masa Ta'aruf) IMM 2025"],
        riwayatJabatan: ["Peserta Pembinaan Anggota Baru (2026)"],
        prestasi: [],
        sertifikat: [],
        gender: formData.gender
      };

      onAddCadre(newCadreObj);
      setIsJoinedSubmitting(false);
      setSuccessJoinMsg(`Syukurlah! Immawan/Immawati ${formData.name} berhasil terdaftar. Tim Bidang Kader kami akan segera menghubungi nomor Whatsapp anda untuk screening DAD Raya!`);
      setFormData({
        name: "",
        nim: "",
        email: "",
        phone: "",
        angkatan: "2025",
        prodi: "Teknik Informatika",
        gender: "L"
      });
    }, 1200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.msg) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: "", email: "", msg: "" });
    }, 4000);
  };

  // Static stats calculation
  const totalKader = cadres.length;
  const kaderAktif = cadres.filter(c => c.statusKader !== StatusKader.ALUMNI && c.statusKader !== StatusKader.NON_AKTIF).length;
  const totalAlumni = cadres.filter(c => c.statusKader === StatusKader.ALUMNI).length;
  const totalDownload = books.reduce((acc, current) => acc + current.downloadCount, 0);

  return (
    <div className={`py-6 md:py-10 shadow-inner px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${theme === "dark" ? "text-gray-100" : "text-gray-800"}`}>
      
      {/* 1. BERANDA (HOME) */}
      {activeTab === "beranda" && (
        <div id="section-beranda" className="space-y-16 animate-fade-in">
          
          {/* Hero Section styled strictly according to elegant dark instruction */}
          <div className="relative rounded-3xl overflow-hidden bg-[#1A1D24] p-8 md:p-14 text-[#F8F9FA] shadow-2xl border border-[#2D3139] flex flex-col justify-center">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#800020]/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#800020]/20 text-[#C04040] text-xs font-bold rounded-full border border-[#800020]/30 uppercase tracking-widest font-mono">
                <span className="w-2 h-2 rounded-full bg-[#C04040] animate-pulse" />
                Tahun Jihad 2026 • Pendaftaran DAD Raya Dibuka
              </span>
              <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter leading-[0.9] text-white">
                MEMBENTUK <br />
                <span className="text-[#C04040]">TEKNIKALITAS</span> <br />
                YANG BERADAB.
              </h2>
              <p className="text-sm md:text-lg text-[#9E9E9E] font-sans leading-relaxed pt-2">
                Pusat pengembangan kader mahasiswa teknik yang memadukan intelektualitas, religiusitas, dan profesionalitas organisasi sosiologis berlandaskan Teologi Al-Ma'un.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={() => {
                    const el = document.getElementById("gabung-form-anchor");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-8 py-4 bg-[#800020] hover:bg-[#A52A2A] text-white font-bold rounded-xl transition-colors shadow-xl shadow-[#800020]/40 font-display text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  Gabung Kaderisasi
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setActiveTab("tentang")}
                  className="px-8 py-4 bg-transparent border border-[#2D3139] hover:bg-[#2D3139]/40 text-white font-bold rounded-xl transition-all font-display text-sm hover:border-[#3E434D]"
                >
                  Pelajari Visi Milad
                </button>
              </div>
            </div>
          </div>

          {/* Quick Counter Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`p-5 rounded-xl border text-center transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800 hover:border-maroon-accent/40" : "bg-white border-gray-200 hover:shadow-md"}`}>
              <Users className="w-7 h-7 mx-auto text-maroon-dark dark:text-red-400 mb-2" />
              <div className="text-2xl md:text-3xl font-display font-black text-maroon-dark dark:text-red-400">{totalKader}</div>
              <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Total Kader Terdata</p>
            </div>
            <div className={`p-5 rounded-xl border text-center transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800 hover:border-maroon-accent/40" : "bg-white border-gray-200 hover:shadow-md"}`}>
              <Award className="w-7 h-7 mx-auto text-maroon-dark dark:text-red-400 mb-2" />
              <div className="text-2xl md:text-3xl font-display font-black text-maroon-dark dark:text-red-400">{kaderAktif}</div>
              <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Kader Aktif Cabang</p>
            </div>
            <div className={`p-5 rounded-xl border text-center transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800 hover:border-maroon-accent/40" : "bg-white border-gray-200 hover:shadow-md"}`}>
              <BookOpen className="w-7 h-7 mx-auto text-maroon-dark dark:text-red-400 mb-2" />
              <div className="text-2xl md:text-3xl font-display font-black text-maroon-dark dark:text-red-400">{books.length}</div>
              <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Buku & Modul Digital</p>
            </div>
            <div className={`p-5 rounded-xl border text-center transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800 hover:border-maroon-accent/40" : "bg-white border-gray-200 hover:shadow-md"}`}>
              <TrendingUp className="w-7 h-7 mx-auto text-maroon-dark dark:text-red-400 mb-2" />
              <div className="text-2xl md:text-3xl font-display font-black text-maroon-dark dark:text-red-400">{totalDownload}</div>
              <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Unduhan Jurnal/Buku</p>
            </div>
          </div>

          {/* Semboyan Bidang Dan Program Terpilih */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-6 bg-maroon-dark rounded" />
                <h3 className="font-display font-extrabold text-xl md:text-2xl">Arah Juang & Semboyan Bidang</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-sm text-maroon-dark dark:text-red-400">📖 Bidang Keilmuan</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-sans">
                    "Mengikis Dogmatisme, Menggairahkan Tradisi Literasi." Fokus pada diskusi kritis dekonstruksi filsafat barat, integrasi Al-Ma'un dalam teknik sipil/mesin, dan riset sains mandiri.
                  </p>
                </div>
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-sm text-maroon-dark dark:text-red-400">🛡️ Bidang Kaderisasi</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-sans">
                    "Unggul dalam Ilmu, Anggun dalam Moral, Militan Sejati." Mengawal perkaderan murni dari rekrutmen awal Masta, DAD Raya, hingga transisi ke DAM/LID kepemimpinan.
                  </p>
                </div>
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-sm text-maroon-dark dark:text-red-400">⚖️ Bidang Hikmah (HPKP)</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-sans">
                    "Keadilan Adalah Hakikat Teknik Rakyat." Mengawal kebijakan birokrasi kampus, advokasi parkir dan UKT mahasiswa, serta mengorganisir nalar kritis isu tata ruang perkotaan.
                  </p>
                </div>
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-sm text-maroon-dark dark:text-red-400">📢 Media Propaganda</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-sans">
                    "Visualisasi Ideologi, Reorientasi Informasi." Mengoptimalkan deseminasi dakwah digital ke media massa, mengemas opini kepemudaan, dan pengelolaan dokumentasi berporos SEO.
                  </p>
                </div>
              </div>
            </div>

            {/* Upcoming Event widget */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-maroon-dark rounded" />
                  <h3 className="font-display font-extrabold text-xl">Agenda Terdekat</h3>
                </div>
                <button onClick={() => setActiveTab("agenda")} className="text-xs text-maroon-secondary dark:text-red-400 font-bold hover:underline flex items-center gap-0.5">
                  Semua
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <div className="space-y-3">
                {agendas.filter(a => a.status === "Mendatang").slice(0, 2).map(agenda => (
                  <div key={agenda.id} className={`p-4 rounded-xl border transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800 hover:border-maroon-accent/50" : "bg-white border-gray-200 hover:shadow-md"}`}>
                    <div className="flex items-center justify-between text-[10px] font-semibold text-maroon-dark dark:text-red-400 mb-1">
                      <span className="bg-maroon-dark/10 px-2 py-0.5 rounded-full dark:bg-maroon-accent/20 dark:text-red-300">{agenda.type}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {agenda.date}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-xs leading-snug line-clamp-2 mt-1">{agenda.title}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{agenda.description}</p>
                    <div className="mt-2.5 pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
                      <span className="flex items-center gap-1 font-sans">
                        <MapPin className="w-3 h-3 text-red-400" />
                        {agenda.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlighted Blog / News Slider */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-6 bg-maroon-dark rounded" />
                <h3 className="font-display font-extrabold text-xl md:text-2xl">Rilis Opini & Berita Terbaru</h3>
              </div>
              <button onClick={() => setActiveTab("berita")} className="text-xs text-maroon-secondary dark:text-red-400 font-bold hover:underline flex items-center gap-0.5">
                Lihat Berita
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {news.slice(0, 3).map(item => (
                <div 
                  key={item.id}
                  onClick={() => { setReadingNews(item); setActiveTab("berita"); }}
                  className={`rounded-xl overflow-hidden border cursor-pointer hover:shadow-lg transition-all group ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}
                >
                  <div className="h-40 overflow-hidden relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 bg-maroon-dark text-white text-[10px] uppercase font-bold py-1 px-2 rounded font-mono">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-gray-400">
                      <span>{item.author}</span>
                      <span>{item.date}</span>
                    </div>
                    <h4 className="font-display font-bold text-xs group-hover:text-maroon-dark dark:group-hover:text-red-300 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial Section */}
          <div className={`p-8 md:p-12 rounded-2xl border ${theme === "dark" ? "bg-[#1A1D24]/50 border-gray-800" : "bg-gray-55/70 border-gray-200"} relative`}>
            <div className="text-center max-w-xl mx-auto space-y-4">
              <h3 className="font-display font-extrabold text-xl md:text-2xl">Bimbingan & Testimoni Alumni</h3>
              <p className="text-xs text-gray-500 dark:text-gray-300 italic">
                "IMM Aufklarung mendefinisikan kembali bagaimana saya mempersepsikan ilmu teknik. Sesuai namanya, 'Aufklarung' menyadarkan saya bahwa insinyur sejati tidak bekerja demi mesin, tetapi bersuara demi menegakkan etika moral kedaulatan manusia."
              </p>
              <div>
                <h5 className="text-xs font-display font-bold text-maroon-dark dark:text-red-400">Budi Santoso, S.T.</h5>
                <p className="text-[10px] font-mono text-gray-400">Alumni Angkatan 2019 • Senior Mechanical Engineer BUMN</p>
              </div>
            </div>
          </div>

          {/* Interactive Recruitment Form (Adding to Dynamic Cadre state in-app!) */}
          <span id="gabung-form-anchor" />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center bg-gradient-to-tr from-[#800020]/15 to-transparent p-6 sm:p-10 rounded-2xl border border-maroon-dark/20">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-extrabold text-2xl tracking-tight">
                Mari Melangkah Bersama Ikatan!
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                Apakah Anda mahasiswa aktif Fakultas Teknik yang rindu akan diskursus kritis, kepedulian sosial, dan kematangan iman? IMM Aufklarung Teknik siap menyambut ide-ide segar Anda. 
              </p>
              <div className="space-y-2 mt-4 text-xs font-bold font-display">
                <div className="flex items-center gap-2 text-maroon-dark dark:text-red-400">
                  <CheckCircle className="w-4 h-4" /> Masa Ta'aruf & Pembinaan Keislaman
                </div>
                <div className="flex items-center gap-2 text-maroon-dark dark:text-red-400">
                  <CheckCircle className="w-4 h-4" /> Pembejaran Filsafat Ilmu & Sosial Kritikal
                </div>
                <div className="flex items-center gap-2 text-maroon-dark dark:text-red-400">
                  <CheckCircle className="w-4 h-4" /> Jaringan Profesional Alumni se-Indonesia
                </div>
              </div>
            </div>

            <div className={`lg:col-span-3 p-6 rounded-xl shadow-lg border ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
              <h4 className="font-display font-bold text-sm text-center border-b border-gray-100 dark:border-gray-800 pb-3">Formulir Pendaftaran Calon Anggota Baru</h4>
              
              {successJoinMsg ? (
                <div className="p-4 bg-green-500/10 text-green-600 dark:text-green-300 rounded-lg text-xs font-sans mt-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto text-green-500 mb-2" />
                  {successJoinMsg}
                  <button 
                    onClick={() => setSuccessJoinMsg("")} 
                    className="mt-3 block mx-auto px-4 py-1.5 bg-green-600 text-white rounded text-[11px] font-bold hover:bg-green-700 transition"
                  >
                    Daftar Kembali
                  </button>
                </div>
              ) : (
                <form id="recruitment-form" onSubmit={handleJoinSubmit} className="space-y-3 mt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">Nama Lengkap</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Immawan Zaki"
                        className="w-full text-xs p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">NIM (Nomor Induk Mahasiswa)</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.nim}
                        onChange={e => setFormData({ ...formData, nim: e.target.value })}
                        placeholder="Contoh: 250401010045"
                        className="w-full text-xs p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">Email Aktif</label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="zaki@kantong-ide.com"
                        className="w-full text-xs p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">WhatsApp / No.HP</label>
                      <input 
                        type="tel" 
                        required 
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0812XXXXXXXX"
                        className="w-full text-xs p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">Angkatan</label>
                      <select 
                        value={formData.angkatan}
                        onChange={e => setFormData({ ...formData, angkatan: e.target.value })}
                        className="w-full text-xs p-2 rounded border border-gray-200 dark:border-gray-800 bg-transparent"
                      >
                        <option value="2025">2025 (Baru)</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">Program Studi</label>
                      <select 
                        value={formData.prodi}
                        onChange={e => setFormData({ ...formData, prodi: e.target.value })}
                        className="w-full text-xs p-2 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-[#222] dark:text-white"
                      >
                        <option value="Teknik Informatika" className="bg-[#1A1D24]">Informatika</option>
                        <option value="Teknik Elektro" className="bg-[#1A1D24]">Elektro</option>
                        <option value="Teknik Sipil" className="bg-[#1A1D24]">Sipil</option>
                        <option value="Teknik Mesin" className="bg-[#1A1D24]">Mesin</option>
                        <option value="Teknik Kimia" className="bg-[#1A1D24]">Kimia</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-400 mb-1">Gender</label>
                      <div className="grid grid-cols-2 gap-2 mt-1 text-xs">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, gender: "L" })}
                          className={`py-1 rounded border font-semibold ${formData.gender === "L" ? "bg-maroon-dark text-white border-maroon-dark" : "border-gray-200 dark:border-gray-800 text-gray-450"}`}
                        >
                          Immawan
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, gender: "P" })}
                          className={`py-1 rounded border font-semibold ${formData.gender === "P" ? "bg-maroon-dark text-white border-maroon-dark" : "border-gray-200 dark:border-gray-800 text-gray-450"}`}
                        >
                          Immawati
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-400 mt-2">
                    Menekan tombol di bawah berarti Anda mendedikasikan waktu dengan niat thalabul ilmi ikhlas Lillahi Ta'ala di bawah kebenaran IMM.
                  </p>

                  <button 
                    type="submit"
                    disabled={isJoinedSubmitting}
                    className="w-full text-center py-2.5 bg-maroon-dark hover:bg-maroon-secondary text-white font-display font-bold text-xs rounded transition-colors mt-4 shadow"
                  >
                    {isJoinedSubmitting ? "Mengunggah Berkas ke Kaderisasi..." : "Setorkan Formulir Pendaftaran"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. TENTANG KAMI */}
      {activeTab === "tentang" && (
        <div id="section-tentang" className="space-y-12 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-maroon-dark dark:text-red-400">Tentang IMM Aufklarung</h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              Sebuah ikhtiar kolektif merawat idealisme gerakan sains kerakyatan dan keislaman berkemajuan dalam dinamika sains dan keteknikan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-lg md:text-xl border-l-4 border-maroon-dark pl-3">Sejarah Singkat & Kelahiran</h4>
              <p className="text-xs text-gray-500 dark:text-gray-300 font-sans leading-relaxed">
                Kata <strong>Aufklarung</strong> diambil dari bahasa Jerman yang berarti 'Pencerahan'. Dinamai demikian untuk membentulkan realitas Fakultas Teknik yang pragmatis dan tunduk kepada industri korporasi global yang mengekor sistem kapitalis modern.
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-300 font-sans leading-relaxed">
                Pionir deklatator merumuskan bahwa insinyur muslim dari perguruan muhammadiyah mestinya memiliki pisau analisis sosiologi kritis yang tajam, nalar sains yang handal, dan keimanan yang kokoh guna merancang rekayasa sosial maupun teknis demi kedaulatan mustadh'afin.
              </p>
            </div>
            
            <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-[#F8F9FA] border-gray-200"} relative`}>
              <h4 className="font-display font-bold text-sm text-maroon-dark dark:text-red-400 uppercase tracking-wider mb-4">Milestones Perjuangan</h4>
              <div className="space-y-4 font-sans text-xs">
                {historyTimeline.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="font-bold text-maroon-dark dark:text-red-400 min-w-[40px]">{item.year}</div>
                    <div className="text-gray-500 dark:text-gray-350">{item.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visi Misi */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
              <div className="w-10 h-10 rounded bg-red-400/10 text-maroon-dark dark:text-red-400 flex items-center justify-center font-bold text-lg mb-4 font-display">VI</div>
              <h4 className="font-display font-bold text-sm mb-2">Visi Komisariat</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                "Terbentuknya akademisi islam yang berakhlak mulia, kokoh dalam ilmu kritis, and tangkas dalam mengintegrasikan keahlian rekayasa teknik sebagai wujud jihad kemanusiaan bertaraf lokal maupun global."
              </p>
            </div>
            <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
              <div className="w-10 h-10 rounded bg-red-400/10 text-maroon-dark dark:text-red-400 flex items-center justify-center font-bold text-lg mb-4 font-display">MI</div>
              <h4 className="font-display font-bold text-sm mb-2">Misi Komisariat</h4>
              <ul className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans space-y-1.5 list-disc pl-4">
                <li>Melakukan perkaderan berkesinambungan secara mendalam demi terwujudnya marwah kader militan.</li>
                <li>Menghidupkan riset rekayasa sains dan dekonstruksi keilmuan yang membumi.</li>
                <li>Melakukan gerakan advokasi dan pemberdayaan sosial sosiologis-lingkungan berkelanjutan.</li>
              </ul>
            </div>
            <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/60 border-gray-800" : "bg-white border-gray-200"}`}>
              <div className="w-10 h-10 rounded bg-red-400/10 text-maroon-dark dark:text-red-400 flex items-center justify-center font-bold text-lg mb-4 font-display">NL</div>
              <h4 className="font-display font-bold text-sm mb-2">Nilai Dasar Komisariat</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                Tiga Nilai Pikiran: <strong>Intelektualitas</strong> (membaca kritis realitas), <strong>Spritualitas</strong> (ikhlas mendirikan tauhid murni), and <strong>Humanitas</strong> (bela nalar kaum mustadh'afin).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. BERITA DAN INFORMASI */}
      {activeTab === "berita" && (
        <div id="section-berita" className="space-y-8 animate-fade-in">
          
          {/* Header & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Pusat Kabar & Dokumentasi Opini</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Pencarian naskah tulisan, rilisan HPKP, manifesto, and berita seputar komisariat.</p>
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Cari berita..."
                  value={searchNewsTerm}
                  onChange={e => setSearchNewsTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-lg border text-xs w-52 dark:border-gray-800 dark:bg-[#1A1D24] text-white"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          {/* Categories select row */}
          <div className="flex gap-1.5 overflow-x-auto pb-2 border-b border-gray-150 dark:border-gray-800 scrollbar-none">
            {["Semua", "Kabar Komisariat", "Sikap HPKP", "Opini", "Immawati"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedNewsCategory(cat)}
                className={`px-3 py-1 text-xs rounded-full font-bold transition-all transition-colors ${
                  selectedNewsCategory === cat
                    ? "bg-maroon-dark text-white shadow-sm"
                    : "text-gray-400 dark:text-gray-400 hover:text-maroon-dark dark:hover:text-red-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News reader split */}
          {readingNews ? (
            <div id="news-details" className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 rounded-2xl border dark:bg-[#1A1D24] dark:border-gray-800 animate-fade-in">
              <div className="lg:col-span-2 space-y-6">
                <button 
                  onClick={() => setReadingNews(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-maroon-dark dark:text-red-400 font-bold hover:underline mb-2"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali ke List Berita
                </button>

                <div className="space-y-2">
                  <div className="flex gap-2 text-xs font-semibold text-maroon-dark dark:text-red-400 uppercase">
                    <span>{readingNews.category}</span>
                    <span>•</span>
                    <span className="text-gray-400">{readingNews.date}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl md:text-3xl tracking-tight leading-tight">
                    {readingNews.title}
                  </h3>
                  <div className="text-xs text-gray-400 font-medium">Ditulis Oleh: <strong className="text-gray-300">{readingNews.author}</strong></div>
                </div>

                <div className="h-64 sm:h-80 w-full overflow-hidden rounded-xl">
                  <img src={readingNews.imageUrl} alt={readingNews.title} className="w-full h-full object-cover" />
                </div>

                <div className="text-xs sm:text-sm text-gray-550 dark:text-gray-300 leading-relaxed font-sans space-y-4 whitespace-pre-line border-t border-gray-100 dark:border-gray-800 pt-5">
                  {readingNews.content}
                </div>

                {/* Tags row */}
                <div className="flex flex-wrap gap-1.5 pt-4">
                  {readingNews.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[10px] text-gray-500 font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sidebar news suggestions */}
              <div className="space-y-6 border-l border-gray-100 dark:border-gray-800 pl-0 lg:pl-6">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-maroon-dark dark:text-red-400">Rekomendasi Rilisan Lain</h4>
                <div className="space-y-4">
                  {news.filter(n => n.id !== readingNews.id).slice(0, 3).map(other => (
                    <div 
                      key={other.id} 
                      onClick={() => setReadingNews(other)}
                      className="group cursor-pointer space-y-1.5"
                    >
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">{other.category}</div>
                      <h5 className="font-display font-bold text-xs group-hover:text-maroon-dark dark:group-hover:text-red-300 line-clamp-2 transition-colors">{other.title}</h5>
                      <p className="text-[10px] text-gray-500 line-clamp-1">{other.excerpt}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl dark:bg-[#0F1115] border border-gray-800/60 text-center space-y-3 font-sans">
                  <h4 className="text-xs font-semibold">Butuh Saluran Propaganda?</h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed">Punya tulisan atau esai kritis perihal moral keteknikan? Kirim naskahmu ke redaksi kami!</p>
                  <button onClick={() => setActiveTab("kontak")} className="px-4 py-1.5 bg-maroon-dark hover:bg-maroon-secondary text-white text-[10px] font-bold rounded">Hubungi Redaksi</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.length > 0 ? (
                filteredNews.map(item => (
                  <div 
                    key={item.id}
                    onClick={() => {
                      setReadingNews(item);
                      // Auto scroll layout
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`rounded-xl overflow-hidden border cursor-pointer hover:shadow-lg transition-all group ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}
                  >
                    <div className="h-44 overflow-hidden relative">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-2 left-2 bg-maroon-dark text-white text-[9px] uppercase font-bold py-1 px-2 rounded font-mono">
                        {item.category}
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-gray-400">
                        <span>{item.author}</span>
                        <span>{item.date}</span>
                      </div>
                      <h4 className="font-display font-bold text-xs group-hover:text-maroon-dark dark:group-hover:text-red-300 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                        {item.excerpt}
                      </p>
                      
                      <div className="pt-2 border-t border-gray-50 dark:border-gray-800 text-[10px] font-bold text-maroon-dark dark:text-red-300 flex items-center gap-1">
                        Baca Selengkapnya
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto text-gray-650 mb-3" />
                  <p>Tidak ditemukan tulisan yang cocok dengan parameter pencarian.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. AGENDA */}
      {activeTab === "agenda" && (
        <div id="section-agenda" className="space-y-8 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Kalender Kegiatan & Agenda Strategis</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              Jadwal pelaksanaan pengaderan formal harian, kajian filsafat keilmuan, aksi-aksi demonstrasi advokasi, pengabdian dakwah masyarakat, dan rapat internal.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Split view: Mendatang & Riwayat */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="font-display font-bold text-sm bg-maroon-dark/5 px-3 py-1.5 rounded dark:bg-maroon-dark/20 text-maroon-dark dark:text-red-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                Program Kerja Mendatang
              </h4>
              
              <div className="space-y-3">
                {agendas.filter(a => a.status === "Mendatang").map(agenda => (
                  <div key={agenda.id} className={`p-4 sm:p-5 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] font-semibold text-maroon-dark dark:text-red-400 mb-2">
                      <span className="bg-maroon-dark/10 px-2.5 py-1 rounded-full dark:bg-maroon-accent/25 dark:text-red-300 w-max">{agenda.type}</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {agenda.date} ({agenda.time})
                      </span>
                    </div>
                    <h5 className="font-display font-bold text-sm text-gray-900 dark:text-white mt-1 leading-snug">{agenda.title}</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 font-sans leading-relaxed">{agenda.description}</p>
                    <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-red-400" />
                        {agenda.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Past historical events */}
            <div className="space-y-6">
              <h4 className="font-display font-bold text-sm bg-gray-100 px-3 py-1.5 rounded dark:bg-gray-850 text-gray-500 dark:text-gray-300 flex items-center gap-2">
                Program Yang Sudah Terlaksana
              </h4>
              <div className="space-y-3">
                {agendas.filter(a => a.status === "Selesai").map(agenda => (
                  <div key={agenda.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-850 opacity-70 bg-gray-50 dark:bg-gray-900/40">
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span className="uppercase font-bold">{agenda.type}</span>
                      <span>{agenda.date}</span>
                    </div>
                    <h5 className="font-display font-semibold text-xs leading-snug text-gray-500 dark:text-gray-300 line-clamp-1 mt-1">{agenda.title}</h5>
                    <div className="text-[10px] text-green-500 font-bold mt-1.5 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Berhasil Dihelat
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. PERPUSTAKAAN DIGITAL (DIGILIB) */}
      {activeTab === "perpustakaan" && (
        <div id="section-digilib" className="space-y-8 animate-fade-in">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Aufklarung Digital Library</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Laboratorium buku & e-book ideologis, sains, keteknikan sosiologi, serta kumpulan pedoman organisasi.</p>
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Cari buku atau modul..."
                  value={searchBookTerm}
                  onChange={e => setSearchBookTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-lg border text-xs w-52 dark:border-gray-800 dark:bg-[#1A1D24] text-white"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          {/* Book PDF Reader Pop-up Modal simulator */}
          {readingBook && (
            <div id="pdf-reader-panel" className="p-5 rounded-2xl border dark:bg-[#1F232D] dark:border-gray-800 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-maroon-dark dark:text-red-400" />
                  <div>
                    <h4 className="font-display font-bold text-xs sm:text-sm">{readingBook.title}</h4>
                    <p className="text-[10px] text-gray-400">Membaca PDF Simulasi • Halaman {readingPage} dari {readingBook.pdfPages}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setReadingBook(null)}
                  className="px-3 py-1 text-[11px] bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold rounded"
                >
                  Tutup Reader
                </button>
              </div>

              {/* PDF Viewer Mock paper */}
              <div className="p-8 sm:p-14 bg-white text-[#222] rounded-xl border border-gray-300 shadow-2xl relative select-none font-sans min-h-[300px] flex flex-col justify-between">
                <div>
                  <div className="text-center pb-4 border-b border-gray-150 mb-5">
                    <h5 className="font-display font-semibold text-xs tracking-wider text-maroon-dark">{readingBook.title}</h5>
                    <p className="text-[9px] text-gray-500 font-mono">Diterbitkan oleh: {readingBook.author} ({readingBook.year})</p>
                  </div>

                  {readingPage === 1 && (
                    <div className="space-y-4 text-[11px] leading-relaxed">
                      <h6 className="font-bold text-xs font-display text-maroon-dark">DAFTAR ISI & PENGANTAR PENERBIT</h6>
                      <p>Kondisi perkaderan di era mekanis ini menuntut kesadaran kritis yang tinggi. Pimpinan Komisariat Aufklarung Teknik berikhtiar merawat literatur-literatur tajam pembebasan teologi Al-Ma'un agar menjadi basis materi perkuliahan kader tingkat dasar DAD.</p>
                      <ul className="space-y-1 list-inside pl-2 font-mono text-[10px] text-gray-500">
                        <li>Halaman 2: Bab I - Menggugah Sejarah Lahirnya Ideologi Ikatan</li>
                        <li>Halaman 10: Bab II - Integrasi Etika Insinyur Muhammadiyah</li>
                        <li>Halaman 45: Bab III - Teologi Kaum Tertindas Berhadapan dengan Industri</li>
                      </ul>
                      <p className="border-t pt-2 italic text-gray-400 text-[10px]">Sistem digilib ini terproteksi oleh Meilisearch and PHP Spatie di backend server kami.</p>
                    </div>
                  )}

                  {readingPage === 2 && (
                    <div className="space-y-3 text-[11px] leading-relaxed">
                      <h6 className="font-bold text-xs font-display text-maroon-dark">BAB I • IDEOLOGI PERKADERAN MAHASISWA TEKNIK</h6>
                      <p>Bahwasanya mahasiswa teknik dituntut untuk tidak hanya memikirkan efisiensi termal atau kecepatan algoritma, melainkan harus merefleksikan kepada siapa ilmu teknologi diabdikan.</p>
                      <p>"Apabila teknologi tidak sanggup memerdekakan buruh panggul pelabuhan, atau tidak mampu menyediakan pompa irigasi desa terpencil yang terjepit, maka ilmu teknik tak ubahnya sekadar pelayan eksploitasi."</p>
                      <div className="p-3 bg-red-400/5 border border-maroon-dark/20 text-maroon-dark font-semibold rounded text-[10px] italic">
                        "Fastabiqul Khairat - Berlomba-lombalah dalam kebajikan ekologis dan intelektual."
                      </div>
                    </div>
                  )}

                  {readingPage > 2 && (
                    <div className="py-14 text-center text-gray-400 text-xs">
                      <CheckCircle className="w-10 h-10 mx-auto text-maroon-dark mb-2" />
                      Yaaay! Lembar halaman {readingPage} telah dicache secara offline untuk PWA anda.<br />
                      Silakan tekan tombol 'DOWNLOAD' di kanan atas untuk membaca teks lengkap <strong>{readingBook.pdfPages} halaman</strong>.
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center border-t border-gray-150 pt-4 mt-8 text-[11px]">
                  <button 
                    disabled={readingPage === 1}
                    onClick={() => setReadingPage(prev => Math.max(prev - 1, 1))}
                    className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded"
                  >
                    Sebelumnya
                  </button>
                  <span className="font-mono text-[10px] text-gray-500">Lembar Ke-{readingPage}</span>
                  <button 
                    disabled={readingPage === readingBook.pdfPages}
                    onClick={() => setReadingPage(prev => Math.min(prev + 1, readingBook.pdfPages))}
                    className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Catalog Selection Tabs */}
          <div className="flex gap-1 overflow-x-auto pb-2 border-b border-gray-150 dark:border-gray-800 scrollbar-none">
            {["Semua", "Modul Kaderisasi", "Kemuhammadiyahan", "Filsafat", "Teknik/Sains", "Sosial Politik", "E-Book Umum"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedBookCategory(cat)}
                className={`px-3 py-1 text-xs rounded-full font-bold transition-all ${
                  selectedBookCategory === cat
                    ? "bg-maroon-dark text-white"
                    : "text-gray-400 dark:text-gray-400 hover:text-maroon-dark dark:hover:text-red-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Book Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.length > 0 ? (
              filteredBooks.map(book => (
                <div 
                  key={book.id}
                  className={`p-5 rounded-xl border flex gap-4 transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}
                >
                  <div className="w-20 sm:w-24 h-28 sm:h-32 bg-gradient-to-tr from-maroon-dark text-white to-maroon-secondary rounded-lg shadow flex flex-col justify-between p-2 flex-shrink-0 relative overflow-hidden">
                    <span className="text-[7px] font-mono tracking-wider uppercase opacity-45">{book.category}</span>
                    <h5 className="font-display font-bold text-[9px] leading-tight line-clamp-3">{book.title}</h5>
                    <span className="text-[7px] font-mono tracking-wider self-end mt-2">{book.author}</span>
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <div className="space-y-1">
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-maroon-accent/15 text-maroon-accent dark:text-red-300 font-semibold">{book.category}</span>
                      <h4 className="font-display font-bold text-xs leading-snug text-gray-800 dark:text-white mt-1">{book.title}</h4>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5 leading-relaxed">{book.description}</p>
                    </div>

                    <div className="pt-2 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between text-[10px] text-gray-400 mt-2">
                      <span className="font-mono">{book.fileSize} • {book.pdfPages} Hlm</span>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => {
                            setReadingBook(book); 
                            setReadingPage(1);
                            // Scroll down reader pane
                            const el = document.getElementById("pdf-reader-panel");
                            el?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="p-1 px-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-maroon-dark dark:text-red-400"
                          title="Baca di E-Reader"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onDownloadBook(book.id)}
                          className="p-1 px-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-green-500 flex items-center gap-0.5"
                          title="Download PDF"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="text-[8px] font-mono">{book.downloadCount}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-gray-450 font-sans">
                <BookOpen className="w-12 h-12 mx-auto text-gray-650 mb-3" />
                <p>Belum ada buku digital dalam kategori ini.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. STRUKTUR ORGANISASI */}
      {activeTab === "struktur" && (
        <div id="section-struktur" className="space-y-10 animate-fade-in">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Struktur Pimpinan Harian & Bidang</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Direktori pengurus aktif serta riwayat kepengurusan periode terdahulu.</p>
            </div>

            <div className="flex rounded-lg overflow-hidden border border-maroon-dark/20 bg-gray-50 dark:bg-gray-850 p-1 self-start">
              <button 
                onClick={() => setStructuralPeriod("2025-2026")}
                className={`px-3 py-1 text-xs font-bold rounded ${structuralPeriod === "2025-2026" ? "bg-maroon-dark text-white" : "text-gray-500 hover:text-maroon-secondary"}`}
              >
                Periode Aktif 2025-2026
              </button>
              <button 
                onClick={() => setStructuralPeriod("2023-2024")}
                className={`px-3 py-1 text-xs font-bold rounded ${structuralPeriod === "2023-2024" ? "bg-maroon-dark text-white" : "text-gray-500 hover:text-maroon-secondary"}`}
              >
                Periode 2023-2024
              </button>
            </div>
          </div>

          {structuralPeriod === "2526" || structuralPeriod === "2025-2026" ? (
            <div className="space-y-12">
              
              {/* PH CHART */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-center text-gray-400">Pimpinan Harian Komisariat</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {/* Ketum */}
                  <div className={`p-4 rounded-xl border-t-4 border-t-maroon-dark border overflow-hidden text-center space-y-2 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                    <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-maroon-dark bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Ketua Umum" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-xs">Muhammad Fathurrahman</h5>
                      <p className="text-[10px] text-maroon-dark dark:text-red-400 font-semibold font-mono">Ketua Umum</p>
                      <p className="text-[9px] text-gray-500">Teknik Informatika '22</p>
                    </div>
                  </div>

                  {/* Sekum */}
                  <div className={`p-4 rounded-xl border-t-4 border-t-maroon-dark border overflow-hidden text-center space-y-2 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                    <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-maroon-dark bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" alt="Sekretaris Umum" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-xs">Siti Rahmawati</h5>
                      <p className="text-[10px] text-maroon-dark dark:text-red-400 font-semibold font-mono">Sekretaris Umum</p>
                      <p className="text-[9px] text-gray-500">Teknik Kimia '22</p>
                    </div>
                  </div>

                  {/* Bendum */}
                  <div className={`p-4 rounded-xl border-t-4 border-t-maroon-dark border overflow-hidden text-center space-y-2 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                    <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-maroon-dark bg-gray-200">
                      <div className="w-full h-full flex items-center justify-center bg-maroon-dark text-white font-bold select-none text-xs">IMW</div>
                    </div>
                    <div>
                      <h5 className="font-display font-bold text-xs">Lailia Shofa</h5>
                      <p className="text-[10px] text-maroon-dark dark:text-red-400 font-semibold font-mono">Bendahara Umum</p>
                      <p className="text-[9px] text-gray-500">Teknik Sipil '23</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BIDA-BIDANG */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-center text-gray-400">Pimpinan Bidang Komisariat</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div className={`p-4 rounded-xl border text-center ${theme === "dark" ? "bg-[#1A1D24]/70 border-gray-800" : "bg-white border-gray-150"}`}>
                    <h5 className="font-display font-bold text-xs text-maroon-dark dark:text-red-400">Bidang Kader</h5>
                    <p className="text-[10px] text-gray-500 mt-1">Kabid: Immawan Rizky</p>
                    <p className="text-[9px] text-gray-400 mt-2 font-sans line-clamp-2">Sirkulasi perkaderan, pembinaan kelulusan screening DAD & LKM.</p>
                  </div>
                  <div className={`p-4 rounded-xl border text-center ${theme === "dark" ? "bg-[#1A1D24]/70 border-gray-800" : "bg-white border-gray-150"}`}>
                    <h5 className="font-display font-bold text-xs text-maroon-dark dark:text-red-400">Keilmuan & Riset</h5>
                    <p className="text-[10px] text-gray-500 mt-1">Kabid: Immawan Kindi</p>
                    <p className="text-[9px] text-gray-400 mt-2 font-sans line-clamp-2">Diskusi filsafat, jurnalistik, kearsipan ilmiah, kemasan teknologi.</p>
                  </div>
                  <div className={`p-4 rounded-xl border text-center ${theme === "dark" ? "bg-[#1A1D24]/70 border-gray-800" : "bg-white border-gray-150"}`}>
                    <h5 className="font-display font-bold text-xs text-maroon-dark dark:text-red-400">Hikmah & HPKP</h5>
                    <p className="text-[10px] text-gray-500 mt-1">Kabid: Immawan Ilyas</p>
                    <p className="text-[9px] text-gray-400 mt-2 font-sans line-clamp-2">Advokasi kesejahteraan parkir, UKT, kritik sosial-politik ekologi.</p>
                  </div>
                  <div className={`p-4 rounded-xl border text-center ${theme === "dark" ? "bg-[#1A1D24]/70 border-gray-800" : "bg-white border-gray-150"}`}>
                    <h5 className="font-display font-bold text-xs text-maroon-dark dark:text-red-400">Tabligh & Kajian</h5>
                    <p className="text-[10px] text-gray-500 mt-1">Kabid: Immawan Dahlan</p>
                    <p className="text-[9px] text-gray-400 mt-2 font-sans line-clamp-2">Kajian tafsir Al-Qur'an, ibadah murni, and teologi pembebasan.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={`p-8 rounded-xl border text-center font-sans max-w-2xl mx-auto space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
              <Users className="w-10 h-10 mx-auto text-maroon-dark" />
              <h4 className="font-display font-bold text-sm">Menampilkan Struktur Organisasi Periode 2023-2024</h4>
              <p className="text-xs text-gray-400 leading-relaxed text-left max-w-md mx-auto">
                Pada periode ini, kepengurusan dikomandoi oleh <strong>Immawan Ilyas S.T.</strong> (Teknik Elektro '20) bersama <strong>Immawati Fatwa S.T.</strong> (Teknik Kimia '20). Fokus diletakkan pada pemulihan kelembagaan pasca-pandemi dan rekayasa platform digital e-learning.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 7. GALERI */}
      {activeTab === "galeri" && (
        <div id="section-galeri" className="space-y-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Galeri & Album Kegiatan</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Rekaman memori dari setiap dialektika kritis, pengabdian sosial, dan kebersamaan ukhuwah.</p>
            </div>

            <div className="flex gap-2 text-xs font-semibold">
              {(["Semua", "Kaderisasi", "Kajian", "Aksi"] as const).map(alb => (
                <button
                  key={alb}
                  onClick={() => setActiveGalleryAlbum(alb)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-transform ${activeGalleryAlbum === alb ? "bg-maroon-dark text-white select-none" : "bg-gray-150 dark:bg-gray-850 hover:bg-gray-200 text-gray-600 dark:text-gray-400"}`}
                >
                  {alb}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Mock gallery items */}
            {[
              { url: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&auto=format&fit=crop&q=80", tag: "Aksi", title: "Aksi Advokasi Rakyat di Yogyakarta" },
              { url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80", tag: "Kajian", title: "Kajian Rutin Filsafat Epistemologi" },
              { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80", tag: "Kaderisasi", title: "Penyelenggaraan DAD Raya Kaliurang" },
              { url: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=600&auto=format&fit=crop&q=80", tag: "Kaderisasi", title: "Pembekalan Materi Instruktur Ikatan" },
              { url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80", tag: "Kajian", title: "Bedah Buku AD/ART Muhammadiyah" },
              { url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&auto=format&fit=crop&q=80", tag: "Aksi", title: "Baksos Keberkahan Al-Ma'un Ramadhan" }
            ].filter(img => activeGalleryAlbum === "Semua" || img.tag === activeGalleryAlbum).map((img, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedImage(img.url)}
                className="group relative h-48 rounded-xl overflow-hidden cursor-pointer shadow border border-gray-250 dark:border-gray-800"
              >
                <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white">
                  <span className="text-[8px] uppercase tracking-wider bg-maroon-dark px-1.5 py-0.5 rounded w-max mb-1 ">{img.tag}</span>
                  <h5 className="font-display font-medium text-[10px] leading-tight">{img.title}</h5>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {selectedImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setSelectedImage(null)}>
              <div className="relative max-w-4xl max-h-full">
                <img src={selectedImage} alt="Fullscreen" className="max-w-full max-h-[85vh] rounded object-contain" />
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 text-white hover:text-red-400 font-bold text-xs"
                >
                  [ TUTUP EXPANSE ]
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 8. ALUMNI */}
      {activeTab === "alumni" && (
        <div id="section-alumni" className="space-y-8 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Jejaring Alumni & Jejak Kader</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
              Keluarga besar pimpinan demisioner dan senior pembina IMM Komisariat Aufklarung Teknik yang terus melanjutkan peran di dunia keprofesian nasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cadres.filter(c => c.statusKader === StatusKader.ALUMNI).map(alumni => (
              <div 
                key={alumni.id}
                className={`p-5 rounded-xl border flex gap-4 transition-all ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}
              >
                <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 border-2 border-maroon-dark">
                  <img src={alumni.photoUrl || "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150&auto=format&fit=crop&q=80"} alt={alumni.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1.5 flex-1 select-none">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white leading-none">{alumni.name}</h4>
                    <span className="text-[9px] font-bold font-mono px-1.5 py-0.5 rounded bg-gray-150 text-gray-650 dark:bg-gray-800 dark:text-gray-400">Demisioner</span>
                  </div>
                  <p className="text-[10px] text-maroon-dark dark:text-red-400 font-semibold font-mono leading-none">{alumni.roleInOrg}</p>
                  
                  <div className="pt-2 border-t border-gray-50 dark:border-gray-850 space-y-1 text-[11px] text-gray-500">
                    <p className="font-sans"><strong>Kiprah Sekarang:</strong> {alumni.prestasi[0] || "Mechanical Engineering Practitioner"}</p>
                    <p className="font-sans"><strong>Angkatan:</strong> {alumni.angkatan} • {alumni.prodi}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-[#1A1D24]/40 border-gray-800 text-center" : "bg-gray-55/60 border-gray-200 text-center"} max-w-xl mx-auto space-y-3 font-sans`}>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-maroon-dark dark:text-red-400">Kontribusi Alumni Aufklarung</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Alumni berperan mengawal beasiswa kader berprestasi, mentorship profesional teknik, jembatan magang industri, and penyedia donasi kas perkaderan DAD.
            </p>
          </div>
        </div>
      )}

      {/* 9. KONTAK */}
      {activeTab === "kontak" && (
        <div id="section-kontak" className="space-y-8 animate-fade-in">
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Address & Socials info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">Hubungi Pengurus IMM</h3>
                <p className="text-xs text-gray-400">Sertakan masukan, usulan dialog, kolaborasi, or donasi bagi perkaderan mahasiswa teknik.</p>
              </div>

              <div className="space-y-4 font-sans text-xs">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-maroon-dark flex-shrink-0" />
                  <div>
                    <strong className="block text-gray-400">Alamat Sekretariat:</strong>
                    <span className="text-gray-500 dark:text-gray-350">Gedung Pusat Kegiatan Mahasiswa (PKM) Lantai 2, Fakultas Teknik Universitas Muhammadiyah.</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-maroon-dark flex-shrink-0" />
                  <div>
                    <strong className="block text-gray-400">Phone/WhatsApp:</strong>
                    <span className="text-gray-500 dark:text-gray-350">0812-3456-7890 (Kanda Fathur)</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-4 h-4 text-maroon-dark flex-shrink-0" />
                  <div>
                    <strong className="block text-gray-400">Email Korespondensi:</strong>
                    <span className="text-gray-500 dark:text-gray-350">aufklarung.ft@gmail.com</span>
                  </div>
                </div>
              </div>

              {/* Vector Secretariat Map */}
              <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-850 text-center font-sans">
                <h4 className="text-xs font-semibold mb-3">Peta Lokasi Sekretariat (Gedung PKM)</h4>
                {/* SVG Mock map layout */}
                <div className="h-44 rounded bg-gray-200 dark:bg-[#0F1115] relative overflow-hidden flex items-center justify-center border dark:border-gray-800 select-none">
                  {/* Grid background */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
                  {/* Road lines diagram */}
                  <div className="absolute w-2 h-full bg-gray-500/20 left-1/3 rotate-12" />
                  <div className="absolute h-3 w-full bg-gray-500/20 top-1/2" />
                  {/* Building boxes */}
                  <div className="absolute bg-[#A52A2A]/40 border border-maroon-dark/50 text-[8px] font-bold p-1 rounded left-6 top-6 text-white">Gedung Lab Elektro</div>
                  <div className="absolute bg-[#A52A2A]/40 border border-maroon-dark/50 text-[8px] font-bold p-1 rounded right-10 bottom-6 text-white">Masjid Kampus FT</div>
                  {/* PKM building target with blinking coordinates */}
                  <div className="absolute bg-maroon-dark text-white text-[9px] font-bold p-2 rounded flex flex-col items-center justify-center border-2 border-red-400 shadow-lg animate-bounce select-none">
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                      SEKER IMM (Lt 2)
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 mt-2">Gedung PKM terletak tepat di sebelah barat Gedung Laboratorium Terpadu Teknik.</p>
              </div>
            </div>

            {/* Email form simulator */}
            <div className={`lg:col-span-3 p-6 rounded-xl border shadow ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
              <h4 className="font-display font-bold text-sm border-b dark:border-gray-800 pb-3">Kirimkan Surel / Pesan Digital</h4>
              
              {contactSuccess ? (
                <div className="p-8 text-center space-y-3 font-sans">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                  <h5 className="font-bold text-sm">Pesan Sukses Terkirim!</h5>
                  <p className="text-[11px] text-gray-400">Pesan anda bersinggungan di database mailer kami. Sekretariat Umum akan merespon selambat-lambatnya 2x24 jam.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 mt-4 font-sans text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Nama / Instansi Pengirim</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Contoh: Korkom FT / Immawan Rifqi"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Alamat Surel (Email)</label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="danan@gmail.com"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Subtansi Pesan / Keterangan Masukan</label>
                    <textarea 
                      rows={5} 
                      required
                      value={contactForm.msg}
                      onChange={e => setContactForm({ ...contactForm, msg: e.target.value })}
                      placeholder="Tulis gagasan kolaborasi atau pertanyaan secara rinci disini..."
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full text-center py-2 bg-maroon-dark hover:bg-maroon-secondary text-white font-display font-bold text-xs rounded transition-colors"
                  >
                    Kirimkan Pesan Ke Pimpinan Harian
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
