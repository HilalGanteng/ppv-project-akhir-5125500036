# Peta Modul (MODULE_MAP) Proyek Akhir

* **`main.js`**: Berperan sebagai entry point utama untuk menginisialisasi aplikasi dan menghubungkan seluruh komponen.
* **`state.js`**: Mengelola seluruh logika data dan state aplikasi secara murni tanpa menyentuh DOM.
* **`storage.js`**: Menangani penyimpanan dan pengambilan data secara persisten menggunakan localStorage.
* **`ui.js`**: Bertanggung jawab penuh atas perenderan elemen dan pembaruan antarmuka pengguna (DOM).

## Alur Impor (Dependency Flow)
main.js ---> state.js, ui.js
state.js ---> storage.js