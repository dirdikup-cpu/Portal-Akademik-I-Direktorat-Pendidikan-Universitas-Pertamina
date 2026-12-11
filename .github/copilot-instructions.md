# Aturan Penulisan Kode & Konten Portal DPK

## Gaya Bahasa & Konten UI
- Tulis dalam Bahasa Indonesia baku yang lugas, ramah, dan langsung ke inti prosedur.
- Hindari kalimat pembuka klise (seperti "Selamat datang di...", "Kami berkomitmen untuk...", "Penting untuk dicatat bahwa...").
- Gunakan angka, tanggal, durasi SLA, dan syarat dokumen yang spesifik sesuai ketentuan resmi DPK (misalnya: maks. 15 hari kerja, meterai Rp10.000 fisik/basah, penyimpanan maks. 2 tahun).
- Jangan menambah klaim atau janji layanan di luar ketentuan resmi.

## Aturan Kode Frontend & Worker
- Pertahankan vanilla HTML, CSS, dan JavaScript yang ringan tanpa menambah library/framework eksternal yang tidak diperlukan.
- Jaga agar setiap perubahan tetap fokus pada kebutuhan spesifik; jangan menulis ulang seluruh file atau mengubah ID elemen DOM yang sudah terhubung dengan `script.js`.
- Pastikan setiap pemanggilan elemen DOM memiliki pengecekan keberadaan elemen (`null-check`) dan penanganan error yang jelas.
