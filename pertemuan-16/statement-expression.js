// ==========================================
// STATEMENT
// (Instruksi/perintah yang melakukan aksi tapi tidak menghasilkan nilai langsung)
// ==========================================

// Statement 1: Membuat/menginstansiasi variabel
const angka1 = 10;
let angka2 = 20;

// Statement 2: Menggunakan console.log() untuk menampilkan data
console.log("=== Hasil Evaluasi Expression ===");


// ==========================================
// EXPRESSION
// (Setiap potongan kode yang dapat dievaluasi menjadi suatu NILAI)
// ==========================================

// Expression 1: Aritmatika (Menghasilkan nilai number: 30)
const hasilTambah = angka1 + angka2;

// Expression 2: Perbandingan / Logika (Menghasilkan nilai boolean: false)
const apakahLebihBesar = angka1 > angka2;

// Expression 3: String Concatenation / Template Literals (Menghasilkan nilai string)
const salam = `Halo, angka pertama adalah ${angka1}`;

// Expression 4: Pemanggilan Fungsi / Math Object (Menghasilkan nilai number)
const angkaMaks = Math.max(angka1, angka2);

// Expression 5: Ternary Operator (Menghasilkan nilai string berdasarkan kondisi)
const kriteria = angka1 >= 18 ? "Dewasa" : "Remaja";


// Menampilkan hasil dari expression di atas (menggunakan statement console.log)
console.log("Hasil Tambah    :", hasilTambah);
console.log("Apakah Lebih Besar:", apakahLebihBesar);
console.log("Salam           :", salam);
console.log("Angka Maksimal  :", angkaMaks);
console.log("Kriteria        :", kriteria);