// absenSiswa.js

const prompt = require('prompt-sync')();

// Data siswa akan disimpan dalam array
let dataSiswa = [];

// Fungsi untuk menampilkan menu
function tampilkanMenu() {
    console.log('\n=== MENU UTAMA ===');
    console.log('1. Tambah Data Siswa');
    console.log('2. Tampilkan Data Siswa');
    console.log('3. Hapus Data Siswa');
    console.log('4. Cari Data Siswa');
    console.log('5. Keluar');
}

// Fungsi untuk menambahkan data siswa
function tambahData() {
    const nama = prompt('Masukkan nama: ');
    const alamat = prompt('Masukkan alamat: ');
    const noHp = prompt('Masukkan nomor HP: ');

    dataSiswa.push({ nama, alamat, noHp });
    console.log('✅ Data siswa berhasil ditambahkan!');
}

// Fungsi untuk menampilkan data siswa
function tampilkanData() {
    console.log('\n=== DAFTAR SISWA ===');
    if (dataSiswa.length === 0) {
        console.log('⚠️  Tidak ada data siswa.');
        return;
    }

    dataSiswa.forEach((siswa, index) => {
        console.log(`${index + 1}. Nama: ${siswa.nama}, Alamat: ${siswa.alamat}, No HP: ${siswa.noHp}`);
    });
}

// Fungsi untuk menghapus data siswa
function hapusData() {
    tampilkanData();
    const index = parseInt(prompt('Masukkan nomor siswa yang ingin dihapus: ')) - 1;

    if (index >= 0 && index < dataSiswa.length) {
        const terhapus = dataSiswa.splice(index, 1);
        console.log(`🗑️  Data siswa "${terhapus[0].nama}" telah dihapus.`);
    } else {
        console.log('❌ Nomor tidak valid.');
    }
}

// Fungsi untuk mencari data siswa
function cariData() {
    const keyword = prompt('Masukkan kata kunci (nama/alamat/no HP): ').toLowerCase();
    const hasil = dataSiswa.filter(siswa =>
        siswa.nama.toLowerCase().includes(keyword) ||
        siswa.alamat.toLowerCase().includes(keyword) ||
        siswa.noHp.includes(keyword)
    );

    if (hasil.length > 0) {
        console.log('\n🔍 Hasil pencarian:');
        hasil.forEach((siswa, index) => {
            console.log(`${index + 1}. Nama: ${siswa.nama}, Alamat: ${siswa.alamat}, No HP: ${siswa.noHp}`);
        });
    } else {
        console.log('❌ Tidak ada data yang cocok.');
    }
}

// Fungsi utama untuk menjalankan program
function main() {
    let pilihan;

    do {
        tampilkanMenu();
        pilihan = prompt('Pilih menu (1-5): ');

        switch (pilihan) {
            case '1':
                tambahData();
                break;
            case '2':
                tampilkanData();
                break;
            case '3':
                hapusData();
                break;
            case '4':
                cariData();
                break;
            case '5':
                console.log('👋 Keluar dari program. Sampai jumpa!');
                break;
            default:
                console.log('❗ Pilihan tidak valid. Silakan coba lagi.');
        }

    } while (pilihan !== '5');
}

// Jalankan program
main();

