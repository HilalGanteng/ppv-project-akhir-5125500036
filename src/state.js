export const stateTimer = {
    waktuTersisa: 1500, // contoh: 25 menit dalam detik
    sedangBerjalan: false,
    mode: 'fokus' // 'fokus' atau 'istirahat'
};

export function aturWaktu(detik) {
    stateTimer.waktuTersisa = detik;
}

export function kurangiDetik() {
    if (stateTimer.waktuTersisa > 0) {
        stateTimer.waktuTersisa--;
    }
}