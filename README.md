# 🗣️ AAC Web Application

_Augmentative and Alternative Communication (AAC) berbasis Web_

Aplikasi **AAC (Augmentative and Alternative Communication)** ini dirancang untuk membantu pengguna berkomunikasi melalui **gambar, teks, dan audio**. Cocok digunakan untuk anak-anak, penyandang disabilitas bicara, maupun kebutuhan komunikasi alternatif lainnya.

Aplikasi dibangun menggunakan **Laravel 12**, **Inertia.js**, dan **React + TypeScript**, dengan UI modern dan responsif.

---

## ✨ Fitur Utama

- 📦 **Manajemen Action**
    - Tambah, edit, hapus action
    - Setiap action memiliki:
        - Teks
        - Gambar
        - Audio
        - Kategori

- 🖼️ **Tampilan Card Interaktif**
    - Grid card responsif
    - Klik card untuk memutar audio
    - Desain ramah layar sentuh (tablet friendly)

- 🔊 **Audio Playback**
    - Audio langsung diputar saat card diklik
    - Cocok untuk komunikasi instan

- 📁 **Upload Media**
    - Upload gambar (JPEG, PNG, dll)
    - Upload audio (MP3, OGG, WAV)

- 🎨 **UI Modern**
    - Menggunakan Shadcn UI
    - Responsive & clean design
    - Dark mode ready (opsional)

---

## 🧱 Tech Stack

### Backend

- **Laravel 12**
- PHP 8.2+
- MySQL / MariaDB
- Laravel Storage (public disk)

### Frontend

- **React + TypeScript**
- Inertia.js
- Tailwind CSS
- Shadcn UI
- Lucide Icons

---

## 🚀 Instalasi

### 1️⃣ Clone Repository

```bash
git clone https://github.com/username/aac-web.git
cd aac-web

composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan storage:link
php artisan serve
npm run dev

```
