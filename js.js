// NO.1
let nilai = 70;

if (nilai >= 85) {
    console.log("Predikat: A");
} else if (nilai >= 75) {
    console.log("Predikat: B");
} else if (nilai >= 65) {
    console.log("Predikat: C");
} else if (nilai >= 50) {
    console.log("Predikat: D");
} else {
    console.log("Predikat: E");
}

// NO.2
let siswa = ["Aidan", "Galang", "Daffa", "Rijal"];

for (let nama of siswa) {
  console.log(nama);
}

// NO.3
let menu = 1;

switch (menu) {
  case 1:
    console.log("Menu 1: Lihat Data");
    break;
  case 2:
    console.log("Menu 2: Tambah Data");
    break;
  case 3:
    console.log("Menu 3: Edit Data");
    break;
  case 4:
    console.log("Menu 4: Hapus Data");
    break;
  default:
    console.log("Menu tidak tersedia");
}