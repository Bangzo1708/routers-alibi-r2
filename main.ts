// The Router's Alibi — ronde 2
// Satu kalimat, suara router yang cemburu: ia memutus koneksi bukan karena
// rusak, melainkan karena merasa dikhianati. File ini hanya menulis kalimat
// itu ke entry.txt, tanpa tambahan apa pun.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kalimat pilihan (79 karakter, di bawah batas gate 140).
const LINE =
  "I saw you flirting with the coffee shop WiFi yesterday, so I ghosted you first.";

// Gate lokal: tolak sejak awal bila kalimat kosong, hanya spasi, atau
// melewati batas 140 karakter — persis seperti gate resmi.
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be empty or only whitespace");
}
if (LINE.length > 140) {
  throw new Error(`LINE is ${LINE.length} characters, over the 140 limit`);
}

// Tujuan output: argumen CLI dulu, lalu env, lalu default grader.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Buat folder tujuan hanya bila belum ada; jangan sentuh /output itu sendiri.
mkdirSync(outDir, { recursive: true });

// Tulis kalimat persis apa adanya — tanpa newline tambahan di akhir.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
