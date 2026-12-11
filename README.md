# Frontend Web & Mobile QR Scanner — LokaTiket (Fase 1 MVP)

Aplikasi web frontend **LokaTiket** (Ticket Marketplace *Two-Sided*) berbasis **SvelteKit 2**, **Svelte 5 Runes**, **TypeScript (`strict`)**, **Tailwind CSS v4**, dan **`@sveltejs/adapter-node`**.

Frontend bertindak sebagai **BFF (Backend-for-Frontend)** terhadap FastAPI (`../api/`) — tidak pernah mengakses PostgreSQL/Redis secara langsung dan tidak pernah menyimpan token di `localStorage`.

---

## 1. Struktur Folder

```text
app/
├── package.json
├── svelte.config.js                     # @sveltejs/adapter-node (output: build/)
├── vite.config.ts                       # @tailwindcss/vite + sveltekit (port 5173)
├── tsconfig.json                        # strict: true
├── .env.example                         # Contoh konfigurasi API_BASE_URL & PUBLIC_APP_ORIGIN
├── static/
│   └── favicon.svg
└── src/
    ├── app.html                         # HTML shell + font Plus Jakarta Sans & JetBrains Mono
    ├── app.css                          # Design tokens Tailwind v4 & utilitas .ticket-divider
    ├── app.d.ts                         # Typing App.Locals (user: UserProfileResponse | null)
    ├── hooks.server.ts                  # Forward HttpOnly cookie -> /auth/me, auto-refresh, RBAC
    ├── lib/
    │   ├── api/
    │   │   └── client.ts                # Wrapper fetch terpusat + single-flight refresh 401
    │   ├── server/
    │   │   └── api.ts                   # Helper SSR server-only (cookie forwarding & Set-Cookie)
    │   ├── types/                       # Tipe TypeScript snake_case 1:1 dengan API_CONTRACT.md
    │   │   ├── common.ts
    │   │   ├── auth.ts
    │   │   ├── organizer.ts
    │   │   ├── event.ts
    │   │   ├── order.ts
    │   │   ├── operations.ts
    │   │   └── index.ts
    │   ├── utils/
    │   │   └── format.ts                # Format Rupiah integer, tanggal WIB/lokal, status badge
    │   └── components/                  # Komponen Svelte 5 Runes reusable
    │       ├── Navbar.svelte
    │       ├── Footer.svelte
    │       ├── EventCard.svelte
    │       ├── QrCode.svelte            # Render QR e-ticket client-side (lazy import qrcode)
    │       ├── StatusBadge.svelte
    │       └── StateFeedback.svelte     # State eksplisit: loading, empty, error
    └── routes/
        ├── api/[...path]/+server.ts     # Catch-all BFF proxy /api/* -> FastAPI (cookie & CSV)
        ├── +layout.server.ts & +layout.svelte
        ├── +error.svelte
        ├── +page.server.ts & +page.svelte               # Katalog Event Publik (/)
        ├── login/ & register/                           # Autentikasi HttpOnly Cookie
        ├── events/[slug]/                               # Detail Event & Checkout (preview server)
        ├── orders/[order_code]/                         # Invoice, countdown 15m, batal & e-ticket
        ├── mock-pay/[order_code]/                       # Simulator Mock PG lokal (dev only)
        ├── my-tickets/                                  # Dashboard E-Ticket QR & riwayat pesanan
        ├── eo/                                          # Workspace Event Organizer
        │   ├── +layout.svelte & +page.*                 # Onboarding KYC & daftar event EO
        │   ├── profile/                                 # Profil & rekening KYC (+ guardrail)
        │   ├── payouts/                                 # Riwayat pencairan dana EO
        │   └── events/
        │       ├── new/                                 # Buat draf event baru
        │       └── [id]/
        │           ├── +page.*                          # Kelola tier, monitoring, CSV & payout
        │           └── scanner/                         # Mobile Web QR Scanner (html5-qrcode)
        └── admin/                                       # Panel Admin Platform (role: admin)
            ├── +layout.svelte & +page.*                 # Ringkasan antrean & audit terbaru
            ├── organizers/                              # Verifikasi KYC EO
            ├── events/                                  # Moderasi & pembatalan event
            ├── late-payments/                           # Resolusi pembayaran terlambat
            ├── payouts/                                 # Proses & transfer payout EO
            ├── settings/                                # Editor JSON platform_settings
            └── audit-logs/                              # Jejak audit permanen + diff payload
```

---

## 2. Arsitektur BFF, Autentikasi & RBAC

- **First-Party `HttpOnly` Cookie:** Seluruh permintaan browser ke `/api/v1/*` melewati proxy same-origin di `src/routes/api/[...path]/+server.ts` menuju `API_BASE_URL` (FastAPI), meneruskan `Cookie`, seluruh header `Set-Cookie`, `Origin`, `Idempotency-Key`, serta unduhan `text/csv`.
- **Server-Side Session & Auto-Refresh (`src/hooks.server.ts`):**
  - Pada setiap permintaan halaman, SvelteKit meneruskan cookie ke `GET /api/v1/auth/me` untuk mengisi `event.locals.user`.
  - Jika `access_token` kedaluwarsa (`401`) dan `refresh_token` masih tersedia, server otomatis merotasi token via `POST /api/v1/auth/refresh` dan meneruskan `Set-Cookie` terbaru ke browser.
- **Proteksi Rute (RBAC):**
  - `/my-tickets`, `/orders/*`, `/mock-pay/*`, `/eo/*` -> wajib login (otomatis redirect ke `/login?next=...`).
  - `/admin/*` -> khusus `role === 'admin'`.
- **Client-Side API Wrapper (`src/lib/api/client.ts`):** Menangani error envelope standar `{ detail, code, errors }` melalui `ApiClientError` serta *single-flight auto-refresh* saat menerima `401 TOKEN_EXPIRED`.

---

## 3. Setup & Menjalankan Lokal

### 3.1 Prasyarat
- **Node.js 20+** dan **npm**
- Backend FastAPI sudah berjalan di `http://localhost:8000` (lihat [api/README.md](../api/README.md))

### 3.2 Konfigurasi `.env` & Install Dependensi
```bash
cd app
cp -n .env.example .env
npm install
```

Variabel lingkungan di `app/.env`:
| Variabel | Default Lokal | Keterangan |
| :--- | :--- | :--- |
| `API_BASE_URL` | `http://localhost:8000` | URL internal FastAPI untuk SSR & BFF proxy (server-only) |
| `PUBLIC_APP_ORIGIN` | `http://localhost:5173` | Origin publik frontend untuk header `Origin` CSRF guard |
| `PUBLIC_APP_NAME` | `LokaTiket` | Nama merek aplikasi |

### 3.3 Menjalankan Development Server
```bash
cd app
npm run dev
```
Aplikasi tersedia di **`http://localhost:5173`** (pastikan host konsisten menggunakan `localhost` bersama backend `http://localhost:8000` agar cookie sesi & CORS berjalan mulus).

---

## 4. Peta Rute Utama (Fase 1 MVP)

| Modul | Rute | Akses | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| **Publik** | `/` | Publik | Katalog event `published`, pencarian judul/venue, filter kota & kategori, pagination |
| **Publik & Checkout** | `/events/[slug]` | Publik / Login | Detail event, pilih tier, live preview biaya server (`buyer_pays`/`eo_absorbs`, guardrail VA >= Rp 25.000), form peserta, checkout `Idempotency-Key` |
| **Autentikasi** | `/login`, `/register` | Publik | Login & registrasi akun berbasis `HttpOnly` cookie |
| **Pembeli** | `/orders/[order_code]` | Pemilik / Admin | Invoice, countdown kunci kuota 15 menit, batal/ganti metode bayar, e-ticket QR saat lunas |
| **Simulator (Dev)** | `/mock-pay/[order_code]` | Login (Dev Only) | Simulasi webhook HMAC-SHA256: `paid`, `duplicate_paid`, dan `late_payment` |
| **Pembeli** | `/my-tickets` | Login | Daftar e-ticket + QR Code (dengan modal perbesar untuk scan) & riwayat pesanan |
| **EO** | `/eo`, `/eo/profile`, `/eo/payouts` | Login / `eo` | Onboarding KYC, update profil/rekening (+ guardrail payout), daftar event & riwayat payout |
| **EO Event Hub** | `/eo/events/new`, `/eo/events/[id]` | `eo` (KYC Verified) | Buat/edit event & tier, submit moderasi, monitoring penjualan & peserta, unduh CSV, ajukan payout H+1/H+5 |
| **Check-In** | `/eo/events/[id]/scanner` | `eo` / `admin` | Mobile Web QR Scanner kamera belakang (`html5-qrcode`), audio feedback, fallback input manual UUIDv4 |
| **Admin** | `/admin/*` | `admin` | Ringkasan antrean, review KYC EO, moderasi/pembatalan event, resolusi *late payment*, proses payout, editor `platform_settings`, dan *audit logs* |

---

## 5. Typecheck, Build & Disiplin Produksi

### 5.1 Pemeriksaan TypeScript & Svelte 5
```bash
cd app
npm run check
```
Pastikan selalu lolos dengan `0 errors` sebelum commit atau deploy.

### 5.2 Build Produksi (`@sveltejs/adapter-node`)
> **Disiplin Resource:** Lakukan `npm run build` di mesin lokal atau GitHub Actions CI/CD, **bukan** di VPS produksi ber-RAM terbatas.

```bash
cd app
npm run build

# Pratinjau hasil build secara lokal (opsional):
npm run preview
```

Hasil build berada di `app/build/` dan dijalankan di produksi dengan:
```bash
PORT=3000 ORIGIN=https://tiket.example.com API_BASE_URL=http://127.0.0.1:8000 node build
```

Di belakang Reverse Proxy (Nginx / Caddy) pada satu domain utama:
- `/api/*` -> diteruskan langsung ke FastAPI (`127.0.0.1:8000`)
- `/*` -> diteruskan ke SvelteKit Node server (`127.0.0.1:3000`)

---

## 6. Referensi Dokumen Lengkap

- Kontrak REST API (`snake_case` 1:1): [docs/context/API_CONTRACT.md](../docs/context/API_CONTRACT.md)
- Konteks Arsitektur & Auth: [docs/context/PROJECT_CONTEXT.md](../docs/context/PROJECT_CONTEXT.md)
- Alur Sistem End-to-End: [docs/context/DOKUMENTASI_FLOW.md](../docs/context/DOKUMENTASI_FLOW.md)
- Dokumentasi Teknis & Log Progres: [docs/context/DOKUMENTASI_TEKNIS.md](../docs/context/DOKUMENTASI_TEKNIS.md)
- Panduan Backend API: [api/README.md](../api/README.md)
