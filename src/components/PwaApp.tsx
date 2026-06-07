/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Smartphone, 
  Wifi, 
  WifiOff, 
  BellRing, 
  Download, 
  Compass, 
  BookOpen, 
  User, 
  QrCode, 
  CheckCircle,
  X,
  Share,
  PlusSquare,
  AlertTriangle
} from "lucide-react";
import { Cadre, Book } from "../types";

interface PwaAppProps {
  theme: "light" | "dark";
  cadres: Cadre[];
  books: Book[];
}

export default function PwaApp({ theme, cadres, books }: PwaAppProps) {
  const [offlineMode, setOfflineMode] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notifMessage, setNotifMessage] = useState("");
  const [mobileTab, setMobileTab] = useState<"home" | "digilib" | "kta">("home");
  
  // Install states
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [showiOSInstruction, setShowiOSInstruction] = useState(false);
  const [showAndroidInstruction, setShowAndroidInstruction] = useState(false);

  const activeUser = cadres[0]; // Muhammad Fathurrahman

  const triggerPushNotification = (type: "agenda" | "urgent") => {
    if (type === "agenda") {
      setNotifMessage("📢 AGENDA BARU: Kajian Bedah Buku Hermeneutika Teknik besok pukul 15.30 WIB.");
    } else {
      setNotifMessage("🚨 DARURAT PERKADERAN: Pengumpulan esai DAD ditutup 3 jam lagi!");
    }
    setShowNotification(true);
    // Auto collapse after 4.5 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 4500);
  };

  return (
    <div className={`py-6 px-4 max-w-7xl mx-auto space-y-8 font-sans ${theme === "dark" ? "text-gray-100" : "text-gray-850"}`}>
      
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h3 className="font-display font-extrabold text-2xl text-maroon-dark dark:text-red-400">PWA Mobile App Simulator</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Uji coba kemampuan **Progressive Web App (PWA)** IMM Aufklarung secara langsung. Aplikasi ini dioptimalkan penuh untuk Android, iOS, offline caching, and fungsionalitas KTA digital seluler.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        
        {/* Left column PWA controls and diagnostics */}
        <div className="lg:col-span-2 space-y-5">
          <div className={`p-5 rounded-2xl border ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-150"} space-y-4`}>
            <h4 className="font-display font-bold text-sm tracking-wider text-[#800020] dark:text-red-400 uppercase">Kontrol Diagnostik PWA</h4>
            
            {/* 1. Offline Caching Mode */}
            <div className="flex items-center justify-between p-3.5 rounded-lg bg-gray-50 dark:bg-[#0F1115] border dark:border-gray-800">
              <div className="space-y-0.5 max-w-[70%]">
                <span className="text-xs font-bold block">Mode Offline Caching</span>
                <span className="text-[10px] text-gray-400 block leading-relaxed">Aktifkan untuk mensimulasikan penyimpanan cache statis sirkulasi modul tanpa internet.</span>
              </div>
              <button 
                onClick={() => setOfflineMode(!offlineMode)}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${offlineMode ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`}
              >
                <div className="w-4.5 h-4.5 rounded-full bg-white shadow-md transform" />
              </button>
            </div>

            {/* 2. Dispatcher simulated notice */}
            <div className="space-y-2">
              <span className="text-xs font-bold block">Uji Coba Push Notification</span>
              <p className="text-[10px] text-gray-400 leading-relaxed mb-3">Klik tombol di bawah untuk mensimulasikan Firebase Cloud Messaging (FCM) push notification di status bar handphone.</p>
              
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                <button 
                  onClick={() => triggerPushNotification("agenda")}
                  className="p-2 border border-maroon-dark/20 hover:bg-maroon-dark/10 text-maroon-dark dark:text-red-300 rounded"
                >
                  Notif Agenda Baru
                </button>
                <button 
                  onClick={() => triggerPushNotification("urgent")}
                  className="p-2 bg-[#800020] text-white hover:bg-[#a52a2a] rounded shadow"
                >
                  Notif Darurat PK
                </button>
              </div>
            </div>

            {/* Caching feedback */}
            <div className="text-[10px] space-y-1 font-mono text-gray-450 border-t dark:border-gray-800 pt-3">
              <div>⚙️ ServiceWorker: Registered v2.0.4</div>
              <div>📂 Cached files: 42 static components</div>
              <div>📦 Shared db: IndexedDB (LocalForage ready)</div>
            </div>
          </div>
        </div>


        {/* Interactive smartphone Frame column */}
        <div className="lg:col-span-3 flex justify-center">
          
          <div className="relative w-[310px] h-[610px] bg-[#111] rounded-[36px] p-3 border-4 border-gray-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] select-none">
            {/* Camera notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#111] rounded-full z-10 flex items-center justify-center gap-1.5 px-3">
              <div className="w-2 h-2 rounded-full bg-gray-500" />
              <div className="w-10 h-1 bg-gray-800 rounded-full" />
            </div>

            {/* Simulated Glass screen viewport */}
            <div className="w-full h-full rounded-[28px] overflow-hidden bg-white text-[#222] flex flex-col justify-between relative">
              
              {/* Virtual Smartphone status bar */}
              <div className="bg-maroon-dark text-white px-5 pt-5 pb-2.5 flex items-center justify-between text-[10px] font-bold font-mono">
                <span>17:20 WIB</span>
                <div className="flex items-center gap-2">
                  {offlineMode ? <WifiOff className="w-3.5 h-3.5 text-red-300 animate-pulse" /> : <Wifi className="w-3.5 h-3.5 text-green-300" />}
                  <span>LTE</span>
                  <div className="w-4 h-2 border border-white roundedp-0.5 flex items-center bg-white" />
                </div>
              </div>

              {/* Push notice banner simulated overlay */}
              {showNotification && (
                <div className="absolute top-[44px] left-2.5 right-2.5 bg-zinc-900/95 text-white p-3 rounded-lg flex gap-2 items-center text-[10px] font-sans shadow-xl z-50 border border-white/10 animate-slide-down">
                  <div className="p-1 px-1.5 rounded bg-maroon-accent text-[9px] font-bold animate-bounce flex-shrink-0">IMM</div>
                  <div className="flex-1 leading-snug">{notifMessage}</div>
                  <button onClick={() => setShowNotification(false)} className="text-gray-450 hover:text-white p-0.5"><X className="w-3.5 h-3.5" /></button>
                </div>
              )}

              {/* Install PWA Prompt Header banner */}
              {showInstallBanner && (
                <div className="bg-gradient-to-r from-maroon-dark to-maroon-secondary p-2.5 text-white text-[9px] flex items-center justify-between flex-shrink-0 animate-fade-in border-b border-white/10">
                  <span className="font-semibold block max-w-[70%]">Install App IMM Aufklarung di Homescreen Anda!</span>
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => setShowAndroidInstruction(true)} 
                      className="bg-white/10 px-2 py-1 rounded hover:bg-white/20 text-[8px] font-bold"
                    >
                      Android
                    </button>
                    <button 
                      onClick={() => setShowiOSInstruction(true)} 
                      className="bg-white/10 px-2 py-1 rounded hover:bg-white/20 text-[8px] font-bold"
                    >
                      iPhone
                    </button>
                  </div>
                </div>
              )}

              {/* Dynamic scrollable Main Mobile Content viewport */}
              <div className="flex-1 overflow-y-auto bg-gray-50 p-3 h-full">
                
                {/* 1. Android simulation step over */}
                {showAndroidInstruction && (
                  <div className="p-4 rounded-xl border border-blue-400 bg-blue-50/95 text-blue-900 text-[10px] leading-relaxed mb-4 relative animate-fade-in space-y-2">
                    <button onClick={() => setShowAndroidInstruction(false)} className="absolute top-2 right-2 text-blue-500 font-bold">[Tutup]</button>
                    <h5 className="font-bold flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> Panduan Install Android:</h5>
                    <ol className="list-decimal pl-3 space-y-1">
                      <li>Buka link aplikasi ini di browser Google Chrome ponsel Anda.</li>
                      <li>Klik menu titik tiga di kanan atas layar.</li>
                      <li>Pilih menu <strong>'Tambahkan ke Layar Utama'</strong> (Add to Home screen).</li>
                      <li>Grup applet akan langsung mengunduh service worker and terpasang di laci aplikasi.</li>
                    </ol>
                  </div>
                )}

                {/* 2. iOS simulation step over */}
                {showiOSInstruction && (
                  <div className="p-4 rounded-xl border border-amber-400 bg-amber-50/95 text-amber-900 text-[10px] leading-relaxed mb-4 relative animate-fade-in space-y-2">
                    <button onClick={() => setShowiOSInstruction(false)} className="absolute top-2 right-2 text-amber-500 font-bold">[Tutup]</button>
                    <h5 className="font-bold flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> Panduan Install iPhone (iOS):</h5>
                    <ol className="list-decimal pl-3 space-y-1">
                      <li>Buka alamat link aplikasi via browser **Safari** iPhone.</li>
                      <li>Tap tombol **Share** di bar navigasi Safari bawah (<Share className="w-3.5 h-3.5 inline" />).</li>
                      <li>Scroll ke bawah dan tap menu **'Add to Home Screen'** (<PlusSquare className="w-3.5 h-3.5 inline" />).</li>
                      <li>Tap **Add** di pojok kanan atas, ikon IMM Aufklarung akan muncul di halaman depan ponsel.</li>
                    </ol>
                  </div>
                )}

                {/* TAB: MOBILE HOME */}
                {mobileTab === "home" && (
                  <div className="space-y-4 animate-fade-in">
                    
                    {/* Welcome mini card */}
                    <div className="bg-maroon-dark text-white p-4 rounded-xl space-y-1">
                      <p className="text-[8px] font-mono tracking-widest uppercase opacity-45">KOMISARIAT AUFKLARUNG</p>
                      <h4 className="font-display font-black text-xs leading-none">IMM Teknik Mobile Hub</h4>
                      <p className="text-[10px] text-gray-300 pt-1 leading-snug">Selamat datang kembali Berjuang, nalar kritis kita menanti implementasi Al-Ma'un sehari-hari!</p>
                    </div>

                    {/* Offline caching mode active alert */}
                    {offlineMode && (
                      <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-600 font-sans flex items-center gap-1.5 leading-snug">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 text-amber-500" />
                        <span>Aplikasi bermigrasi ke <strong>Simulated Offline Mode</strong>. Seluruh unduhan and cache diakses langsung dari memori lokal (Fast & Low Latency).</span>
                      </div>
                    )}

                    {/* Announcement feed mockup */}
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase font-bold text-gray-400">Pengumuman Terkait</span>
                      <div className="p-3 rounded-lg border bg-white space-y-1.5 shadow-sm text-[10px]">
                        <span className="bg-red-400/10 text-maroon-dark rounded px-1.5 py-0.5 text-[8px] font-mono font-bold">DOKTRIN</span>
                        <h5 className="font-bold text-xs">Konsolidasi Menara Gading</h5>
                        <p className="text-gray-500 text-[10px] leading-relaxed">Panggilan kajian dekonstruksi paradigma ilmu elektro pada pukul 19.30 WIB di sekre lantai 2 PKM.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB: MOBILE LIBRARY */}
                {mobileTab === "digilib" && (
                  <div className="space-y-4 animate-fade-in">
                    <span className="text-[10px] uppercase font-bold text-gray-400">E-Reader & Modul Perkaderan</span>
                    
                    <div className="space-y-2">
                      {books.map(b => (
                        <div key={b.id} className="p-3 rounded-lg bg-white border shadow-sm flex items-center justify-between gap-3 text-[10px] relative">
                          <div className="space-y-0.5 max-w-[70%]">
                            <span className="font-bold text-xs block truncate">{b.title}</span>
                            <span className="text-gray-400 text-[9px] block">Penerbit: {b.author}</span>
                          </div>
                          
                          <button 
                            onClick={() => {
                              alert(`Mengunduh file ${b.title} ke memori ponsel. Selesai!`);
                            }}
                            className="p-1.5 rounded bg-[#800020]/10 text-maroon-dark hover:bg-maroon-dark hover:text-white"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB: MOBILE MEMBER CARD (KTA DIGITAL) */}
                {mobileTab === "kta" && (
                  <div className="space-y-4 animate-fade-in text-center">
                    <span className="text-[10px] uppercase font-bold text-gray-400">Kartu Tanda Anggota (KTA) Digital</span>
                    
                    {/* Visual KTA Card Layout with Maroon & QR */}
                    <div className="w-full max-w-[260px] mx-auto bg-gradient-to-br from-[#800020] via-[#500014] to-[#1A0006] text-white p-4 rounded-xl relative shadow-xl space-y-4 text-left border border-white/10 select-none overflow-hidden">
                      <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-maroon-accent/15 rounded-full blur-xl" />
                      <div className="flex items-center justify-between border-b border-white/20 pb-2">
                        <div>
                          <h6 className="font-display font-black text-[10px] leading-none text-red-300">AUFKLARUNG TEKNIK</h6>
                          <p className="text-[6px] font-mono opacity-50 uppercase tracking-widest mt-0.5">IKATAN MAHASISWA MUHAMMADIYAH</p>
                        </div>
                        <div className="w-6 h-6 rounded bg-white text-maroon-dark flex items-center justify-center font-bold text-[8px]">IMM</div>
                      </div>

                      <div className="flex gap-3">
                        {/* Member face photo mockup */}
                        <div className="w-14 h-16 bg-gray-200 border border-white/10 rounded overflow-hidden flex-shrink-0">
                          <img src="https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150&auto=format&fit=crop&q=80" alt="Member" className="w-full h-full object-cover" />
                        </div>

                        <div className="space-y-1 fill-white text-[9px] leading-tight flex-1">
                          <div>
                            <span className="text-[6px] opacity-50 block uppercase tracking-wider">Nama Lengkap:</span>
                            <span className="font-bold">{activeUser.name}</span>
                          </div>
                          <div>
                            <span className="text-[6px] opacity-50 block uppercase tracking-wider">NIM / Jurusan:</span>
                            <span className="font-semibold block truncate leading-none">{activeUser.nim}</span>
                            <span className="font-medium text-[7px] text-gray-300 block">{activeUser.prodi}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[7px] text-gray-300 font-mono">
                        <div>
                          <span className="block opacity-50 uppercase tracking-wide">Status Kader:</span>
                          <span className="font-bold text-red-300">{activeUser.statusKader.toUpperCase()}</span>
                        </div>
                        {/* Mock mini barcode / QR representation */}
                        <QrCode className="w-8 h-8 text-white p-0.5 bg-white/10 rounded" />
                      </div>
                    </div>

                    {/* Validation feedback */}
                    <div className="text-[10px] text-gray-450 leading-relaxed max-w-xs mx-auto">
                      <CheckCircle className="w-4 h-4 text-green-500 inline mr-1" />
                      KTA ini valid terdaftar di database sinkronisat <strong>Laravel Sanctum API</strong> dan sah digunakan untuk prasarat mengikuti Darul Arqam Madya.
                    </div>
                  </div>
                )}

              </div>

              {/* Smartphone bottom Navigation Bar */}
              <div className="bg-white border-t border-gray-150 p-2.5 flex justify-around items-center text-[10px] font-bold text-gray-500 font-display flex-shrink-0">
                <button 
                  onClick={() => setMobileTab("home")}
                  className={`flex flex-col items-center gap-0.5 ${mobileTab === "home" ? "text-maroon-dark font-black" : "hover:text-maroon-secondary"}`}
                >
                  <Compass className="w-4.5 h-4.5" />
                  Beranda
                </button>
                <button 
                  onClick={() => setMobileTab("digilib")}
                  className={`flex flex-col items-center gap-0.5 ${mobileTab === "digilib" ? "text-maroon-dark font-black" : "hover:text-maroon-secondary"}`}
                >
                  <BookOpen className="w-4.5 h-4.5" />
                  Digilib
                </button>
                <button 
                  onClick={() => setMobileTab("kta")}
                  className={`flex flex-col items-center gap-0.5 ${mobileTab === "kta" ? "text-maroon-dark font-black" : "hover:text-maroon-secondary"}`}
                >
                  <User className="w-4.5 h-4.5" />
                  Profil KTA
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
