/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  initialRoles, 
  initialPermissions, 
  defaultRolePermissions, 
  initialCadres, 
  initialLibBooks, 
  initialNews, 
  initialAgendas, 
  initialMeetingMinutes, 
  initialAnnouncements, 
  initialActivityLogs 
} from "./data";
import { Cadre, Book, News, Agenda, MeetingMinutes, Announcement, ActivityLog, Permission, StatusKader } from "./types";
import Navbar from "./components/Navbar";
import PublicPortal from "./components/PublicPortal";
import AdminDashboard from "./components/AdminDashboard";
import PwaApp from "./components/PwaApp";
import DeveloperConsole from "./components/DeveloperConsole";
import { Bell, Info, ShieldCheck, Heart, Terminal } from "lucide-react";

export default function App() {
  // Theme State
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Application Navigation Modes
  const [appMode, setAppMode] = useState<"public" | "admin" | "pwa" | "dev-docs">("public");
  const [publicTab, setPublicTab] = useState<string>("beranda");
  const [adminTab, setAdminTab] = useState<string>("analytics");

  // Interactive Database Registers (Reactive States)
  const [cadres, setCadres] = useState<Cadre[]>(initialCadres);
  const [books, setBooks] = useState<Book[]>(initialLibBooks);
  const [news, setNews] = useState<News[]>(initialNews);
  const [agendas, setAgendas] = useState<Agenda[]>(initialAgendas);
  const [meetingMinutes, setMeetingMinutes] = useState<MeetingMinutes[]>(initialMeetingMinutes);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(initialActivityLogs);

  // Dynamic RBAC State Registry
  const [activeRole, setActiveRole] = useState<string>("super_admin");
  const [permissionsList, setPermissionsList] = useState<Permission[]>(initialPermissions);
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>(defaultRolePermissions);

  // Force HTML elements matching dark theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  // Add cadre handler
  const handleAddCadre = (newCadre: Cadre) => {
    setCadres(prev => [newCadre, ...prev]);
    
    // Auto log action
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: `${newCadre.name} (Calon Anggota)`,
      action: "REGISTER_CADRE",
      timestamp: new Date().toISOString(),
      details: `Pendaftaran mandiri baru via form website: NIM ${newCadre.nim}`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  // Download increment handler
  const handleDownloadBook = (bookId: string) => {
    setBooks(prev => prev.map(book => {
      if (book.id === bookId) {
        return { ...book, downloadCount: book.downloadCount + 1 };
      }
      return book;
    }));
    
    const matchedBook = books.find(b => b.id === bookId);
    if (!matchedBook) return;

    // Log action
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Guest",
      action: "DOWNLOAD_BOOK",
      timestamp: new Date().toISOString(),
      details: `Mengunduh modul pdf digital library: '${matchedBook.title}'`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs(prev => [log, ...prev]);
    alert(`File ${matchedBook.title} berhasil diunduh! Jumlah unduhan website bertambah.`);
  };

  const activeAnnouncement = announcements[0]; // Take the latest announcement

  return (
    <div className={`min-h-screen font-sans transition-all duration-300 ${
      theme === "dark" ? "bg-[#0F1115] text-gray-250" : "bg-[#F8F9FA] text-gray-800"
    }`}>
      
      {/* Dynamic Announcement Ticker Marquee */}
      {activeAnnouncement && (
        <div 
          id="announcement-bar"
          className={`px-4 py-2 font-display text-xs font-bold text-white relative z-50 flex items-center justify-between transition-all ${
            activeAnnouncement.type === "emergency" 
              ? "bg-gradient-to-r from-red-600 via-red-500 to-red-700 animate-pulse" 
              : activeAnnouncement.type === "important" 
                ? "bg-gradient-to-r from-amber-600 to-amber-700" 
                : "bg-gradient-to-r from-maroon-dark to-maroon-secondary"
          }`}
        >
          <div className="flex items-center gap-2 max-w-[90%] truncate">
            <Bell className="w-3.5 h-3.5 animate-bounce flex-shrink-0" />
            <span className="uppercase tracking-widest text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono">
              {activeAnnouncement.type.toUpperCase()}
            </span>
            <span className="truncate">{activeAnnouncement.title}:</span>
            <span className="hidden sm:inline font-sans font-medium text-gray-250 truncate">{activeAnnouncement.content}</span>
          </div>
          <button 
            onClick={() => setAnnouncements(announcements.filter(a => a.id !== activeAnnouncement.id))}
            className="hover:bg-white/10 p-0.5 rounded text-white"
            aria-label="Close Notice"
          >
            [X]
          </button>
        </div>
      )}

      {/* Global Header Navigation */}
      <Navbar 
        appMode={appMode}
        setAppMode={setAppMode}
        publicTab={publicTab}
        setPublicTab={setPublicTab}
        adminTab={adminTab}
        setAdminTab={setAdminTab}
        theme={theme}
        toggleTheme={toggleTheme}
        rolesList={initialRoles}
        activeRole={activeRole}
        setActiveRole={setActiveRole}
      />

      {/* Main Viewport Routing router */}
      <main className="min-h-[70vh]">
        
        {/* VIEW 1: PUBLIC WEBSITE */}
        {appMode === "public" && (
          <PublicPortal 
            activeTab={publicTab}
            setActiveTab={setPublicTab}
            theme={theme}
            cadres={cadres}
            onAddCadre={handleAddCadre}
            books={books}
            onDownloadBook={handleDownloadBook}
            news={news}
            agendas={agendas}
          />
        )}

        {/* VIEW 2: ADMIN AREA PROTECTED PANEL */}
        {appMode === "admin" && (
          <AdminDashboard 
            theme={theme}
            activeRole={activeRole}
            rolesList={initialRoles}
            permissionsList={permissionsList}
            setPermissionsList={setPermissionsList}
            rolePermissions={rolePermissions}
            setRolePermissions={setRolePermissions}
            cadres={cadres}
            setCadres={setCadres}
            books={books}
            setBooks={setBooks}
            news={news}
            setNews={setNews}
            agendas={agendas}
            setAgendas={setAgendas}
            meetingMinutes={meetingMinutes}
            setMeetingMinutes={setMeetingMinutes}
            announcements={announcements}
            setAnnouncements={setAnnouncements}
            activityLogs={activityLogs}
            setActivityLogs={setActivityLogs}
          />
        )}

        {/* VIEW 3: PROGRESSIVE WEB APP PHONE GRAPHICS */}
        {appMode === "pwa" && (
          <PwaApp 
            theme={theme}
            cadres={cadres}
            books={books}
          />
        )}

        {/* VIEW 4: LARAVEL DEVELOPMENT BLUEPRINTS */}
        {appMode === "dev-docs" && (
          <DeveloperConsole 
            theme={theme}
          />
        )}

      </main>

      {/* Polish design footer */}
      <footer className={`border-t py-12 px-4 sm:px-6 lg:px-8 mt-16 transition-colors duration-150 ${
        theme === "dark" ? "bg-[#1A1D24] border-gray-800 text-gray-400" : "bg-white border-gray-200 text-gray-500"
      }`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-maroon-dark text-white flex items-center justify-center font-display font-extrabold text-xs">IMM</div>
              <h5 className="font-display font-black text-xs text-maroon-dark dark:text-red-400 uppercase">Aufklarung Teknik</h5>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              Ikatan Mahasiswa Muhammadiyah Komisariat Aufklarung Fakultas Teknik. Merawat nalar sains emansipatif berlandaskan Teologi Al-Ma'un sejak tahun 2016.
            </p>
          </div>

          {/* Col 2: Fast navigational redirect buttons */}
          <div className="space-y-3 font-display text-xs font-bold">
            <h6 className="uppercase tracking-widest text-[10px] text-gray-500">Peta Navigasi</h6>
            <ul className="space-y-1.5 font-sans font-medium text-xs">
              <li>
                <button onClick={() => { setAppMode("public"); setPublicTab("beranda"); }} className="hover:text-maroon-dark dark:hover:text-red-400 transition-colors">
                  Beranda Portal
                </button>
              </li>
              <li>
                <button onClick={() => { setAppMode("public"); setPublicTab("tentang"); }} className="hover:text-maroon-dark dark:hover:text-red-400 transition-colors">
                  Tentang Komisariat
                </button>
              </li>
              <li>
                <button onClick={() => { setAppMode("public"); setPublicTab("perpustakaan"); }} className="hover:text-maroon-dark dark:hover:text-red-400 transition-colors">
                  Digital Library (Digilib)
                </button>
              </li>
              <li>
                <button onClick={() => { setAppMode("public"); setPublicTab("alumni"); }} className="hover:text-maroon-dark dark:hover:text-red-400 transition-colors">
                  Jejaring Alumni
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Tech stack integration info */}
          <div className="space-y-3 font-display text-xs font-bold">
            <h6 className="uppercase tracking-widest text-[10px] text-gray-500">Integrasi Sistem</h6>
            <ul className="space-y-1.5 font-sans font-medium text-xs text-gray-500 dark:text-gray-400 select-none">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Laravel Sanctum
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Spatie RBAC Security
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Meilisearch Engine
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Firebase Cloud Messaging
              </li>
            </ul>
          </div>

          {/* Col 4: Semboyan & Contact */}
          <div className="space-y-3 font-display text-xs font-bold">
            <h6 className="uppercase tracking-widest text-[10px] text-gray-500">Semboyan Ikatan</h6>
            <div className="p-3.5 rounded bg-gray-50 dark:bg-[#0F1115] border border-gray-200 dark:border-gray-800 text-xs italic font-semibold text-maroon-dark dark:text-red-400">
              "Anggun dalam Moral, Unggul dalam Intelektualitas, Militan dalam Perjuangan Kemanusiaan."
            </div>
            <div className="text-[10px] text-gray-400 font-sans font-normal pt-1">
              Email: aufklarung.ft@gmail.com
            </div>
          </div>

        </div>

        {/* Closing details */}
        <div className="max-w-7xl mx-auto border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-405 dark:text-gray-500">
          <p>© 2026 PK IMM Komisariat Aufklarung FT. All Rights Reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Didesain penuh tanggung jawab dengan <Heart className="w-3.5 h-3.5 text-red-500/80 animate-pulse fill-red-500" /> oleh Tim Media Propaganda
          </p>
        </div>
      </footer>

    </div>
  );
}
