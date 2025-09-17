const prompt = require ('prompt-sync')();

const luasLingkaran = function (r) {
    return 3.14 * r * r;
}

let r = prompt ('masukan jari-jari:');
let luas = luasLingkaran(r);
console.log(`luas lingkaran dengan jari-jari ${r} adalah ${luas}`);