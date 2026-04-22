function showSection(id) {
    // 1. Sembunyikan semua section
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => s.style.display = 'none');

    // 2. Tampilkan section yang dipilih
    const target = document.getElementById(id);
    if (target) {
        target.style.display = 'block';
    }

    // 3. Update active class pada tombol navigasi (opsional)
    const links = document.querySelectorAll('.nav-link');
    links.forEach(l => l.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// Set default: tampilkan 'barang' saat pertama kali buka
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('barang').style.display = 'block';
});
// script.js

document.getElementById('laporForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    // Ambil data
    const nama = document.getElementById('nama_barang').value;
    
    // Tampilkan notifikasi
    alert("Berhasil! Laporan untuk '" + nama + "' telah dikirim.");
    
    // Reset form
    this.reset();
});

function filterBarang(kategori, btnElement) {
    // 1. Update tombol yang aktif (CSS)
    document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    // 2. Ambil semua kartu
    const cards = document.querySelectorAll('.card');

    // 3. Filter kartu
    cards.forEach(card => {
        if (kategori === 'semua') {
            card.classList.remove('hidden'); // Tampilkan semua
        } else {
            // Cek apakah kartu punya class yang sesuai kategori
            if (card.classList.contains('item-' + kategori)) {
                card.classList.remove('hidden'); // Tampilkan
            } else {
                card.classList.add('hidden'); // Sembunyikan
            }
        }
    });
}