// =======================================================
// 1. INISIALISASI VARIABEL & KONSTANTA (TANPA IF/ELSE)
// =======================================================
const BIAYA_ADMIN = 1000;
const PERSEN_DISKON = 5 / 100;

let namaMentah = document.getElementById("in-nama").value;
let kelasPelanggan = document.getElementById("in-kelas").value;
let nomorUrut = document.getElementById("in-kode").value;
let jenisVoucher = document.getElementById("in-voucher").value;

// Konversi input teks ke tipe data number
let hargaVoucher = Number(document.getElementById("in-harga").value);
let jumlahVoucher = Number(document.getElementById("in-jumlah").value);
let uangPembayaran = Number(document.getElementById("in-bayar").value);

// Manipulasi String
let namaBersih = namaMentah.trim();
let namaKapital = namaBersih.toUpperCase();
let jumlahKarakter = namaBersih.length;
let voucherHurufKecil = jenisVoucher.toLowerCase();
let kodeTransaksi = "SV-" + nomorUrut + "-" + kelasPelanggan.trim().toUpperCase();

// Operasi Aritmatika
let subtotal = hargaVoucher * jumlahVoucher;
let diskon = subtotal * PERSEN_DISKON;
let totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
let uangKembalian = uangPembayaran - totalPembayaran;

// Tampilkan Output Awal ke Struk HTML
document.getElementById("out-kode").textContent = kodeTransaksi;
document.getElementById("out-nama").textContent = namaKapital;
document.getElementById("out-panjang").textContent = jumlahKarakter + " huruf";
document.getElementById("out-kelas").textContent = kelasPelanggan;
document.getElementById("out-voucher").textContent = voucherHurufKecil;
document.getElementById("out-rincian").textContent = "Rp" + hargaVoucher + " x " + jumlahVoucher;
document.getElementById("out-subtotal").textContent = "Rp" + subtotal;
document.getElementById("out-diskon").textContent = "- Rp" + diskon;
document.getElementById("out-admin").textContent = "Rp" + BIAYA_ADMIN;
document.getElementById("out-total").textContent = "Rp" + totalPembayaran;
document.getElementById("out-bayar").textContent = "Rp" + uangPembayaran;
document.getElementById("out-kembalian").textContent = "Rp" + uangKembalian;

// Laporan Console & Pengecekan typeof
let laporanConsole = 
`=== STRUK TRANSAKSI SMART VOUCHER ===
Kode Transaksi   : ${kodeTransaksi}
Nama Pelanggan   : ${namaKapital} (${jumlahKarakter} karakter)
Kelas            : ${kelasPelanggan}
Jenis Voucher    : ${voucherHurufKecil}
Harga Satuan     : Rp${hargaVoucher}
Jumlah Beli      : ${jumlahVoucher}
-------------------------------------
Subtotal         : Rp${subtotal}
Diskon (5%)      : Rp${diskon}
Biaya Admin      : Rp${BIAYA_ADMIN}
Total Pembayaran : Rp${totalPembayaran}
Uang Pembayaran  : Rp${uangPembayaran}
Uang Kembalian   : Rp${uangKembalian}
=====================================
[typeof] namaKapital: ${typeof namaKapital} | harga: ${typeof hargaVoucher} | qty: ${typeof jumlahVoucher}`;

console.log(laporanConsole);
document.getElementById("console-output").textContent = laporanConsole;


// =======================================================
// 2. AKSI TOMBOL PROSES TRANSAKSI
// =======================================================
document.getElementById("btn-proses").onclick = () => {
    namaMentah = document.getElementById("in-nama").value;
    kelasPelanggan = document.getElementById("in-kelas").value;
    nomorUrut = document.getElementById("in-kode").value;
    jenisVoucher = document.getElementById("in-voucher").value;

    hargaVoucher = Number(document.getElementById("in-harga").value);
    jumlahVoucher = Number(document.getElementById("in-jumlah").value);
    uangPembayaran = Number(document.getElementById("in-bayar").value);

    namaBersih = namaMentah.trim();
    namaKapital = namaBersih.toUpperCase();
    jumlahKarakter = namaBersih.length;
    voucherHurufKecil = jenisVoucher.toLowerCase();
    kodeTransaksi = "SV-" + nomorUrut + "-" + kelasPelanggan.trim().toUpperCase();

    subtotal = hargaVoucher * jumlahVoucher;
    diskon = subtotal * PERSEN_DISKON;
    totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
    uangKembalian = uangPembayaran - totalPembayaran;

    document.getElementById("out-kode").textContent = kodeTransaksi;
    document.getElementById("out-nama").textContent = namaKapital;
    document.getElementById("out-panjang").textContent = jumlahKarakter + " huruf";
    document.getElementById("out-kelas").textContent = kelasPelanggan;
    document.getElementById("out-voucher").textContent = voucherHurufKecil;
    document.getElementById("out-rincian").textContent = "Rp" + hargaVoucher + " x " + jumlahVoucher;
    document.getElementById("out-subtotal").textContent = "Rp" + subtotal;
    document.getElementById("out-diskon").textContent = "- Rp" + diskon;
    document.getElementById("out-admin").textContent = "Rp" + BIAYA_ADMIN;
    document.getElementById("out-total").textContent = "Rp" + totalPembayaran;
    document.getElementById("out-bayar").textContent = "Rp" + uangPembayaran;
    document.getElementById("out-kembalian").textContent = "Rp" + uangKembalian;

    laporanConsole = 
`=== STRUK TRANSAKSI SMART VOUCHER ===
Kode Transaksi   : ${kodeTransaksi}
Nama Pelanggan   : ${namaKapital} (${jumlahKarakter} karakter)
Kelas            : ${kelasPelanggan}
Jenis Voucher    : ${voucherHurufKecil}
Harga Satuan     : Rp${hargaVoucher}
Jumlah Beli      : ${jumlahVoucher}
-------------------------------------
Subtotal         : Rp${subtotal}
Diskon (5%)      : Rp${diskon}
Biaya Admin      : Rp${BIAYA_ADMIN}
Total Pembayaran : Rp${totalPembayaran}
Uang Pembayaran  : Rp${uangPembayaran}
Uang Kembalian   : Rp${uangKembalian}
=====================================
[typeof] namaKapital: ${typeof namaKapital} | harga: ${typeof hargaVoucher} | qty: ${typeof jumlahVoucher}`;

    console.log(laporanConsole);
    document.getElementById("console-output").textContent = laporanConsole;
};


// =======================================================
// 3. INTERAKSI KARTU PAKET VOUCHER & UANG CEPAT
// =======================================================
document.getElementById("pkg-1jam").onclick = () => {
    document.getElementById("in-voucher").value = "Voucher 1 Jam";
    document.getElementById("in-harga").value = 2000;
    document.querySelector(".voucher-card.active").classList.remove("active");
    document.getElementById("pkg-1jam").classList.add("active");
    document.getElementById("btn-proses").click();
};

document.getElementById("pkg-3jam").onclick = () => {
    document.getElementById("in-voucher").value = "Voucher 3 Jam";
    document.getElementById("in-harga").value = 5000;
    document.querySelector(".voucher-card.active").classList.remove("active");
    document.getElementById("pkg-3jam").classList.add("active");
    document.getElementById("btn-proses").click();
};

document.getElementById("pkg-1hari").onclick = () => {
    document.getElementById("in-voucher").value = "Voucher 1 Hari";
    document.getElementById("in-harga").value = 10000;
    document.querySelector(".voucher-card.active").classList.remove("active");
    document.getElementById("pkg-1hari").classList.add("active");
    document.getElementById("btn-proses").click();
};

document.getElementById("pkg-7hari").onclick = () => {
    document.getElementById("in-voucher").value = "Voucher 7 Hari";
    document.getElementById("in-harga").value = 25000;
    document.querySelector(".voucher-card.active").classList.remove("active");
    document.getElementById("pkg-7hari").classList.add("active");
    document.getElementById("btn-proses").click();
};

document.getElementById("pkg-30hari").onclick = () => {
    document.getElementById("in-voucher").value = "Voucher 30 Hari";
    document.getElementById("in-harga").value = 75000;
    document.querySelector(".voucher-card.active").classList.remove("active");
    document.getElementById("pkg-30hari").classList.add("active");
    document.getElementById("btn-proses").click();
};

// Tombol Nominal Uang Cepat
document.getElementById("cash-20").onclick = () => { document.getElementById("in-bayar").value = 20000; document.getElementById("btn-proses").click(); };
document.getElementById("cash-50").onclick = () => { document.getElementById("in-bayar").value = 50000; document.getElementById("btn-proses").click(); };
document.getElementById("cash-100").onclick = () => { document.getElementById("in-bayar").value = 100000; document.getElementById("btn-proses").click(); };

// Tombol Uji Cepat 4 Kasus (A, B, C, D)
document.getElementById("btn-kasus-a").onclick = () => {
    document.getElementById("in-kode").value = "001";
    document.getElementById("in-jumlah").value = 5;
    document.getElementById("in-bayar").value = 20000;
    document.getElementById("pkg-1jam").click();
};

document.getElementById("btn-kasus-b").onclick = () => {
    document.getElementById("in-kode").value = "002";
    document.getElementById("in-jumlah").value = 3;
    document.getElementById("in-bayar").value = 50000;
    document.getElementById("pkg-1hari").click();
};

document.getElementById("btn-kasus-c").onclick = () => {
    document.getElementById("in-kode").value = "003";
    document.getElementById("in-jumlah").value = 2;
    document.getElementById("in-bayar").value = 60000;
    document.getElementById("pkg-7hari").click();
};

document.getElementById("btn-kasus-d").onclick = () => {
    document.getElementById("in-kode").value = "004";
    document.getElementById("in-jumlah").value = 1;
    document.getElementById("in-bayar").value = 100000;
    document.getElementById("pkg-30hari").click();
};

// Navigasi Menu Sidebar & Print Struk
document.getElementById("nav-kasir").onclick = () => {
    document.getElementById("view-kasir").classList.remove("hidden");
    document.getElementById("view-guide").classList.add("hidden");
    document.getElementById("nav-kasir").classList.add("active");
    document.getElementById("nav-guide").classList.remove("active");
};

document.getElementById("nav-guide").onclick = () => {
    document.getElementById("view-guide").classList.remove("hidden");
    document.getElementById("view-kasir").classList.add("hidden");
    document.getElementById("nav-guide").classList.add("active");
    document.getElementById("nav-kasir").classList.remove("active");
};

document.getElementById("btn-print").onclick = () => {
    window.print();
};