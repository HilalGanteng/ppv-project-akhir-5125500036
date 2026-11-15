# Project Akhir PPV - Timer Belajar
Aplikasi web interaktif **Timer Belajar** yang dirancang untuk membantu manajemen waktu belajar secara efektif. Proyek ini dibangun menggunakan arsitektur modular **ES Modules**, sistem penyimpanan aman berkunci versi dengan penanganan galat (*try/catch*), serta komponen antarmuka yang aman dari injeksi XSS.
## Fitur Utama
- **Timer Sesi Belajar:** Pengaturan durasi fokus belajar secara fleksibel.
- **Modul Penyimpanan Aman (`storage.js`):** Menggunakan kunci berversi dan `try/catch` untuk mencegah *crash* saat data lokal korup/rusak.
- **Komponen Modular (`komponen.js`):** Elemen UI *reusable* yang aman menggunakan `textContent`.
## Cara Menjalankan Secara Lokal
1. Pastikan Anda telah menginstal ekstensi **Live Server** di VS Code.
2. Buka proyek ini di VS Code.
3. Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.