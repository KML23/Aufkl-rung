/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum StatusKader {
  CALON_ANGGOTA = "Calon Anggota",
  ANGGOTA = "Anggota",
  KADER_DASAR = "Kader Dasar",
  KADER_MADYA = "Kader Madya",
  KADER_PARIPURNA = "Kader Paripurna",
  ALUMNI = "Alumni",
  NON_AKTIF = "Non Aktif"
}

export interface Cadre {
  id: string;
  name: string;
  nim: string;
  email: string;
  phone: string;
  angkatan: string;
  komisariat: string;
  fakultas: string;
  prodi: string;
  roleInOrg: string; // e.g. Ketua Umum, Kabid Kader, Anggota, dsb.
  statusKader: StatusKader;
  photoUrl: string;
  riwayatKaderisasi: string[]; // ['DAD 2024', 'DAM 2025', 'Sekolah Politik']
  riwayatJabatan: string[]; // ['Anggota Kabid Kader (2024)', 'Ketua Umum (2025)']
  prestasi: string[];
  sertifikat: string[];
  gender: 'L' | 'P';
}

export interface Role {
  id: string;
  name: string;
  description: string;
}

export interface Permission {
  id: string;
  name: string;
  category: string; // e.g. "Kader", "Keilmuan", "Pimpinan", "Organisasi"
  description: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: "Modul Kaderisasi" | "Kemuhammadiyahan" | "Filsafat" | "Teknik/Sains" | "Sosial Politik" | "E-Book Umum";
  description: string;
  fileSize: string;
  pdfPages: number;
  downloadCount: number;
  coverUrl: string;
  year: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: "Opini" | "Kabar Komisariat" | "Sikap HPKP" | "Immawati" | "Kritik";
  tags: string[];
  author: string;
  date: string;
  imageUrl: string;
  views: number;
}

export interface Agenda {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  type: "Kaderisasi" | "Kajian" | "Rapat" | "Aksi Advokasi" | "Sosial";
  description: string;
  status: "Mendatang" | "Selesai";
}

export interface MeetingMinutes {
  id: string;
  title: string;
  date: string;
  notulis: string;
  pimpinanRapat: string;
  content: string;
  decisions: string[];
  attachments: { name: string; size: string }[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: "normal" | "important" | "emergency";
  date: string;
  sender: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  details: string;
  ipAddress: string;
}
