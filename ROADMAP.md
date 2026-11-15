# Roadmap Proyek Akhir: Aplikasi Timer Belajar

Dokumen ini berisi daftar pencapaian (*milestones*), tahapan sprint, serta rencana pengembangan fitur untuk aplikasi **Timer Belajar**.

---

## 🚀 Tahapan Pengerjaan (Sprint Progress)

* **[x] Sprint 1: Perencanaan & Fondasi Antarmuka (UI/UX)**
  * Menyusun struktur dasar halaman web menggunakan HTML5 dan CSS.
  * Mendesain tata letak (*layout*) halaman utama, menu riwayat (*history*), dan pengaturan (*settings*).
  * Menyiapkan aset visual dan ikon pendukung (seperti logo SVG).

* **[x] Sprint 2: Implementasi Logika & Penyimpanan Lokal**
  * Membangun logika fungsional untuk pengatur waktu (*countdown timer*).
  * Menghubungkan aplikasi dengan *localStorage* agar data durasi dan status pengguna tetap tersimpan secara persisten.
  * Mengintegrasikan pengelolaan state data secara keseluruhan.

* **[x] Sprint 3: Refactoring Arsitektur & Dokumentasi Modul**
  * Memecah file skrip monolitik lama menjadi arsitektur berbasis *ES Modules* di dalam folder `src/` (`main.js`, `state.js`, `storage.js`, `ui.js`).
  * Menghilangkan seluruh fungsi global serta atribut `onclick` inline, digantikan murni dengan `addEventListener`.
  * Membuat dokumentasi peta modul melalui file **`MODULE_MAP.md`**.
  * Melakukan pengujian fungsionalitas (*testing*) untuk memastikan alur MVP berjalan normal tanpa error.
  * Mengunggah hasil akhir ke repositori GitHub pada cabang utama (*main*).