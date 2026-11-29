// konsep.js — Konsep Produk Timer Belajar (Tugas 7)
const KONSEP = {
  nama: 'Timer Belajar',
  tagline: 'Biar nugas sama belajar nggak bablas atau malah buyar di tengah jalan.',
  persona: {
    nama: 'Raka Pratama, 20 tahun',
    siapa: 'Mahasiswa vokasi yang sehari-hari kejar-kejaran sama praktikum, tugas mingguan, dan kegiatan kampus.',
    keseharian: 'Sering ngerjain tugas atau ngulang materi di laptop atau HP pas sore sampai malem di kos atau ruang kampus pakai sesi fokus 25–60 menitan.',
    masalah: 'Waktu belajar sering molor nggak karuan atau keburu buyar gara-gara notif, terus susah ngecek berapa sesi yang beneran kelar.',
  },
  masalah:
    'Anak kuliahan praktikum sering lupa waktu pas lagi ngebut tugas atau malah gampang ke-distract di tengah sesi. Rekap waktu belajar juga jarang kecatet rapi kalau cuma ngandelin ingatan atau catatan dadakan. Pas begadang ngerjain tugas, layar terang sama bunyi notifikasi yang asal nyala juga bikin makin nggak nyaman.',
  solusi:
    'Timer Belajar ngasih timer sesi fokus dan jeda yang simpel langsung di browser lengkap sama tombol mulai, pause, dan reset. Aplikasi ini nyimpen riwayat sesi kelar sama total menit belajar secara lokal biar gampang dievaluasi tiap hari. Ada juga pengaturan suara alarm dan mode gelap supaya tetap enak dipakai siang maupun malem.',
  fitur: [
    {
      nama: 'Atur Durasi & Kontrol Timer (Start, Pause, Reset)',
      prioritas: 'wajib',
      alasan: 'Ini inti biar sesi fokus punya batas jelas dan gampang dikontrol [bukti: v0.4.0 / d0719a4].',
    },
    {
      nama: 'Alarm Selesai Sesi & Pengaturan Suara',
      prioritas: 'wajib',
      alasan: 'Biar ketahuan kapan waktu fokus abis atau masuk jeda tanpa harus mantengin layar terus [bukti: v0.4.0 / d0719a4].',
    },
    {
      nama: 'Riwayat Sesi & Total Menit Belajar',
      prioritas: 'wajib',
      alasan: 'Biar kelihatan progres belajar yang beneran tuntas [bukti: v0.4.0 / d0719a4].',
    },
    {
      nama: 'Mode Gelap & Kenyamanan Tampilan',
      prioritas: 'sebaiknya',
      alasan: 'Bikin mata nggak perih pas ngerjain tugas malem-malem [bukti: v0.4.0 / d0719a4].',
    },
    {
      nama: 'Sinkronisasi Akun & Cloud Antar Perangkat',
      prioritas: 'belum',
      alasan: 'Butuh backend dan login, padahal fokus utamanya timer lokal yang ringan dulu.',
    },
  ],
  pembanding: [
    {
      nama: 'Timer Bawaan HP / Laptop',
      kelebihan: 'Langsung ada dan cepet dibuka pas butuh.',
      kekurangan: 'Nggak nyimpen riwayat sesi belajar atau rekap durasi fokus harian.',
    },
    {
      nama: 'Aplikasi Produktivitas / Pomodoro Lengkap',
      kelebihan: 'Fiturnya banyak, ada statistik detail sampai sinkronisasi lintas device.',
      kekurangan: 'Sering kerasa berat atau kebanyakan menu buat sesi belajar kilat.',
    },
  ],
  pembeda:
    'Ringan dibuka di browser, fokus ke alur sesi belajar mahasiswa, dan nyatuin kontrol timer, rekap sesi lokal, serta mode gelap/suara tanpa ribet bikin akun.',
};
