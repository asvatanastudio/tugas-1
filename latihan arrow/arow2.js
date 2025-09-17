const prompt = require('prompt-sync')();

let angka1 = Number(prompt('masukan angka pertama: '));
let angka2 = Number(prompt('masukan angka kedua: '));
const operasi = (a, b, operator) => {
  switch(operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return a / b;
    default:
      return null;
  }
};

function tampilkanMenu() {
  console.log('=== masukan fungsi ===');
  console.log('1. + (Tambah)');
  console.log('2. - (Kurang)');
  console.log('3. * (Kali)');
  console.log('4. / (Bagi)');
  console.log('5. Keluar');
}

let pilihan;
do {
  tampilkanMenu();
  pilihan = prompt('Pilih menu (1-5): ');

  let operator;
  switch(pilihan) {
    case '1':
      operator = '+';
      break;
    case '2':
      operator = '-';
      break;
    case '3':
      operator = '*';
      break;
    case '4':
      operator = '/';
      break;
    case '5':
      console.log('Keluar dari program');
      break;
    default:
      console.log('Pilihan tidak valid, coba lagi!');
      continue; // ulangi loop
  }

  if (pilihan === '5') break;

  let hasil = operasi(angka1, angka2, operator);
  console.log(`Hasil dari ${angka1} ${operator} ${angka2} = ${hasil}`);

} while(pilihan !== '5');
