export function renderTimer(detikTersisa) {
    const menit = Math.floor(detikTersisa / 60);
    const detik = detikTersisa % 60;
    
    const formatMenit = String(menit).padStart(2, '0');
    const formatDetik = String(detik).padStart(2, '0');
    
    const elemenTampilan = document.getElementById('timer-display');
    if (elemenTampilan) {
        elemenTampilan.textContent = `${formatMenit}:${formatDetik}`;
    }
}