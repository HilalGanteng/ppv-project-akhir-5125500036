export function KartuRiwayat(item) {
  const el = document.createElement('div');
  el.className = 'riwayat-item';

  const durasiEl = document.createElement('span');
  durasiEl.textContent = `Durasi: ${item.durasi} menit`; // Aman dari XSS

  const tanggalEl = document.createElement('small');
  tanggalEl.textContent = item.tanggal;

  el.append(durasiEl, tanggalEl);
  return el;
}