const prompt = require('prompt-sync')();

// user input
const name =prompt("masukkan nama: ");
const age = prompt("masukkan umur: ");
const hobby = prompt("masukkan hobi: ");

let ktp;

if (age >= 18) {
    ktp = 'punya ktp';
} else {
    ktp = 'belum punya ktp';
}

console.log(`hi my name is ${name}. i'm ${age} years old! my hobby is ${hobby}! saya ${ktp}!`)