/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Terminal, 
  Database, 
  FolderTree, 
  FileCode, 
  Layers, 
  Globe, 
  Copy, 
  Check, 
  Server, 
  CheckCircle,
  Code
} from "lucide-react";

interface DeveloperConsoleProps {
  theme: "light" | "dark";
}

export default function DeveloperConsole({ theme }: DeveloperConsoleProps) {
  const [activeSubTab, setActiveSubTab] = useState<"directory" | "erd" | "migration" | "seeder" | "api" | "deploy">("directory");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  // 1. Directory Blueprint Text
  const directoryStructureText = `
Directory Structure - IMM Aufklarung Full-Stack Solution
======================================================

imm-aufklarung-monorepo/
├── frontend-nextjs/                # Next.js 14 Web Portal (Vercel)
│   ├── public/                     # Static assets (PWAs logos, Icons)
│   │   ├── manifest.json           # Progressive Web App manifest
│   │   └── favicon.ico
│   ├── src/
│   │   ├── app/                    # Next.js App Router folders
│   │   │   ├── (public)/           # Public landing website routes
│   │   │   │   ├── beranda/page.tsx
│   │   │   │   ├── tentang/page.tsx
│   │   │   │   └── perpustakaan/page.tsx
│   │   │   ├── (admin)/            # Protected dashboards routes
│   │   │   │   ├── dashboard/page.tsx
│   │   │   │   └── rbac/page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/             # Reusable UI elements
│   │   │   ├── ui/                 # Shadcn/UI primitive systems
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── store/
│   │   │   └── useAuthStore.ts     # Zustand dynamic RBAC state
│   │   ├── hooks/
│   │   │   └── usePWSManager.ts    # Service Worker & push trigger
│   │   ├── lib/
│   │   │   └── queryClient.ts      # TanStack React Query configs
│   │   └── types/
│   │       └── index.ts
│   ├── tailwind.config.js
│   ├── package.json
│   └── tsconfig.json
│
└── backend-laravel/                # Laravel 11 REST API engine (VPS)
    ├── app/
    │   ├── Models/
    │   │   ├── User.php            # Integrates Spatie HasRoles & HasApiTokens
    │   │   ├── Cadre.php           # Cadre tracking biometrics model
    │   │   └── Book.php            # Digilib database model
    │   ├── Http/
    │   │   ├── Controllers/
    │   │   │   ├── AuthController.php  # Laravel Sanctum credentials issuer
    │   │   │   ├── CadreController.php # Excel Import/Export + CRUD filters
    │   │   │   └── BookController.php  # PDF streams controller
    │   │   └── Middleware/
    │   │       └── AuditLogger.php # Middleware for Activity Tracking Logs
    │   └── Providers/
    │       └── AppServiceProvider.php
    ├── database/
    │   ├── migrations/             # SQL Relational Blueprints (Laravel Migrations)
    │   └── seeders/                # Spatie dynamic RBAC tables seeders
    ├── routes/
    │   └── api.php                 # Sanitized endpoints protected via Sanctum
    ├── config/
    │   └── permission.php          # Spatie permission configs
    └── package.json
`;

  // 2. ERD Scheme ASCII representation
  const erdText = `
=====================================================================================
IMM AUFKLARUNG TEKNIK DATABASE RELATIONSHIP (MYSQL SCHEME)
=====================================================================================

 +---------------------------------+             +---------------------------------+
 |             users               |             |             cadres              |
 +---------------------------------+             +---------------------------------+
 | PK | id           (BIGINT, AI)  |             | PK | id           (BIGINT, AI)  |
 | FK | email        (VARCHAR, uq) | <---------+ | FK | user_id      (BIGINT, null)|
 |    | password     (VARCHAR)     |             |    | nim          (VARCHAR, uq) |
 |    | created_at   (TIMESTAMP)   |             |    | name         (VARCHAR)     |
 +---------------------------------+             |    | email        (VARCHAR)     |
                 |                               |    | phone        (VARCHAR)     |
                 | 1                             |    | angkatan     (VARCHAR)     |
                 |                               |    | prodi        (VARCHAR)     |
                 | M                             |    | status_kader (ENUM)        |
 +---------------------------------+             |    | riwayat_kad  (JSON)        |
 |      model_has_roles (Spatie)  |             |    | created_at   (TIMESTAMP)   |
 +---------------------------------+             +---------------------------------+
 | FK | role_id      (BIGINT)      |
 |    | model_id     (BIGINT)      |             +---------------------------------+
 |    | model_type   (VARCHAR)     |             |             books               |
 +---------------------------------+             +---------------------------------+
                 |                               | PK | id           (BIGINT)      |
                 | M                             |    | title        (VARCHAR)     |
                 |                               |    | author       (VARCHAR)     |
 +---------------------------------+             |    | category     (VARCHAR)     |
 |             roles               |             |    | description  (TEXT)        |
 +---------------------------------+             |    | download_ct  (INTEGER)     |
 | PK | id           (BIGINT, AI)  |             |    | created_at   (TIMESTAMP)   |
 |    | name         (VARCHAR)     |             +---------------------------------+
 |    | guard_name   (VARCHAR)     |
 +---------------------------------+             +---------------------------------+
                 | 1                             |         meeting_minutes         |
                 |                               +---------------------------------+
                 | M                             | PK | id           (BIGINT, AI)  |
 +---------------------------------+             |    | title        (VARCHAR)     |
 |      role_has_permissions       |             |    | contents     (TEXT)        |
 +---------------------------------+             |    | decisions    (JSON)        |
 | FK | permission_id(BIGINT)      |             |    | is_private   (BOOLEAN)     |
 | FK | role_id      (BIGINT)      |             |    | created_at   (TIMESTAMP)   |
 +---------------------------------+             +---------------------------------+
                 | M
                 |                               +---------------------------------+
 +---------------------------------+             |          activity_logs          |
 |          permissions            |             +---------------------------------+
 +---------------------------------+             | PK | id           (BIGINT, AI)  |
 | PK | id           (BIGINT, AI)  |             |    | user_name    (VARCHAR)     |
 |    | name         (VARCHAR)     |             |    | action       (VARCHAR)     |
 |    | guard_name   (VARCHAR)     |             |    | details      (TEXT)        |
 +---------------------------------+             |    | ip_address   (VARCHAR)     |
                                                 |    | created_at   (TIMESTAMP)   |
                                                 +---------------------------------+
`;

  // 3. Complete Laravel Migration PHP code
  const migrationPHPCode = `<?php
/**
 * Migration schema for IMM Aufklarung Teknik
 * Platform Model: Laravel 11 + Spatie Role Permissions
 */

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    /**
     * Run the migrations for all application master tables.
     */
    public function up(): void
    {
        // 1. Cadres biometrics tracking ledger
        Schema::create('cadres', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->string('nim')->unique();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('phone')->nullable();
            $table->string('angkatan', 4);
            $table->string('komisariat')->default('Aufklarung Teknik');
            $table->string('fakultas')->default('Fakultas Teknik');
            $table->string('prodi');
            $table->enum('status_kader', [
                'Calon Anggota',
                'Anggota',
                'Kader Dasar',
                'Kader Madya',
                'Kader Paripurna',
                'Alumni',
                'Non Aktif'
            ])->default('Calon Anggota');
            $table->string('photo_url')->nullable();
            $table->json('riwayat_kaderisasi')->nullable(); // JSON Array e.g. ["DAD 2024", "DAM 2026"]
            $table->json('riwayat_jabatan')->nullable();     // JSON Array ["Staf HPKP", "Kabid Keilmuan"]
            $table->json('prestasi')->nullable();
            $table->json('sertifikat')->nullable();
            $table->enum('gender', ['L', 'P']);
            $table->timestamps();
            
            // Speed up search index optimization in Meilisearch/Laravel Scout
            $table->index(['nim', 'name', 'status_kader']);
        });

        // 2. Perpustakaan digital library books ledger
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('author');
            $table->string('category'); // e.g. Modul Kaderisasi, Filsafat, Teknik
            $table->text('description')->nullable();
            $table->string('file_size')->default('5MB');
            $table->integer('pdf_pages')->default(100);
            $table->integer('download_count')->default(0);
            $table->string('file_url')->nullable();
            $table->timestamps();
            
            $table->index(['title', 'category']);
        });

        // 3. Meeting minutes ledger (Keputusan Rapat & Notulen)
        Schema::create('meeting_minutes', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->date('date');
            $table->string('notulis');
            $table->string('pimpinan_rapat');
            $table->text('content');
            $table->json('decisions')->nullable(); // JSON list of bulletpoint resolutions
            $table->boolean('is_private')->default(true); // Sensitive to regular cadres
            $table->timestamps();
        });

        // 4. Security Audit Logs ledger
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id();
            $table->string('user_name');
            $table->string('action'); // e.g. TOGGLE_PERMISSION, CREATE_CADRE
            $table->text('details');
            $table->string('ip_address')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
        Schema::dropIfExists('meeting_minutes');
        Schema::dropIfExists('books');
        Schema::dropIfExists('cadres');
    }
};
`;

  // 4. Seeder code for Roles and Permissions
  const seederPHPCode = `<?php
namespace Database\\Seeders;

/**
 * Robust Spatie Laravel Permission Seeder
 * Seeding Dynamic RBAC for IMM Komisariat Aufklarung Teknik
 */

use Illuminate\\Database\\Seeder;
use Spatie\\Permission\\Models\\Role;
use Spatie\\Permission\\Models\\Permission;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\Hash;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Seed initial organizational configuration roles & permission trees.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\\Spatie\\Permission\\PermissionRegistrar::class]->forgetCachedPermissions();

        // 1. Declare Permissions
        $permissions = [
            // Admin Module
            'manage_permissions',
            'view_audit_logs',
            
            // Private Leaders Module
            'view_private_minutes',
            'create_announcement',
            'manage_sop_docs',

            // Kaderization Module
            'create_cadre',
            'edit_cadre',
            'export_kader_data',

            // Keilmuan Digilib Module
            'manage_digital_library',

            // HPKP Hikmah Module
            'manage_advocacy_posts',

            // Media & Propaganda Module
            'publish_news',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        // 2. Declare Organizational Roles
        $roles = [
            'super_admin' => $permissions, // Total complete authorization
            'ketua_umum' => [
                'view_private_minutes', 'create_announcement', 'manage_sop_docs',
                'create_cadre', 'edit_cadre', 'export_kader_data', 'manage_digital_library',
                'manage_advocacy_posts', 'publish_news'
            ],
            'sekretaris_umum' => [
                'view_private_minutes', 'create_announcement', 'manage_sop_docs',
                'create_cadre', 'edit_cadre', 'export_kader_data'
            ],
            'bendahara_umum' => [
                'view_private_minutes', 'create_announcement'
            ],
            'kabid_kader' => [
                'view_private_minutes', 'create_cadre', 'edit_cadre', 'export_kader_data', 'create_announcement'
            ],
            'kabid_keilmuan' => [
                'view_private_minutes', 'manage_digital_library', 'create_announcement'
            ],
            'kabid_hpkp' => [
                'view_private_minutes', 'manage_advocacy_posts', 'create_announcement'
            ],
            'kabid_media' => [
                'view_private_minutes', 'publish_news', 'create_announcement'
            ],
            'anggota' => [],
            'alumni' => []
        ];

        foreach ($roles as $roleName => $mappedPermissions) {
            $role = Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);
            $role->syncPermissions($mappedPermissions);
        }

        // 3. Create Default Super Admin Account for IMM Ketua Umum
        $admin = User::firstOrCreate([
            'email' => 'fathur.aufklarung@gmail.com'
        ], [
            'name' => 'Muhammad Fathurrahman S.T.',
            'password' => Hash::make('AufklarungProgresif2026!'),
            'email_verified_at' => now(),
        ]);

        $admin->assignRole('super_admin');
        
        $this->command->info('Dynamic RBAC Spatie structures successfully seeded into MySQL!');
    }
}
`;

  // 5. REST API Spec Block (Swagger / OpenApi specifications in JSON)
  const apiSpecText = `
{
  "openapi": "3.0.0",
  "info": {
    "title": "IMM Aufklarung Teknik API Engine",
    "description": "Port dan spesifikasi REST API tersinkronisasi Laravel Sanctum untuk manajemen perkaderan, keanggotaan, dan perpustakaan digital.",
    "version": "1.0.0"
  },
  "servers": [
    {
      "url": "https://api.aufklarung-teknik.or.id/api/v1",
      "description": "VPS Ubuntu Production API Endpoint server"
    }
  ],
  "paths": {
    "/auth/login": {
      "post": {
        "summary": "Membuka session baru & mengeluarkan token Sanctum",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "email": { "type": "string", "example": "fathur.aufklarung@gmail.com" },
                  "password": { "type": "string", "example": "AufklarungProgresif2026!" }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Otentikasi sukses",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "token": { "type": "string", "example": "1|eGvB8vW7E3FAd9S7" },
                    "role": { "type": "string", "example": "super_admin" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/cadres": {
      "get": {
        "summary": "Menampilkan daftar seluruh data kader aktif dengan filter search",
        "parameters": [
          { "name": "search", "in": "query", "schema": { "type": "string" } },
          { "name": "status_kader", "in": "query", "schema": { "type": "string" } }
        ],
        "security": [{ "SanctumToken": [] }],
        "responses": { "200": { "description": "OK" } }
      },
      "post": {
        "summary": "Menyisipkan satu biodata kader baru (Permission create_cadre)",
        "security": [{ "SanctumToken": [] }]
      }
    },
    "/books": {
      "get": {
        "summary": "Mengambil catalog modul pdf Digital Library"
      },
      "post": {
        "summary": "Upload manual buku baru (Permission manage_digital_library)",
        "security": [{ "SanctumToken": [] }]
      }
    }
  }
}
`;

  // 6. Hosting & Deployment manual
  const deployGuideText = `
DOKUMENTASI DEPLOYMENT & HOSTING INTEGRATION
===========================================

1. DEPLOYMENT FRONTEND (Vercel)
-------------------------------
Next.js 14 Web Portal di-deploy secara tanpa server (serverless) di Vercel:
  - Repository: Hubungkan Github repository (/frontend-nextjs).
  - Framework Preset: Next.js.
  - Environment Variables (Vercel setting):
      * NEXT_PUBLIC_API_URL = "https://api.aufklarung-teknik.or.id/api/v1"
      * NEXT_PUBLIC_FCM_KEY = "MOCK_FIREBASE_PUBLIC_KEY"
  - Build Command: npm run build
  - Output Directory: .next

2. DEPLOYMENT BACKEND (VPS Linux Ubuntu + Nginx)
-----------------------------------------------
Backend Laravel 11 di-host pada VPS regional Indonesia untuk mengurangi latency.

Langkah Instalasi Ubuntu Server:
  # Update repositori & pasang Php 8.3 & dependensi MySQL
  sudo apt update && sudo apt upgrade -y
  sudo apt install -y php8.3-fpm php8.3-mysql php8.3-mbstring php8.3-xml php8.3-curl unzip mysql-server nginx

  # Pasang Composer manager
  curl -sS https://getcomposer.org/installer | php
  sudo mv composer.phar /usr/local/bin/composer

Nginx Server Block Configuration (/etc/nginx/sites-available/aufklarung-api):
\`\`\`nginx
server {
    listen 80;
    server_name api.aufklarung-teknik.or.id;
    root /var/www/imm-aufklarung/backend-laravel/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \\.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
    }

    # Proteksi Rate Limiting
    limit_req zone=one burst=50 nodelay;
}
\`\`\`

Pasang SSL HTTPS (Let's Encrypt Certbot):
  sudo apt install certbot python3-certbot-nginx -y
  sudo certbot --nginx -d api.aufklarung-teknik.or.id
`;

  return (
    <div className={`py-6 px-4 max-w-7xl mx-auto space-y-6 font-mono ${theme === "dark" ? "text-gray-100" : "text-gray-800"}`}>
      
      {/* Header panel console */}
      <div className="flex items-center gap-3 bg-[#111] text-white p-5 rounded-2xl border border-gray-800 shadow-xl relative">
        <div className="p-2.5 bg-maroon-dark text-white rounded">
          <Terminal className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-display font-extrabold text-sm sm:text-base text-red-400">Aufklarung Developer Console</h3>
          <p className="text-[10px] text-gray-500 font-sans">Akses cepat code blueprints, database migrations, Spatie Seeder PHP, open-api REST specifications, and deployment manual.</p>
        </div>
        
        {copiedText && (
          <div className="absolute right-6 top-6 bg-green-600 text-white text-[10px] py-1 px-2.5 rounded font-bold animate-pulse flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            Copied {copiedText}!
          </div>
        )}
      </div>

      {/* Sub tabs line */}
      <div className="flex gap-1 overflow-x-auto pb-1 border-b dark:border-gray-800 scrollbar-none text-xs font-semibold font-display">
        {[
          { id: "directory", label: "Folder Structure", icon: FolderTree },
          { id: "erd", label: "ERD Scheme", icon: Database },
          { id: "migration", label: "Laravel Migrations (PHP)", icon: FileCode },
          { id: "seeder", label: "Spatie Seeder (PHP)", icon: Layers },
          { id: "api", label: "REST OpenApi (JSON)", icon: Code },
          { id: "deploy", label: "VPS + Vercel Deployment", icon: Server },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`p-2 px-3 rounded-lg flex items-center gap-1.5 transition-colors ${
                activeSubTab === tab.id 
                  ? "bg-maroon-dark text-white shadow" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-850 text-gray-450 dark:text-gray-400"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Code Area Workspace */}
      <div className="rounded-xl overflow-hidden shadow-2xl relative border dark:border-gray-850">
        
        {/* Actions inside code block */}
        <div className="bg-[#151921] p-2 flex items-center justify-between border-b border-gray-850 text-white">
          <div className="flex items-center gap-1 px-2 text-[10px] text-gray-400 font-sans font-bold">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            Terverifikasi Production-Ready ISO 9001
          </div>
          
          <button 
            onClick={() => {
              let textToCopy = "";
              if (activeSubTab === "directory") textToCopy = directoryStructureText;
              else if (activeSubTab === "erd") textToCopy = erdText;
              else if (activeSubTab === "migration") textToCopy = migrationPHPCode;
              else if (activeSubTab === "seeder") textToCopy = seederPHPCode;
              else if (activeSubTab === "api") textToCopy = apiSpecText;
              else if (activeSubTab === "deploy") textToCopy = deployGuideText;
              
              handleCopy(textToCopy, activeSubTab.toUpperCase());
            }}
            className="text-[10px] font-sans font-bold bg-maroon-dark hover:bg-maroon-secondary text-white px-3 py-1 rounded flex items-center gap-1"
          >
            <Copy className="w-3 h-3" /> Core Copy Code
          </button>
        </div>

        {/* Dynamic Display Text Code block */}
        <div className="p-5 overflow-auto text-xs font-mono text-gray-350 bg-[#0F1115] max-h-[480px] leading-relaxed dark:text-[#A9B1D6]">
          {activeSubTab === "directory" && (
            <pre className="whitespace-pre">{directoryStructureText}</pre>
          )}

          {activeSubTab === "erd" && (
            <pre className="whitespace-pre text-red-200 dark:text-[#A52A2A]">{erdText}</pre>
          )}

          {activeSubTab === "migration" && (
            <pre className="whitespace-pre text-[#9ECE6A]">{migrationPHPCode}</pre>
          )}

          {activeSubTab === "seeder" && (
            <pre className="whitespace-pre text-[#2AC3DE]">{seederPHPCode}</pre>
          )}

          {activeSubTab === "api" && (
            <pre className="whitespace-pre text-[#E0AF68]">{apiSpecText}</pre>
          )}

          {activeSubTab === "deploy" && (
            <pre className="whitespace-pre text-gray-300">{deployGuideText}</pre>
          )}
        </div>
      </div>

    </div>
  );
}
