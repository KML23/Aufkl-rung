/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Building2, 
  User, 
  ShieldCheck, 
  Moon, 
  Sun, 
  Smartphone, 
  Terminal, 
  Menu, 
  X,
  ChevronRight,
  UserCheck
} from "lucide-react";
import { Role } from "../types";

interface NavbarProps {
  appMode: "public" | "admin" | "pwa" | "dev-docs";
  setAppMode: (mode: "public" | "admin" | "pwa" | "dev-docs") => void;
  publicTab: string;
  setPublicTab: (tab: string) => void;
  adminTab: string;
  setAdminTab: (tab: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  rolesList: Role[];
  activeRole: string;
  setActiveRole: (roleId: string) => void;
}

export default function Navbar({
  appMode,
  setAppMode,
  publicTab,
  setPublicTab,
  theme,
  toggleTheme,
  rolesList,
  activeRole,
  setActiveRole
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showRoleSimModal, setShowRoleSimModal] = useState(false);

  const publicTabs = [
    { id: "beranda", label: "Beranda" },
    { id: "tentang", label: "Tentang Kami" },
    { id: "berita", label: "Berita" },
    { id: "agenda", label: "Agenda" },
    { id: "perpustakaan", label: "Digilib" },
    { id: "struktur", label: "Struktur" },
    { id: "galeri", label: "Galeri" },
    { id: "alumni", label: "Alumni" },
    { id: "kontak", label: "Kontak" }
  ];

  const currentRoleName = rolesList.find(r => r.id === activeRole)?.name || "Publik";

  return (
    <nav 
      id="main-nav"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        theme === "dark" 
          ? "bg-[#1A1D24]/95 border-b border-gray-800 text-gray-100" 
          : "bg-white/95 border-b border-gray-200 text-gray-800"
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Main Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setAppMode("public"); setPublicTab("beranda"); }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-maroon-dark text-white shadow-md">
              <span className="font-display font-extrabold text-sm tracking-wider">IMM</span>
            </div>
            <div>
              <h1 className="font-display font-extrabold text-sm sm:text-base leading-none text-maroon-dark dark:text-red-400">
                AUFKLARUNG
              </h1>
              <p className="text-[10px] sm:text-xs font-mono font-medium text-gray-500 dark:text-gray-400">
                Teknik • Perkaderan Progresif
              </p>
            </div>
          </div>

          {/* Desktop App Mode Switcher */}
          <div className="hidden lg:flex items-center gap-2 font-display text-sm font-semibold">
            <button
              id="btn-mode-public"
              onClick={() => setAppMode("public")}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                appMode === "public"
                  ? "bg-maroon-dark text-white select-none"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
              }`}
            >
              <Building2 className="w-4 h-4" />
              Website Publik
            </button>
            <button
              id="btn-mode-admin"
              onClick={() => setAppMode("admin")}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                appMode === "admin"
                  ? "bg-maroon-dark text-white select-none"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Panel
            </button>
            <button
              id="btn-mode-pwa"
              onClick={() => setAppMode("pwa")}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                appMode === "pwa"
                  ? "bg-maroon-dark text-white select-none"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              PWA App
            </button>
            <button
              id="btn-mode-dev"
              onClick={() => setAppMode("dev-docs")}
              className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                appMode === "dev-docs"
                  ? "bg-maroon-dark text-white select-none"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
              }`}
            >
              <Terminal className="w-4 h-4" />
              Dev Console
            </button>
          </div>

          {/* Right Section Actions (Theme, Active Role Simulator, Mobile toggle) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Active Simulation Badge - Click to change Simulator Role! */}
            <div 
              id="role-simulator-badge"
              onClick={() => setShowRoleSimModal(true)}
              className="px-3 py-1 rounded-full cursor-pointer bg-maroon-dark/10 hover:bg-maroon-dark/20 text-maroon-dark dark:bg-maroon-accent/20 dark:text-red-400 dark:hover:bg-maroon-accent/30 text-xs font-semibold font-sans flex items-center gap-1.5 border border-maroon-dark/20 dark:border-maroon-accent/30"
              title="Click to simulate other IMM Board roles"
            >
              <UserCheck className="w-3.5 h-3.5 animate-pulse" />
              <span className="hidden sm:inline">Role:</span> {currentRoleName}
            </div>

            {/* Light/Dark Toggle */}
            <button
              id="btn-theme-toggle"
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4 sm:w-5 h-5" /> : <Sun className="w-4 h-4 sm:w-5 h-5" />}
            </button>

            {/* Mobile Burger Menu Button */}
            <button
              id="btn-mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subnavigation Bar: ONLY shown for Public Portal to route tabs! */}
      {appMode === "public" && (
        <div className="hidden lg:flex w-full overflow-x-auto justify-center py-2 border-t border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-[#0F1115]/40 transition-colors">
          <div className="flex space-x-2 font-display text-xs font-semibold px-4">
            {publicTabs.map((tab) => (
              <button
                key={tab.id}
                id={`tab-public-${tab.id}`}
                onClick={() => setPublicTab(tab.id)}
                className={`px-3 py-1 rounded-full transition-all ${
                  publicTab === tab.id
                    ? "bg-maroon-dark text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400 hover:text-maroon-secondary hover:bg-gray-100 dark:hover:bg-gray-850"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className={`lg:hidden border-t ${theme === "dark" ? "border-gray-800 bg-[#1A1D24]" : "border-gray-250 bg-white"} transition-colors py-3 shadow-lg px-4`}>
          {/* Main App Mode selection */}
          <h3 className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-gray-500 uppercase font-bold mb-2">MODE SISTEM</h3>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {(["public", "admin", "pwa", "dev-docs"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setAppMode(m); setIsOpen(false); }}
                className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 ${
                  appMode === m 
                    ? "bg-maroon-dark text-white" 
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200"
                }`}
              >
                {m === "public" && <Building2 className="w-3.5 h-3.5" />}
                {m === "admin" && <ShieldCheck className="w-3.5 h-3.5" />}
                {m === "pwa" && <Smartphone className="w-3.5 h-3.5" />}
                {m === "dev-docs" && <Terminal className="w-3.5 h-3.5" />}
                {m.toUpperCase()}
              </button>
            ))}
          </div>

          {/* If Public website is active, show the sub-navigation tabs here */}
          {appMode === "public" && (
            <>
              <h3 className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-gray-500 uppercase font-bold mb-2">HALAMAN WEBSITE</h3>
              <div className="grid grid-cols-3 gap-1.5 mb-2">
                {publicTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setPublicTab(tab.id); setIsOpen(false); }}
                    className={`py-1.5 px-1 rounded text-[11px] font-medium text-center ${
                      publicTab === tab.id
                        ? "bg-maroon-dark/20 text-maroon-dark dark:text-red-300 font-semibold border border-maroon-dark/40"
                        : "bg-gray-50 dark:bg-gray-850 text-gray-600 dark:text-gray-400 hover:bg-gray-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Role Simulator Selector Modal */}
      {showRoleSimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 shadow-2xl backdrop-blur-sm p-4">
          <div 
            id="role-simulator-modal"
            className={`w-full max-w-lg rounded-xl overflow-hidden shadow-2xl ${
              theme === "dark" ? "bg-[#1A1D24] text-gray-100 border border-gray-800" : "bg-white text-gray-800 border border-gray-300"
            }`}
          >
            <div className="bg-maroon-dark p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-200" />
                <h3 className="font-display font-bold text-base">IMM Simulator Role Dynamics</h3>
              </div>
              <button 
                id="close-role-modal"
                onClick={() => setShowRoleSimModal(false)}
                className="hover:bg-white/10 p-1.5 rounded-full text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4 max-h-[350px] overflow-y-auto">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 font-sans">
                Pilih salah satu Jabatan/Role di bawah ini. Administrasi Dashboard dan menu sidebar akan menyesuaikan dynamic permission dari sistem Spatie Laravel di backend secara seketika!
              </p>
              
              <div className="space-y-1.5">
                {rolesList.map((role) => (
                  <button
                    key={role.id}
                    id={`role-sim-opt-${role.id}`}
                    onClick={() => {
                      setActiveRole(role.id);
                      setShowRoleSimModal(false);
                      // Auto route to admin panel to see the change immediately
                      if (appMode !== "admin") setAppMode("admin");
                    }}
                    className={`w-full text-left p-3 rounded-lg flex items-center justify-between transition-all group ${
                      activeRole === role.id 
                        ? "bg-maroon-dark/10 border border-maroon-dark/40 text-maroon-dark dark:bg-maroon-accent/15 dark:border-maroon-accent/40 dark:text-red-300 font-semibold"
                        : "border border-transparent bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${activeRole === role.id ? "bg-maroon-dark dark:bg-red-500" : "bg-gray-450 dark:bg-gray-600"}`} />
                        <h4 className="text-xs font-display font-bold">{role.name}</h4>
                      </div>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 ml-4 font-sans line-clamp-1">{role.description}</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-maroon-dark dark:text-red-400 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>

            <div className={`p-3 border-t text-center ${theme === "dark" ? "border-gray-800 bg-[#0F1115]" : "border-gray-150 bg-gray-50"}`}>
              <button 
                id="role-simulate-reset"
                onClick={() => {
                  setActiveRole("super_admin");
                  setShowRoleSimModal(false);
                }}
                className="text-xs font-medium text-maroon-dark dark:text-red-400 hover:underline"
              >
                Reset ke Super Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
