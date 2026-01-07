// Tampilkan tahun otomatis
document.getElementById("tahun").textContent = new Date().getFullYear();

// Fungsi tampilkan pesan
function tampilkanPesan() {
    alert("Halo, saya I Made Topaz Ray Prana. Selamat datang di website biodata saya!");
}

// Fungsi ubah tema background
function ubahTema() {
    document.body.classList.toggle("dark-mode");
}