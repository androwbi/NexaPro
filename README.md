# NexaPro 🚀

Platform SaaS untuk meningkatkan produktivitas tim Anda 2x lebih cepat. Landing page yang menggabungkan manajemen proyek, kolaborasi tim, dan otomasi tugas dalam satu tempat.

## ✨ Fitur

- **Manajemen Proyek** — Kanban board, timeline, dan task list
- **Kolaborasi Real-time** — Komentar, @mention, dan berbagi file
- **Otomasi Tugas** — Workflow otomatis untuk tugas berulang
- **Analitik & Laporan** — Dashboard performa tim yang jelas
- **Keamanan Tingkat Lanjut** — Enkripsi end-to-end & kontrol akses berbasis peran
- **Akses di Mana Saja** — Sinkronisasi web, desktop, dan mobile

## 🛠️ Teknologi

- HTML5
- CSS3 (custom, tanpa framework)
- Vanilla JavaScript (ES6)
- Python Flask (backend API)
- Penyimpanan file JSON (tanpa database)

## 🚀 Cara Menjalankan

### 1. Install dependency (sekali saja)

```bash
python3 -m pip install --user --break-system-packages -r requirements.txt
```

### 2. Jalankan backend (Flask)

```bash
python3 server.py
# Server berjalan di http://localhost:5000
```

### 3. Buka frontend

Buka `index.html` di browser, atau jalankan server statis:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

> Catatan: form pemesanan akan mengirim data ke `POST /api/orders`.
> Jika hanya membuka `index.html` tanpa server Flask, form akan menampilkan pesan kesalahan.

## 🔌 Endpoint API

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| `GET` | `/api/health` | Cek status server |
| `GET` | `/api/orders` | Lihat semua order |
| `POST` | `/api/orders` | Simpan order baru (JSON: `name`, `email`, `package`) |

Data order tersimpan di `data/orders.json` (dibuat otomatis saat pertama submit).

## 🎯 Fitur Interaktif

- **Navbar responsif** dengan menu hamburger di layar kecil
- **Countdown promo** — diskon 40% paket tahunan (kode `NEXA40`)
- **Accordion FAQ** — pertanyaan yang bisa dibuka/tutup
- **Form pemesanan** dengan validasi nama & email, tersimpan ke backend Flask (file JSON)
- **Animasi scroll reveal** saat elemen masuk layar

## 💰 Paket Harga

| Paket | Harga | Cocok untuk |
|-------|-------|-------------|
| Basic | Rp0/bulan | Tim kecil (s.d. 3 anggota) |
| Pro | Rp99.000/bulan | Tim berkembang (s.d. 20 anggota) |
| Enterprise | Hubungi kami | Perusahaan besar |

## 📄 Lisensi

© 2026 NexaPro. Semua hak dilindungi.