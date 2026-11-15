import { stateTimer, kurangiDetik } from './state.js';
import { renderTimer } from './ui.js';
import { ambilDataStorage, simpanDataStorage } from './storage.js';

// Contoh event listener tombol mulai (tanpa onclick di HTML)
const tombolMulai = document.getElementById('btn-mulai');
if (tombolMulai) {
    tombolMulai.addEventListener('click', () => {
        // Logika jalankan timer
        console.TimerMulaiDitekan;
    });
}

// Inisialisasi awal
renderTimer(stateTimer.waktuTersisa);