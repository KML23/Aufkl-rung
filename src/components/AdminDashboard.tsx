/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  ShieldAlert, 
  Settings, 
  Database, 
  FileText, 
  BookOpen, 
  BarChart3, 
  Upload, 
  Download, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  FileCheck, 
  Key, 
  Clock, 
  Bell, 
  Heart, 
  Activity, 
  CheckSquare, 
  Search,
  Filter,
  CheckCircle,
  HelpCircle,
  Menu
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from "recharts";
import { 
  Cadre, 
  Book, 
  News, 
  Agenda, 
  MeetingMinutes, 
  Announcement, 
  ActivityLog, 
  Role, 
  Permission,
  StatusKader 
} from "../types";

interface AdminDashboardProps {
  theme: "light" | "dark";
  activeRole: string;
  rolesList: Role[];
  permissionsList: Permission[];
  setPermissionsList: React.Dispatch<React.SetStateAction<Permission[]>>;
  rolePermissions: Record<string, string[]>;
  setRolePermissions: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  
  cadres: Cadre[];
  setCadres: React.Dispatch<React.SetStateAction<Cadre[]>>;
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
  news: News[];
  setNews: React.Dispatch<React.SetStateAction<News[]>>;
  agendas: Agenda[];
  setAgendas: React.Dispatch<React.SetStateAction<Agenda[]>>;
  meetingMinutes: MeetingMinutes[];
  setMeetingMinutes: React.Dispatch<React.SetStateAction<MeetingMinutes[]>>;
  announcements: Announcement[];
  setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>>;
  activityLogs: ActivityLog[];
  setActivityLogs: React.Dispatch<React.SetStateAction<ActivityLog[]>>;
}

export default function AdminDashboard({
  theme,
  activeRole,
  rolesList,
  permissionsList,
  setPermissionsList,
  rolePermissions,
  setRolePermissions,
  cadres,
  setCadres,
  books,
  setBooks,
  news,
  setNews,
  agendas,
  setAgendas,
  meetingMinutes,
  setMeetingMinutes,
  announcements,
  setAnnouncements,
  activityLogs,
  setActivityLogs
}: AdminDashboardProps) {
  // Current active sub-dashboard section
  const [subSection, setSubSection] = useState<string>("analytics");

  // Helper: check if active role has a specific permission
  const hasPermission = (permId: string) => {
    const activePerms = rolePermissions[activeRole] || [];
    return activePerms.includes(permId);
  };

  // Calculate total book downloads
  const totalDownload = books.reduce((acc, current) => acc + current.downloadCount, 0);

  // --- SUBMODULE 1: EXCEEDING CADRE STATE ---
  const [cadreSearch, setCadreSearch] = useState("");
  const [cadreStatusFilter, setCadreStatusFilter] = useState("Semua");
  const [editingCadre, setEditingCadre] = useState<Cadre | null>(null);
  const [showAddCadreModal, setShowAddCadreModal] = useState(false);
  const [newCadre, setNewCadre] = useState<Partial<Cadre>>({
    name: "", nim: "", email: "", phone: "", angkatan: "2024", prodi: "Teknik Informatika", roleInOrg: "Anggota",
    statusKader: StatusKader.CALON_ANGGOTA, gender: "L", riwayatKaderisasi: [], riwayatJabatan: [], prestasi: [], sertifikat: []
  });
  const [importExcelPreview, setImportExcelPreview] = useState<any[] | null>(null);

  // --- SUBMODULE 2: RBAC CREATION ---
  const [newPermissionName, setNewPermissionName] = useState("");
  const [newPermissionDesc, setNewPermissionDesc] = useState("");
  const [newPermissionCat, setNewPermissionCat] = useState("General");

  // --- SUBMODULE 3: BOOK CREATION ---
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookAuthor, setNewBookAuthor] = useState("");
  const [newBookDesc, setNewBookDesc] = useState("");
  const [newBookCat, setNewBookCat] = useState<any>("Modul Kaderisasi");
  const [newBookSize, setNewBookSize] = useState("4.2 MB");
  const [newBookPages, setNewBookPages] = useState(120);

  // --- SUBMODULE 4: ADVOCACY COMPILER ---
  const [advocacyTitle, setAdvocacyTitle] = useState("");
  const [advocacyContent, setAdvocacyContent] = useState("");
  const [advocacySigned, setAdvocacySigned] = useState("");

  const handleCreatePermission = () => {
    if (!newPermissionName) return;
    const cleanId = newPermissionName.toLowerCase().replace(/\s+/g, "_");
    if (permissionsList.some(p => p.id === cleanId)) {
      alert("Permission ID sudah ada!");
      return;
    }
    const newPerm: Permission = {
      id: cleanId,
      name: newPermissionName,
      category: newPermissionCat,
      description: newPermissionDesc || "Custom permission created interactively"
    };
    setPermissionsList([...permissionsList, newPerm]);
    
    // Add permission to Super Admin by default
    setRolePermissions(prev => ({
      ...prev,
      super_admin: [...(prev.super_admin || []), cleanId]
    }));

    // Add activity log
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Super Admin",
      action: "CREATE_PERMISSION",
      timestamp: new Date().toISOString(),
      details: `Membuat permission baru '${newPermissionName}' (${cleanId})`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);

    setNewPermissionName("");
    setNewPermissionDesc("");
  };

  const togglePermissionForRole = (roleId: string, permId: string) => {
    setRolePermissions(prev => {
      const current = prev[roleId] || [];
      const updated = current.includes(permId)
        ? current.filter(p => p !== permId)
        : [...current, permId];
      
      return {
        ...prev,
        [roleId]: updated
      };
    });

    const roleName = rolesList.find(r => r.id === roleId)?.name || roleId;
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Administrator",
      action: "TOGGLE_PERMISSION",
      timestamp: new Date().toISOString(),
      details: `Mengubah hak akses '${permId}' untuk jabatan '${roleName}'`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Cadre management handlers
  const handleAddCadreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCadre.name || !newCadre.nim || !newCadre.email) return;
    
    const isNimExists = cadres.some(c => c.nim === newCadre.nim);
    if (isNimExists) {
      alert("NIM sudah terdaftar!");
      return;
    }

    const cadreToSave: Cadre = {
      id: `KAD${Date.now().toString().slice(-3)}`,
      name: newCadre.name,
      nim: newCadre.nim,
      email: newCadre.email,
      phone: newCadre.phone || "0812XXXXXXXX",
      angkatan: newCadre.angkatan || "2024",
      komisariat: "Aufklarung Teknik",
      fakultas: "Fakultas Teknik",
      prodi: newCadre.prodi || "Teknik Informatika",
      roleInOrg: newCadre.roleInOrg || "Anggota",
      statusKader: newCadre.statusKader as StatusKader,
      photoUrl: "",
      riwayatKaderisasi: newCadre.riwayatKaderisasi || ["Masta 2024"],
      riwayatJabatan: newCadre.riwayatJabatan || [],
      prestasi: [],
      sertifikat: [],
      gender: (newCadre.gender as "L" | "P") || "L"
    };

    setCadres([...cadres, cadreToSave]);
    setShowAddCadreModal(false);
    
    // Reset Partial state
    setNewCadre({
      name: "", nim: "", email: "", phone: "", angkatan: "2024", prodi: "Teknik Informatika", roleInOrg: "Anggota",
      statusKader: StatusKader.CALON_ANGGOTA, gender: "L", riwayatKaderisasi: [], riwayatJabatan: [], prestasi: [], sertifikat: []
    });

    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Admin Perkaderan",
      action: "CREATE_CADRE",
      timestamp: new Date().toISOString(),
      details: `Menambahkan Anggota Baru Bertumpu '${cadreToSave.name}' (${cadreToSave.nim})`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  const handleDeleteCadre = (cadreId: string, name: string) => {
    if (!confirm(`Hapus data kader ${name}? Tindakan ini tidak dapat dibenahi kembali.`)) return;
    setCadres(cadres.filter(c => c.id !== cadreId));
    
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Administrator",
      action: "DELETE_CADRE",
      timestamp: new Date().toISOString(),
      details: `Menghapus data kader/alumni ${name} (${cadreId})`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Simulated Excel export
  const handleExportExcel = () => {
    alert("Simulasi Berhasil: 256 data kader aktif Komisariat Aufklarung Teknik dikoordinasi dan diekspor ke file Excel 'kaderisasi_aufklarung_juni2026.xlsx'!");
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Kabid Kader",
      action: "EXPORT_EXCEL",
      timestamp: new Date().toISOString(),
      details: "Melakukan ekspor 256 data kader ke file Excel 'kaderisasi_aufklarung_juni2026.xlsx'",
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Simulated Spreadsheet Import
  const handleSimulationImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    // Show mock rows before importing
    const mockImports = [
      { name: "Andi Saputra", nim: "240401010156", email: "andi@gmail.com", telephone: "089222333444", angkatan: "2024", prodi: "Teknik Sipil", statusKader: StatusKader.ANGGOTA },
      { name: "Dewi Lestari", nim: "240401010022", email: "dewi@gmail.com", telephone: "089888999000", angkatan: "2024", prodi: "Teknik Elektro", statusKader: StatusKader.ANGGOTA },
    ];
    setImportExcelPreview(mockImports);
  };

  const handleApplyImport = () => {
    if (!importExcelPreview) return;
    
    const importedObjects: Cadre[] = importExcelPreview.map((item, idx) => ({
      id: `KAD_IMP_${idx}_${Date.now().toString().slice(-2)}`,
      name: item.name,
      nim: item.nim,
      email: item.email,
      phone: item.telephone,
      angkatan: item.angkatan,
      komisariat: "Aufklarung Teknik",
      fakultas: "Fakultas Teknik",
      prodi: item.prodi,
      roleInOrg: "Anggota Bidang",
      statusKader: item.statusKader,
      photoUrl: "",
      riwayatKaderisasi: ["Darul Arqam Dasar (DAD) Aufklarung 2024"],
      riwayatJabatan: ["Staf Bidang"],
      prestasi: [],
      sertifikat: [],
      gender: idx % 2 === 0 ? "L" : "P"
    }));

    setCadres([...cadres, ...importedObjects]);
    setImportExcelPreview(null);
    alert(`Yay! ${importedObjects.length} data kader sukes dimasukkan secara massal dari Excel!`);
    
    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Kabid Kader",
      action: "IMPORT_EXCEL",
      timestamp: new Date().toISOString(),
      details: `Melakukan impor massal ${importedObjects.length} data kader baru dari file Excel`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Digilib book creations
  const handleCreateBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle || !newBookAuthor) return;

    const bookObj: Book = {
      id: `B${(books.length + 1).toString().padStart(3, "0")}`,
      title: newBookTitle,
      author: newBookAuthor,
      category: newBookCat,
      description: newBookDesc || "E-book digital referensi perkaderan",
      fileSize: newBookSize,
      pdfPages: newBookPages,
      downloadCount: 0,
      coverUrl: "",
      year: "2026"
    };

    setBooks([bookObj, ...books]);
    setNewBookTitle("");
    setNewBookAuthor("");
    setNewBookDesc("");
    alert("Buku/Modul baru sukses diunggah ke Digital Library Web!");

    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Kabid Keilmuan",
      action: "UPLOAD_BOOK",
      timestamp: new Date().toISOString(),
      details: `Menambahkan modul/buku baru '${bookObj.title}' (${bookObj.id})`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Compile Advocacy Press Draft
  const handleCompileAdvocacyPress = () => {
    if (!advocacyTitle || !advocacyContent) return;

    const newsObj: News = {
      id: `N${(news.length + 1).toString().padStart(3, "0")}`,
      title: `[SIKAP RESMI] ${advocacyTitle}`,
      slug: advocacyTitle.toLowerCase().replace(/\s+/g, "-"),
      content: `${advocacyContent}\n\nPimpinan Komisariat menyatakan rilis ini ditandatangani oleh ${advocacySigned || "Ketua Bidang HPKP"} sebagai sikap perjuangan.`,
      excerpt: `Pernyataan Sikap IMM Aufklarung Teknik: ${advocacyTitle.slice(0, 70)}...`,
      category: "Sikap HPKP",
      tags: ["Hikmah", "HPKP", "Advokasi", "Pernyataan Sikap"],
      author: advocacySigned || "Bidang HPKP",
      date: new Date().toISOString().split("T")[0],
      imageUrl: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&auto=format&fit=crop&q=80",
      views: 0
    };

    setNews([newsObj, ...news]);
    setAdvocacyTitle("");
    setAdvocacyContent("");
    setAdvocacySigned("");
    alert("Pernyataan Sikap berhasil disusun dan diterbitkan ke Berita Publik!");

    const log: ActivityLog = {
      id: `LOG${Date.now()}`,
      user: "Simulated Kabid HPKP",
      action: "PUBLISH_ADVOCACY",
      timestamp: new Date().toISOString(),
      details: `Merilis pernyataan sikap hikmah: '${newsObj.title}'`,
      ipAddress: "127.0.0.1"
    };
    setActivityLogs([log, ...activityLogs]);
  };

  // Chart statistics preparation
  const statusCounts = Object.values(StatusKader).reduce((acc, status) => {
    acc[status] = cadres.filter(c => c.statusKader === status).length;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(statusCounts).map(([name, value]) => ({ name, value })).filter(item => item.value > 0);
  const COLORS = ["#800020", "#A52A2A", "#C04040", "#E15A5A", "#F89F9F", "#FFD2D2", "#455"];

  const prodiCounts = cadres.reduce((acc, c) => {
    acc[c.prodi] = (acc[c.prodi] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const prodiData = Object.entries(prodiCounts).map(([name, count]) => ({ name, count }));

  // Filtered Cadre list for Table CRUD
  const searchNormalized = cadreSearch.toLowerCase();
  const displayedCadres = cadres.filter(c => {
    const matchesKeyword = c.name.toLowerCase().includes(searchNormalized) || c.nim.includes(searchNormalized) || c.prodi.toLowerCase().includes(searchNormalized);
    const matchesStatus = cadreStatusFilter === "Semua" || c.statusKader === cadreStatusFilter;
    return matchesKeyword && matchesStatus;
  });

  return (
    <div className={`py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${theme === "dark" ? "text-gray-100" : "text-gray-800"}`}>
      
      {/* Simulation Info bar warning */}
      <div className="bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 p-3 rounded-lg text-xs font-sans flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4.5 h-4.5 animate-pulse" />
          <span>
            <strong>Simulasi Sandboxed Panel:</strong> Anda sedang berselancar sebagai <strong>{rolesList.find(r => r.id === activeRole)?.name}</strong>. Cobalah klik <strong>"Role: {rolesList.find(r => r.id === activeRole)?.name}"</strong> di Navbar untuk bertukar jabatan dan merubah layout dashboard secara dinamis!
          </span>
        </div>
      </div>

      {/* Main Grid: Sidebar + Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side Dashboard Nav */}
        <div className="lg:col-span-1 space-y-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-maroon-dark text-white rounded font-display font-bold text-xs shadow">
            <Menu className="w-4 h-4" />
            Menu Administrasi
          </div>
          
          <div className="space-y-1 font-display text-xs font-semibold">
            {/* 1. Analytics */}
            <button
              onClick={() => setSubSection("analytics")}
              className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                subSection === "analytics" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
              }`}
            >
              <BarChart3 className="w-4.5 h-4.5" />
              Dashboard Analytics
            </button>

            {/* 2. RBAC Management */}
            {hasPermission("manage_permissions") && (
              <button
                onClick={() => setSubSection("rbac")}
                className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                  subSection === "rbac" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
                }`}
              >
                <Key className="w-4.5 h-4.5" />
                Management permission (RBAC)
              </button>
            )}

            {/* 3. Cadre management */}
            {(hasPermission("create_cadre") || hasPermission("edit_cadre")) && (
              <button
                onClick={() => setSubSection("kader")}
                className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                  subSection === "kader" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
                }`}
              >
                <Users className="w-4.5 h-4.5" />
                Modul Kaderisasi (CRUD)
              </button>
            )}

            {/* 4. Keilmuan / Digital Lib */}
            {hasPermission("manage_digital_library") && (
              <button
                onClick={() => setSubSection("keilmuan")}
                className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                  subSection === "keilmuan" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
                }`}
              >
                <BookOpen className="w-4.5 h-4.5" />
                Modul Keilmuan (Digilib)
              </button>
            )}

            {/* 5. Hikmah HPKP */}
            {hasPermission("manage_advocacy_posts") && (
              <button
                onClick={() => setSubSection("hpkp")}
                className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                  subSection === "hpkp" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
                }`}
              >
                <FileText className="w-4.5 h-4.5" />
                Modul Hikmah (HPKP)
              </button>
            )}

            {/* 6. Private Leaders (Notulensi, SOP, Pengumuman) */}
            {(hasPermission("view_private_minutes") || hasPermission("create_announcement") || hasPermission("manage_sop_docs")) && (
              <button
                onClick={() => setSubSection("pimpinan")}
                className={`w-full text-left p-2.5 rounded-lg flex items-center gap-2 transition-all ${
                  subSection === "pimpinan" ? "bg-maroon-dark text-white shadow-sm" : "hover:bg-gray-150 dark:hover:bg-gray-800"
                }`}
              >
                <ShieldAlert className="w-4.5 h-4.5 text-yellow-500" />
                Modul Khusus Pimpinan (Private)
              </button>
            )}
          </div>
        </div>

        {/* Right Side Content Pane */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* SECTION: ANALYTICS */}
          {subSection === "analytics" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-maroon-dark dark:text-red-400" />
                <h3 className="font-display font-extrabold text-lg md:text-xl">Dashboard Analytics Komisariat</h3>
              </div>

              {/* Grid bento stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl border flex items-center gap-3 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <div className="p-3 bg-red-400/10 text-maroon-dark dark:text-red-400 rounded-lg">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] uppercase font-semibold text-gray-400">Total Kader Terdata</h5>
                    <p className="text-xl font-display font-black text-maroon-dark dark:text-red-400">{cadres.length}</p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border flex items-center gap-3 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <div className="p-3 bg-green-500/10 text-green-500 rounded-lg">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] uppercase font-semibold text-gray-400">Kader Aktif DAD+</h5>
                    <p className="text-xl font-display font-black text-green-500">{cadres.filter(c => c.statusKader === StatusKader.KADER_DASAR || c.statusKader === StatusKader.KADER_MADYA).length}</p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border flex items-center gap-3 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[10px] uppercase font-semibold text-gray-400">Total Unduh Digilib</h5>
                    <p className="text-xl font-display font-black text-yellow-500">{totalDownload}</p>
                  </div>
                </div>
              </div>

              {/* Chart graphs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                
                {/* 1. PIE CHART: Status Kaderisasi */}
                <div className={`p-5 rounded-xl border space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-xs text-gray-500 uppercase tracking-widest text-center">Komposisi Profil Status Kader</h4>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'Inter' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. BAR CHART: Kader per Prodi */}
                <div className={`p-5 rounded-xl border space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-xs text-gray-500 uppercase tracking-widest text-center">Distribusi Kader Per Jurusan FT</h4>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={prodiData}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                        <XAxis dataKey="name" stroke={theme === "dark" ? "#aaa" : "#555"} fontSize={9} />
                        <YAxis stroke={theme === "dark" ? "#aaa" : "#555"} fontSize={9} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#800020" name="Kader">
                          {prodiData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? "#800020" : index === 1 ? "#A52A2A" : "#C04040"} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* SECTION: RBAC & PERMISSION RULES */}
          {subSection === "rbac" && hasPermission("manage_permissions") && (
            <div className="space-y-6 animate-fade-in pb-10">
              <div className="flex items-center justify-between border-b dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <Key className="w-5 h-5 text-maroon-dark" />
                  <h3 className="font-display font-extrabold text-base md:text-lg">Dynamic RBAC & Permission Matrix</h3>
                </div>
              </div>

              {/* Matrix Layout */}
              <div className={`p-5 rounded-xl border shadow-inner overflow-x-auto ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-[#F8F9FA] border-gray-200"}`}>
                <table className="w-full text-left font-sans text-xs min-w-[700px]">
                  <thead>
                    <tr className="border-b border-gray-300 dark:border-gray-800">
                      <th className="pb-3 text-gray-500 font-bold uppercase tracking-wider min-w-[200px]">Role / Jabatan</th>
                      {permissionsList.map(perm => (
                        <th key={perm.id} className="pb-3 text-center px-2 text-[10px] text-gray-500 uppercase tracking-widest w-[110px]" title={perm.description}>
                          {perm.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rolesList.map(role => (
                      <tr key={role.id} id={`rbac-row-${role.id}`} className="border-b border-gray-200 dark:border-gray-800/50 hover:bg-black/5 dark:hover:bg-white/5">
                        <td className="py-3 font-semibold text-gray-900 dark:text-gray-200">
                          {role.name}
                          <p className="text-[9px] font-mono text-gray-400 max-w-[170px]">{role.description}</p>
                        </td>
                        {permissionsList.map(perm => {
                          const isChecked = (rolePermissions[role.id] || []).includes(perm.id);
                          return (
                            <td key={perm.id} className="py-3 text-center">
                              <input 
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => togglePermissionForRole(role.id, perm.id)}
                                className="w-3.5 h-3.5 accent-maroon-dark border-gray-300 rounded dark:bg-gray-800"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Create Custom Permission Interactived Component */}
              <div className={`p-5 rounded-xl border text-xs sm:text-xs space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-150"}`}>
                <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#800020] dark:text-red-400">Buat Permission Baru (Dynamic RBAC)</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-gray-405 mb-1">Nama Hak Akses</label>
                    <input 
                      type="text" 
                      value={newPermissionName}
                      onChange={e => setNewPermissionName(e.target.value)}
                      placeholder="Contoh: approve_budget"
                      className="w-full p-2 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-405 mb-1">Kategori Modul</label>
                    <select 
                      value={newPermissionCat} 
                      onChange={e => setNewPermissionCat(e.target.value)}
                      className="w-full p-2 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white text-xs"
                    >
                      <option value="System" className="bg-[#1A1D24]">System/Admin</option>
                      <option value="Pimpinan" className="bg-[#1A1D24]">Pimpinan</option>
                      <option value="Kader" className="bg-[#1A1D24]">Perkaderan</option>
                      <option value="Hikmah" className="bg-[#1A1D24]">Hikmah / HPKP</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-405 mb-1">Deskripsi Ringkas</label>
                    <input 
                      type="text" 
                      value={newPermissionDesc}
                      onChange={e => setNewPermissionDesc(e.target.value)}
                      placeholder="Mengizinkan verifikasi kas"
                      className="w-full p-2 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white text-xs"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleCreatePermission}
                  className="px-4 py-2 bg-maroon-dark hover:bg-maroon-secondary text-white font-bold rounded shadow transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Amandemenkan Permission Baru
                </button>
              </div>

              {/* Show Audit Logs in RBAC page */}
              <div className="space-y-3">
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-400">Audit Logs & Security Tracks</h4>
                <div className={`p-4 rounded-xl border font-mono text-[10px] space-y-2 h-44 overflow-y-auto ${theme === "dark" ? "bg-[#0F1115] border-gray-800 text-gray-300" : "bg-gray-100 border-gray-200 text-gray-700"}`}>
                  {activityLogs.map((log) => (
                    <div key={log.id} className="border-b border-gray-200 dark:border-gray-800/40 pb-1.5">
                      <span className="text-gray-450">[{log.timestamp.slice(0, 19)}]</span>{" "}
                      <span className="text-maroon-dark dark:text-red-400 font-bold">{log.user}</span>{" "}
                      <span className="bg-maroon-accent/15 px-1 py-0.5 rounded text-[8px]">{log.action}</span>{" "}
                      <span>{log.details}</span>{" "}
                      <span className="text-gray-500 font-semibold italic">IP: {log.ipAddress}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION: CADRE MANAGEMENT CRUD */}
          {subSection === "kader" && (hasPermission("create_cadre") || hasPermission("edit_cadre")) && (
            <div className="space-y-6 animate-fade-in pb-12">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-maroon-dark" />
                  <h3 className="font-display font-extrabold text-base md:text-lg">Database Keanggotaan & Perkaderan</h3>
                </div>

                <div className="flex gap-2 text-xs">
                  <button 
                    onClick={handleExportExcel}
                    className="p-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded flex items-center gap-1"
                    title="Export database to Excel"
                  >
                    <Download className="w-3.5 h-3.5" /> Export Excel
                  </button>
                  <button 
                    onClick={() => setShowAddCadreModal(true)}
                    className="p-2 bg-maroon-dark hover:bg-maroon-secondary text-white font-bold rounded flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Anggota Baru
                  </button>
                </div>
              </div>

              {/* Filters & Searches */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input 
                    type="text"
                    value={cadreSearch}
                    onChange={e => setCadreSearch(e.target.value)}
                    placeholder="Cari kader berdasarkan nama, nim atau prodi..."
                    className="w-full text-xs pl-8 pr-3 py-2 border rounded-lg dark:border-gray-800 dark:bg-[#1A1D24] text-white"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-3" />
                </div>

                <div className="flex gap-2">
                  <select 
                    value={cadreStatusFilter}
                    onChange={e => setCadreStatusFilter(e.target.value)}
                    className="text-xs p-2 border rounded-lg dark:border-gray-800 bg-transparent text-white"
                  >
                    <option value="Semua" className="bg-[#1A1D24]">Semua Status</option>
                    {Object.values(StatusKader).map(st => (
                      <option key={st} value={st} className="bg-[#1A1D24]">{st}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bulk import zone simulated */}
              <div className="p-4 rounded-xl border border-dashed border-gray-400/40 bg-gray-50/50 dark:bg-gray-900/40 text-center relative">
                <div className="flex flex-col items-center justify-center space-y-1 select-none">
                  <Upload className="w-6 h-6 text-gray-400" />
                  <p className="text-xs font-semibold">Simulasi Import Excel Massal</p>
                  <p className="text-[10px] text-gray-450 font-sans">Unggah file spreadsheet XLS/CSV untuk menambah puluhan pendaftar sekaligus</p>
                  
                  <label className="mt-2 inline-block px-3 py-1 bg-maroon-dark/10 text-maroon-dark dark:text-red-300 border border-maroon-dark/20 text-[10px] font-bold rounded cursor-pointer hover:bg-maroon-dark/20">
                    Pilih File Spreadsheet (XLSX)
                    <input 
                      type="file" 
                      accept=".xlsx, .csv" 
                      onChange={handleSimulationImportExcel}
                      className="hidden" 
                    />
                  </label>
                </div>

                {importExcelPreview && (
                  <div className="mt-4 p-3 bg-white dark:bg-[#1A1D24] border rounded-lg text-left text-xs animate-slide-up space-y-3">
                    <h5 className="font-bold text-xs text-green-500 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" /> Preview Data Excel Terbaca:
                    </h5>
                    <div className="border overflow-hidden rounded bg-gray-50 dark:bg-[#0F1115] text-[10px] space-y-1 font-mono p-2">
                      {importExcelPreview.map((row, idx) => (
                        <div key={idx} className="flex justify-between border-b dark:border-gray-850 py-1">
                          <span>{row.name} ({row.nim})</span>
                          <span>{row.prodi} • Status: {row.statusKader}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => setImportExcelPreview(null)} className="px-3 py-1 bg-gray-500 text-white rounded text-[10px]">Batalkan</button>
                      <button onClick={handleApplyImport} className="px-3 py-1 bg-green-600 text-white rounded text-[10px] font-bold">Inject ke Database</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Cadre Table Layout */}
              <div className="border rounded-xl overflow-hidden shadow dark:border-gray-800">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-[#800020]/10 text-maroon-dark dark:bg-maroon-dark/20 dark:text-red-300 font-bold border-b dark:border-gray-850">
                    <tr>
                      <th className="p-3">Nama Kader</th>
                      <th className="p-3">NIM / Prodi / Angkatan</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Riwayat Kaderisasi</th>
                      {hasPermission("edit_cadre") && <th className="p-3 text-center">Edit / Hapus</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {displayedCadres.map(c => (
                      <tr key={c.id} id={`cadre-row-${c.id}`} className="border-b border-gray-100 dark:border-gray-850 hover:bg-black/5 dark:hover:bg-white/5">
                        <td className="p-3">
                          <div className="font-bold text-gray-900 dark:text-gray-100">{c.name}</div>
                          <div className="text-[10px] text-gray-500 font-mono mt-0.5">{c.email} • {c.phone}</div>
                          <div className="text-[10px] text-maroon-dark dark:text-red-400 font-bold font-mono mt-0.5">{c.roleInOrg}</div>
                        </td>
                        <td className="p-3 leading-snug">
                          <div className="font-mono">{c.nim}</div>
                          <div className="text-[10px] text-gray-500">{c.prodi} ({c.angkatan})</div>
                        </td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                            c.statusKader === StatusKader.KADER_MADYA ? "bg-purple-500/10 text-purple-400" :
                            c.statusKader === StatusKader.KADER_DASAR ? "bg-blue-500/10 text-blue-400" :
                            c.statusKader === StatusKader.ALUMNI ? "bg-gray-500/10 text-gray-400" :
                            c.statusKader === StatusKader.CALON_ANGGOTA ? "bg-amber-500/10 text-amber-400" : "bg-green-500/10 text-green-400"
                          }`}>
                            {c.statusKader}
                          </span>
                        </td>
                        <td className="p-3 space-y-1 max-w-[170px]">
                          {c.riwayatKaderisasi.map((r, i) => (
                            <span key={i} className="block text-[8px] font-mono tracking-tight text-gray-450 hover:underline">{r}</span>
                          ))}
                        </td>
                        {hasPermission("edit_cadre") && (
                          <td className="p-3 text-center">
                            <div className="flex gap-2 justify-center">
                              <button 
                                onClick={() => handleDeleteCadre(c.id, c.name)}
                                className="p-1 rounded bg-red-400/10 text-red-400 hover:bg-red-400/20"
                                title="Hapus Kader"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add cadre Interactive modal dialog */}
              {showAddCadreModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 shadow-xl p-4">
                  <div className={`w-full max-w-lg rounded-xl overflow-hidden ${theme === "dark" ? "bg-[#1A1D24] text-gray-100 border border-gray-800" : "bg-white text-gray-800 border border-gray-300"}`}>
                    <div className="bg-maroon-dark p-4 flex items-center justify-between text-white">
                      <h4 className="font-display font-bold text-xs sm:text-sm">Tambah Data Biometrik Anggota Baru</h4>
                      <button onClick={() => setShowAddCadreModal(false)} className="text-white text-xs font-bold">[Tutup]</button>
                    </div>
                    
                    <form onSubmit={handleAddCadreSubmit} className="p-4 space-y-3 font-sans text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] mb-1">Nama Lengkap</label>
                          <input required type="text" value={newCadre.name} onChange={e => setNewCadre({ ...newCadre, name: e.target.value })} className="w-full p-2 border rounded bg-transparent" />
                        </div>
                        <div>
                          <label className="block text-[10px] mb-1">NIM</label>
                          <input required type="text" value={newCadre.nim} onChange={e => setNewCadre({ ...newCadre, nim: e.target.value })} className="w-full p-2 border rounded bg-transparent" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] mb-1">Email</label>
                          <input required type="email" value={newCadre.email} onChange={e => setNewCadre({ ...newCadre, email: e.target.value })} className="w-full p-2 border rounded bg-transparent text-white" />
                        </div>
                        <div>
                          <label className="block text-[10px] mb-1">Status Keanggotaan</label>
                          <select value={newCadre.statusKader} onChange={e => setNewCadre({ ...newCadre, statusKader: e.target.value as StatusKader })} className="w-full p-2 border rounded bg-transparent text-white">
                            {Object.values(StatusKader).map(st => (
                              <option key={st} value={st} className="bg-[#1A1D24]">{st}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <button type="submit" className="w-full py-2 bg-maroon-dark hover:bg-maroon-secondary text-white font-bold rounded">Setorkan Kader</button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: KEILMUAN DIGITAL LIBRARY MANAGER */}
          {subSection === "keilmuan" && hasPermission("manage_digital_library") && (
            <div className="space-y-6 animate-fade-in pb-10">
              <div className="flex items-center justify-between border-b dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-maroon-dark" />
                  <h3 className="font-display font-extrabold text-base md:text-lg">Modul Keilmuan & Upload E-Book</h3>
                </div>
              </div>

              {/* Upload Book Info Form */}
              <form onSubmit={handleCreateBookSubmit} className={`p-5 rounded-xl border space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#800020] dark:text-red-400">Terbitkan Modul/E-Book Baru ke Web Publik</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <label className="block mb-1">Judul Lengkap Buku/Modul</label>
                    <input 
                      type="text" required value={newBookTitle} onChange={e => setNewBookTitle(e.target.value)}
                      placeholder="Contoh: Epistemologi Teknik & Nilai Muhammadiyah"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Penulis / Editor</label>
                    <input 
                      type="text" required value={newBookAuthor} onChange={e => setNewBookAuthor(e.target.value)}
                      placeholder="Dewan Instruktur Korkom"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <div>
                    <label className="block mb-1">Kategori Buku</label>
                    <select 
                      value={newBookCat} onChange={e => setNewBookCat(e.target.value)}
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    >
                      <option value="Modul Kaderisasi" className="bg-[#1A1D24]">Modul Kaderisasi</option>
                      <option value="Kemuhammadiyahan" className="bg-[#1A1D24]">Kemuhammadiyahan</option>
                      <option value="Filsafat" className="bg-[#1A1D24]">Filsafat</option>
                      <option value="Teknik/Sains" className="bg-[#1A1D24]">Teknik/Sains</option>
                      <option value="Sosial Politik" className="bg-[#1A1D24]">Sosial Politik</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block mb-1">Ukuran File (MB)</label>
                      <input 
                        type="text" value={newBookSize} onChange={e => setNewBookSize(e.target.value)}
                        placeholder="Contoh: 4.8 MB"
                        className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Halaman PDF</label>
                      <input 
                        type="number" value={newBookPages} onChange={e => setNewBookPages(Number(e.target.value))}
                        className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-xs">Sinopsis Singkat</label>
                  <textarea 
                    rows={3} value={newBookDesc} onChange={e => setNewBookDesc(e.target.value)}
                    placeholder="Refleksi ilmiah materi perkaderan muhammadiyah kontemporer..."
                    className="w-full p-2 text-xs rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                  />
                </div>

                <button 
                  type="submit"
                  className="px-6 py-2 bg-maroon-dark hover:bg-maroon-secondary text-white text-xs font-bold font-display rounded shadow transition-colors flex items-center gap-1.5"
                >
                  <Upload className="w-4 h-4" /> Unggah Buku E-Book ke Perpustakaan
                </button>
              </form>
            </div>
          )}

          {/* SECTION: HPKP POLICY & PRESS ADVOCACY DRAFTER */}
          {subSection === "hpkp" && hasPermission("manage_advocacy_posts") && (
            <div className="space-y-6 animate-fade-in pb-10">
              <div className="flex items-center justify-between border-b dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-maroon-dark" />
                  <h3 className="font-display font-extrabold text-base md:text-lg">Kajian Kebijakan & Rilis Advokasi Hikmah</h3>
                </div>
              </div>

              {/* Press statement designer */}
              <div className={`p-5 rounded-xl border space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-maroon-dark dark:text-red-400">Penyusun Pernyataan Sikap Resmi (Kop IMM)</h4>
                
                <div className="space-y-3 text-xs font-sans">
                  <div>
                    <label className="block mb-1">Judul Pernyataan Sikap</label>
                    <input 
                      type="text" required value={advocacyTitle} onChange={e => setAdvocacyTitle(e.target.value)}
                      placeholder="Mengecam Represi Terhadap Pedagang Kaki Lima di Lingkar Kampus"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <div>
                    <label className="block mb-1">Teks Konsiderasi / Manifesto Aksi</label>
                    <textarea 
                      rows={6} required value={advocacyContent} onChange={e => setAdvocacyContent(e.target.value)}
                      placeholder="Ikatan Mahasiswa Muhammadiyah Komisariat Aufklarung FT secara utuh menuntut keadilan hak sosial lingkungan..."
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <div>
                    <label className="block mb-1">Penandatangan Rilis (Nama Lengkap / Jabatan)</label>
                    <input 
                      type="text" value={advocacySigned} onChange={e => setAdvocacySigned(e.target.value)}
                      placeholder="Immawan Ilyas (Ketua Bidang Hikmah HPKP)"
                      className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleCompileAdvocacyPress}
                  className="px-5 py-2.5 bg-maroon-dark hover:bg-maroon-secondary text-white text-xs font-bold rounded"
                >
                  Terbitkan Pernyataan Sikap (Live Ke Publik)
                </button>
              </div>
            </div>
          )}

          {/* SECTION: PIMPINAN (PRIVATE) */}
          {subSection === "pimpinan" && (hasPermission("view_private_minutes") || hasPermission("create_announcement")) && (
            <div className="space-y-6 animate-fade-in pb-12">
              <div className="flex items-center gap-2 border-b dark:border-gray-800 pb-3">
                <ShieldAlert className="w-5 h-5 text-yellow-500" />
                <h3 className="font-display font-extrabold text-base md:text-lg">Kamar Keamanan & Notulensi Pimpinan (Sensitif)</h3>
              </div>

              {/* Private Minutes List */}
              {hasPermission("view_private_minutes") && (
                <div className="space-y-4">
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-400">Hasil Keputusan Rapat & Notulen Harian</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {meetingMinutes.map(minutes => (
                      <div key={minutes.id} className={`p-5 rounded-xl border relative ${theme === "dark" ? "bg-[#0F1115] border-gray-800" : "bg-white border-gray-250 hover:shadow"}`}>
                        <div className="text-[9px] font-mono bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded w-max absolute top-4 right-4">PRIVAT</div>
                        
                        <div className="text-xs text-gray-500">Tanggal: {minutes.date}</div>
                        <h5 className="font-display font-bold text-xs mt-1 leading-snug">{minutes.title}</h5>
                        
                        <div className="pt-2 border-t border-gray-100 dark:border-gray-850 mt-3 text-[11px] space-y-1 text-gray-500">
                          <p><strong>Pimpinan Rapat:</strong> {minutes.pimpinanRapat}</p>
                          <p><strong>Notulis:</strong> {minutes.notulis}</p>
                          <p className="mt-2 line-clamp-3 italic">"{minutes.content}"</p>
                        </div>

                        <div className="pt-3 border-t border-gray-150 dark:border-gray-850 mt-3 space-y-1 select-none">
                          <span className="text-[9px] uppercase font-bold text-gray-400">Poin Keputusan:</span>
                          <ul className="text-[10px] list-disc list-inside mt-1 text-maroon-dark dark:text-red-400 pl-1 font-sans">
                            {minutes.decisions.slice(0, 2).map((dec, idx) => (
                              <li key={idx} className="line-clamp-1">{dec}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Create Announcements Dispatcher */}
              {hasPermission("create_announcement") && (
                <div className={`p-5 rounded-xl border space-y-4 ${theme === "dark" ? "bg-[#1A1D24] border-gray-800" : "bg-white border-gray-200"}`}>
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-red-400">Dispatch Pengumuman Darurat / Penting</h4>
                  <p className="text-[10px] text-gray-450 leading-relaxed">Pengumuman akan langsung dimasukkan ke tape atas website and PWA mobile secara seketika.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                    <div>
                      <label className="block mb-1">Judul Pengumuman</label>
                      <input 
                        type="text" id="ann-title" placeholder="Konsolidasi Darurat parkir Teknik"
                        className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Klasifikasi Tingkatan</label>
                      <select id="ann-type" className="w-full p-2.5 rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white text-xs">
                        <option value="important" className="bg-[#1A1D24]">Penting (Kuning)</option>
                        <option value="emergency" className="bg-[#1A1D24]">DARURAT (Merah)</option>
                        <option value="normal" className="bg-[#1A1D24]">Biasa / Umum (Hijau)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs">Konten Penjelas</label>
                    <textarea 
                      id="ann-content" rows={3} placeholder="Segenap pimpinan diwajibkan menghadiri rapat presensi..."
                      className="w-full p-2 text-xs rounded border border-gray-200 dark:border-gray-800 bg-transparent text-white"
                    />
                  </div>

                  <button 
                    onClick={() => {
                      const t = (document.getElementById("ann-title") as HTMLInputElement)?.value;
                      const c = (document.getElementById("ann-content") as HTMLTextAreaElement)?.value;
                      const ty = (document.getElementById("ann-type") as HTMLSelectElement)?.value as any;
                      if (!t || !c) return;

                      const annObj: Announcement = {
                        id: `AN${Date.now()}`,
                        title: t,
                        content: c,
                        type: ty,
                        date: new Date().toISOString().split("T")[0],
                        sender: "Simulated Pimpinan Harian"
                      };

                      setAnnouncements([annObj, ...announcements]);
                      alert("Pengumuman internal sukses didispatch ke modul pusat!");
                      
                      // Clear fields
                      (document.getElementById("ann-title") as HTMLInputElement).value = "";
                      (document.getElementById("ann-content") as HTMLTextAreaElement).value = "";
                    }}
                    className="px-5 py-2 bg-maroon-dark hover:bg-maroon-secondary text-white text-xs font-bold font-display rounded shadow"
                  >
                    Kirimkan Broadcast Pengumuman
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
