# Convert File Web

![Logo](https://img.shields.io/badge/Project-Convert%20File%20Web-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-0.1.0-orange?style=for-the-badge)
![Build](https://img.shields.io/badge/Build-Vite%20%2B%20React-61DAFB?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge)
![Node](https://img.shields.io/badge/Node-20.x-339933?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge)
![Contributors](https://img.shields.io/badge/Contributors-0-lightgrey?style=for-the-badge)
![Stars](https://img.shields.io/badge/Stars-0-yellow?style=for-the-badge)
![Forks](https://img.shields.io/badge/Forks-0-blue?style=for-the-badge)

> 🧰 Platform web modern untuk memudahkan pengguna mengompres, mengonversi, dan memanipulasi file secara cepat dari browser.

## Daftar Isi

- [1. Cover](#1-cover)
- [2. Table of Contents](#2-table-of-contents)
- [3. Tentang Project](#3-tentang-project)
- [4. Demo](#4-demo)
- [5. Fitur](#5-fitur)
- [6. Tech Stack](#6-tech-stack)
- [7. Arsitektur](#7-arsitektur)
- [8. Folder Structure](#8-folder-structure)
- [9. Persyaratan](#9-persyaratan)
- [10. Installation](#10-installation)
- [11. Environment Variable](#11-environment-variable)
- [12. Menjalankan Project](#12-menjalankan-project)
- [13. API Documentation](#13-api-documentation)
- [14. Database](#14-database)
- [15. Authentication](#15-authentication)
- [16. Deployment](#16-deployment)
- [17. Performance](#17-performance)
- [18. Security](#18-security)
- [19. Logging](#19-logging)
- [20. Testing](#20-testing)
- [21. Roadmap](#21-roadmap)
- [22. Changelog](#22-changelog)
- [23. FAQ](#23-faq)
- [24. Troubleshooting](#24-troubleshooting)
- [25. Contributing](#25-contributing)
- [26. Coding Standard](#26-coding-standard)
- [27. License](#27-license)
- [28. Authors](#28-authors)
- [29. Acknowledgement](#29-acknowledgement)
- [30. Contact](#30-contact)
- [31. Support](#31-support)
- [32. Donation](#32-donation)
- [33. Project Statistics](#33-project-statistics)
- [34. Screenshots](#34-screenshots)
- [35. Future Development](#35-future-development)
- [36. Kesimpulan](#36-kesimpulan)

## 1. Cover

- Nama Project: Convert File Web
- Logo: 🧰
- Banner: Placeholder
- Deskripsi singkat: Aplikasi web sederhana untuk mengompres dan mengonversi file gambar dan PDF secara cepat dari browser.

## 2. Table of Contents

Daftar isi otomatis tersedia di bagian atas dokumen ini.

## 3. Tentang Project

Convert File Web dibuat untuk membantu pengguna mengelola dokumen dan gambar dengan cepat tanpa perlu menginstal aplikasi desktop berat. Proyek ini memusatkan workflow pada pengalaman yang ringan, cepat, dan dapat diakses dari browser apa pun.

- Tujuan project: Menyediakan alat file praktis untuk kompresi, konversi, dan manipulasi dokumen.
- Masalah yang diselesaikan: Mengurangi kebutuhan alat terpisah untuk format file yang berbeda.
- Target pengguna: Mahasiswa, pekerja kantor, desainer, dan siapa pun yang sering berurusan dengan file PDF atau gambar.
- Kenapa project ini dibuat: Karena banyak tool online terlalu rumit, tidak aman, atau memerlukan unggahan ke server pihak ketiga.
- Keunggulan dibanding solusi lain: Proses dilakukan di browser, tidak ada instalasi, dan antarmuka modern.

## 4. Demo

- Website: TBD
- Screenshot: TBD
- Video: TBD
- API Docs: Tidak tersedia saat ini; disediakan sebagai template untuk versi berikutnya.

## 5. Fitur

### User

- Kompres gambar tanpa mengorbankan kualitas terlalu banyak
- Konversi format gambar antar JPG, PNG, dan WEBP
- Ubah ukuran dimensi gambar sesuai kebutuhan
- Kompres file PDF
- Konversi PDF ke gambar
- Konversi dokumen Word ke PDF
- Unduh hasil langsung dari browser
- Antarmuka responsif untuk desktop dan mobile

### Admin

- Dashboard ringkas untuk mengelola tugas pengguna (rencana)
- Manajemen file yang diproses (rencana)
- Pengaturan kebijakan kualitas dan format (rencana)

### Super Admin

- Kontrol penuh atas konfigurasi aplikasi (rencana)
- Manajemen pengguna, role, dan izin (rencana)
- Pengelolaan log sistem dan audit (rencana)

### API

- Health Check: GET /health
- File Conversion: POST /api/convert/image
- PDF Compression: POST /api/convert/pdf/compress
- PDF to Image: POST /api/convert/pdf/image
- Word to PDF: POST /api/convert/word/pdf

## 6. Tech Stack

### Frontend

- React 19
- Vite 8
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router DOM
- File Saver
- jsPDF
- browser-image-compression
- pdf-lib

### Backend

- Saat ini: Tidak ada backend terpisah
- Rencana: Node.js + Express / Fastify

### Database

- Saat ini: Tidak digunakan
- Rencana: PostgreSQL / Supabase / Neon

### Authentication

- Saat ini: Tidak diterapkan
- Rencana: JWT, OAuth, atau Firebase Auth

### Storage

- Browser local processing
- Rencana: Object Storage (S3-compatible)

### Deployment

- Vercel
- Docker (rencana)

### CI/CD

- GitHub Actions (rencana)

### Monitoring

- Sentry / OpenTelemetry (rencana)

### Email Service

- Tidak digunakan saat ini
- Rencana: Resend / SendGrid

### Payment Gateway

- Tidak digunakan saat ini

### Container

- Docker

### Reverse Proxy

- Nginx (rencana)

### CDN

- Cloudflare (rencana)

### Cloud

- Vercel
- Cloudflare

## 7. Arsitektur

Frontend
↓
Browser / UI
↓
Client-side processing library
↓
File output / download

```text
+----------------------+
|      User Browser    |
|  React + Vite UI     |
+----------+-----------+
           |
           v
+----------------------+
|   Client Processing  |
| image/pdf libraries  |
+----------+-----------+
           |
           v
+----------------------+
|   Output File(s)     |
| Download / Preview   |
+----------------------+
```

## 8. Folder Structure

```text
convert-file-web/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── tools/
│   └── utils/
├── docs/
├── scripts/
├── docker/
├── package.json
├── vite.config.js
├── README.md
└── LICENSE
```

## 9. Persyaratan

- OS: Windows, macOS, atau Linux
- Node.js: 20.x atau yang lebih baru
- npm: 10.x atau yang lebih baru
- Docker: 24.x atau yang lebih baru (opsional)
- Git: 2.40+
- RAM minimum: 4 GB
- Storage minimum: 2 GB

## 10. Installation

### Clone Repository

```bash
git clone <repository-url>
cd convert-file-web
```

### Install Frontend

```bash
npm install
```

### Install Backend

Saat ini project tidak memiliki backend terpisah. Untuk versi server-side, gunakan arsitektur API terpisah di masa mendatang.

### Environment

```bash
cp .env.example .env
```

### Migration

Tidak diperlukan untuk versi saat ini.

### Seeder

Tidak diperlukan untuk versi saat ini.

### Run

```bash
npm run dev
```

### Docker

```bash
docker build -t convert-file-web .
docker run -p 3000:3000 convert-file-web
```

### Docker Compose

```bash
docker compose up --build
```

### Production

```bash
npm run build
npm run preview
```

## 11. Environment Variable

| Nama Variable | Deskripsi | Contoh |
| --- | --- | --- |
| FRONTEND_URL | URL aplikasi frontend | http://localhost:5173 |
| VITE_APP_TITLE | Nama aplikasi | Convert File Web |
| VITE_API_BASE_URL | Base URL API (jika digunakan) | http://localhost:3000 |
| API_PORT | Port backend | 3000 |
| DATABASE_URL | Koneksi database | postgres://user:pass@host:5432/db |
| JWT_SECRET | Secret JWT | supersecret |
| JWT_REFRESH_SECRET | Secret refresh token | anothersecret |
| OAUTH_GOOGLE_CLIENT_ID | Client ID OAuth | your-google-client-id |
| OAUTH_GOOGLE_CLIENT_SECRET | Client Secret OAuth | your-google-client-secret |
| SMTP_HOST | Host SMTP | smtp.sendgrid.net |
| SMTP_PORT | Port SMTP | 587 |
| SMTP_USER | Username SMTP | apikey |
| SMTP_PASS | Password SMTP | your-api-key |
| STORAGE_BUCKET | Bucket penyimpanan | uploads |
| REDIS_URL | Koneksi Redis | redis://localhost:6379 |
| PAYMENT_PROVIDER | Provider pembayaran | stripe |

## 12. Menjalankan Project

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm run preview
```

### Docker

```bash
docker compose up --build
```

### Manual

```bash
npm install
npm run build
npx vite preview --host 0.0.0.0 --port 4173
```

## 13. API Documentation

Saat ini aplikasi mengutamakan proses file secara lokal di browser. Dokumentasi API ini disediakan sebagai acuan untuk integrasi server-side di masa mendatang.

### Authentication

- Tidak dibutuhkan untuk proses lokal saat ini.
- Header Authorization akan dipakai saat API backend tersedia.

```http
Authorization: Bearer <token>
```

### Response

```json
{
  "success": true,
  "message": "File berhasil diproses",
  "data": {
    "filename": "example.pdf",
    "downloadUrl": "/downloads/example.pdf"
  }
}
```

### Error

```json
{
  "success": false,
  "message": "Format file tidak didukung",
  "error": "UNSUPPORTED_FILE_TYPE"
}
```

### Endpoint utama

```http
GET /health
POST /api/convert/image
POST /api/convert/pdf/compress
POST /api/convert/pdf/image
POST /api/convert/word/pdf
```

## 14. Database

- Database saat ini: Tidak digunakan
- Relasi: Belum tersedia
- ERD: Placeholder
- Migration: Tidak diperlukan untuk versi saat ini
- Seeder: Tidak diperlukan untuk versi saat ini
- Backup: Tidak diterapkan
- Restore: Tidak diterapkan

## 15. Authentication

- Login: Direncanakan
- Register: Direncanakan
- JWT: Direncanakan
- Refresh Token: Direncanakan
- Role: User, Admin, Super Admin
- Permission: Direncanakan
- RBAC: Direncanakan
- Session: Direncanakan

## 16. Deployment

- VPS: Didukung melalui deployment manual
- Docker: Didukung
- Nginx: Direkomendasikan untuk reverse proxy
- Cloudflare: Direkomendasikan untuk CDN dan SSL
- HTTPS: Direkomendasikan aktif
- SSL: Gratis via Let’s Encrypt atau Cloudflare
- Domain: Dapat dipasang pada domain kustom
- CI/CD: GitHub Actions

## 17. Performance

- Caching: Direkomendasikan untuk asset statis
- Compression: Menggunakan build optimasi Vite
- Image Optimization: Diterapkan melalui library kompresi gambar
- Lazy Loading: Direkomendasikan untuk halaman besar
- SSR/CSR: Saat ini CSR melalui React SPA
- CDN: Direkomendasikan untuk distribusi global
- Database Index: Tidak diterapkan saat ini
- Connection Pool: Tidak diterapkan saat ini

## 18. Security

- JWT: Direkomendasikan untuk API server-side
- Rate Limit: Direkomendasikan
- XSS: Hindari injeksi HTML di input pengguna
- CSRF: Perlu diterapkan bila ada session-based auth
- CORS: Atur dengan hati-hati untuk API
- SQL Injection: Tidak relevan pada versi frontend-only saat ini
- Password Hashing: Gunakan bcrypt / Argon2 untuk backend
- Helmet: Direkomendasikan untuk server API
- Validation: Selalu validasi input file dan payload
- Encryption: Gunakan TLS untuk transfer data
- Audit Log: Direkomendasikan untuk log aktivitas admin

## 19. Logging

- Request Log: Direkomendasikan untuk backend API
- Error Log: Harus dicatat untuk debugging
- Activity Log: Diperlukan untuk manajemen admin
- Monitoring: Sentry / Grafana / OpenTelemetry
- Health Check: GET /health

## 20. Testing

- Unit Test: Direkomendasikan untuk utilitas dan tool functions
- Integration Test: Direkomendasikan untuk alur konversi dan kompresi
- API Test: Diperlukan saat backend tersedia
- Manual Test: Telah menjadi fokus pada tahap awal
- Coverage: Target 80%+

## 21. Roadmap

- [x] Konversi gambar
- [x] Kompresi gambar
- [x] Kompresi PDF
- [x] Konversi PDF ke gambar
- [x] Konversi Word ke PDF
- [x] Antarmuka responsif
- [ ] Dashboard admin
- [ ] Manajemen pengguna
- [ ] API backend
- [ ] Autentikasi
- [ ] Upload cloud
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Export history

## 22. Changelog

### v0.1.0

- Initial release untuk aplikasi file converter berbasis browser
- Menambahkan tool kompresi gambar, kompresi PDF, dan konversi format gambar
- Menambahkan UI modern dan pengalaman responsif

## 23. FAQ

1. Apakah project ini gratis? Ya, project ini ditujukan untuk penggunaan open source dan edukatif.
2. Apakah file saya disimpan di server? Tidak, proses utama dilakukan di browser Anda.
3. Apakah saya perlu mendaftar? Tidak untuk versi saat ini.
4. Apakah aplikasi mendukung PDF besar? Ya, tetapi hasil tergantung ukuran dan kompleksitas file.
5. Apakah saya bisa mengonversi banyak file sekaligus? Ya, tergantung fitur halaman masing-masing.
6. Apakah ada batas ukuran file? Tidak ada batas yang dipasang di frontend, namun browser dapat membatasi performa.
7. Apakah saya bisa menggunakan di mobile? Ya, antarmuka dibuat responsif.
8. Dapatkah saya mengunduh hasil setelah proses selesai? Ya.
9. Apakah ada mode offline? Tidak untuk versi saat ini.
10. Apakah proyek ini aman? Ya, karena pemrosesan dilakukan lokal.
11. Apakah saya bisa berkontribusi? Tentu, silakan lihat panduan kontribusi.
12. Apakah tersedia Docker? Ya, untuk deployment dan pengujian lokal.
13. Apakah ada support untuk Word? Ya, melalui fitur Word to PDF.
14. Apakah bisa dipakai untuk bisnis? Bisa, terutama sebagai basis layanan internal.
15. Apakah roadmap akan terus berkembang? Ya, seiring kebutuhan pengguna.

## 24. Troubleshooting

- Masalah: Browser tidak merespons saat mengunggah file besar.
  - Solusi: Gunakan file yang lebih kecil atau browser terbaru.
- Masalah: Unduhan gagal.
  - Solusi: Periksa izin browser dan coba lagi.
- Masalah: Konversi tidak berjalan.
  - Solusi: Pastikan file format didukung.
- Masalah: Tampilan tidak rapi di mobile.
  - Solusi: Perbarui browser dan gunakan mode landscape.

## 25. Contributing

1. Fork repository.
2. Buat branch fitur: `git checkout -b feature/nama-fitur`.
3. Lakukan perubahan.
4. Jalankan `npm run build`.
5. Buat pull request dengan deskripsi yang jelas.

### Code Style

- Gunakan bahasa yang jelas dan konsisten.
- Ikuti standar formatting proyek.
- Jaga perubahan tetap kecil dan fokus.

## 26. Coding Standard

### Frontend

- Gunakan komponen React yang modular.
- Hindari logika bisnis terlalu besar di komponen.
- Gunakan nama variabel yang deskriptif.

### Backend

- Validasi input.
- Pisahkan service dan controller.
- Gunakan error handling yang konsisten.

### Git Convention

- `feat:` untuk fitur baru
- `fix:` untuk perbaikan bug
- `docs:` untuk dokumentasi
- `chore:` untuk tugas maintenance

### Naming Convention

- Variabel: `camelCase`
- Komponen: `PascalCase`
- File: `kebab-case` atau `PascalCase` sesuai konteks

## 27. License

Proyek ini dilisensikan di bawah MIT License. Lihat file [LICENSE](LICENSE) untuk detail lengkap.

## 28. Authors

- Maintainer: Placeholder
- Contributor: Community

## 29. Acknowledgement

- React
- Vite
- Tailwind CSS
- Framer Motion
- pdf-lib
- jsPDF
- browser-image-compression

## 30. Contact

- Email: hello@example.com
- Website: https://example.com
- LinkedIn: TBD
- GitHub: https://github.com/your-username/convert-file-web
- Discord: TBD

## 31. Support

Anda dapat mendukung pengembangan dengan:

- Membuat issue untuk bug atau permintaan fitur
- Membagikan proyek ke komunitas
- Membuat pull request
- Memberikan ulasan dan testimoni

## 32. Donation

Saat ini belum ada jalur donasi resmi. Dukungan terbaik adalah kontribusi dan penyebaran proyek.

## 33. Project Statistics

- Lines of Code: TBD
- Files: TBD
- Modules: TBD
- Coverage: TBD
- Version: 0.1.0

## 34. Screenshots

- Homepage: Placeholder
- Dashboard: Placeholder
- Admin: Placeholder
- Login: Placeholder
- Profile: Placeholder
- Mobile: Placeholder

## 35. Future Development

- Integrasi AI untuk auto-optimize file
- Fitur batch processing yang lebih canggih
- Ekspor hasil ke cloud storage
- Dashboard histori file
- Mode collaborative editing
- Support format baru seperti HEIC, SVG, DOC, XLSX
- API REST untuk integrasi pihak ketiga
- Webhooks
- Autentikasi pengguna
- Multi-tenant support
- Fitur watermarking
- OCR untuk PDF
- Merge dan split PDF yang lebih canggih
- Signature dan annotation tools
- Team workspace
- Custom templates
- Mobile app
- Browser extension
- Enterprise admin panel
- White-label solution
- Analytics dan reporting

## 36. Kesimpulan

Convert File Web adalah proyek yang dirancang untuk menyederhanakan pengelolaan file digital dalam satu antarmuka yang cepat, modern, dan bebas instalasi. Dengan fokus pada pengalaman pengguna, performa, dan kemudahan akses, proyek ini siap berkembang menjadi platform file tools yang lebih lengkap di masa depan.
