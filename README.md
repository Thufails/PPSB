# Website Pondok Peradaban Sukses Berkah

Website publik PPSB untuk memperkenalkan lembaga dan program, menyajikan informasi penerimaan santri baru, serta mengarahkan calon santri dan wali ke kanal pendaftaran.

Website menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework atau proses build.

## Halaman publik

- [Beranda PPSB](https://pondoksbc.com/) — profil, program pembinaan, persyaratan, fasilitas, FAQ, dan kontak.
- `program.html` — halaman lokal baru untuk enam bidang pembelajaran; belum dipublikasikan ke production.
- [Informasi PMB](https://pondoksbc.com/pmb.html) — informasi penerimaan, tujuh tahap pendaftaran, persyaratan, dan jalur pendaftaran.
- [Formulir pendaftaran](https://pondoksbc.com/pendaftaran.html) — formulir multi-step calon santri.

Alamat produksi menggunakan domain `pondoksbc.com`. Halaman Program, PMB, dan formulir menggunakan tautan HTML statis dengan ekstensi `.html`.

Navbar berisi Home, Profil, Program, Kurikulum, Kontak, dan tombol gold **Daftar Sekarang** menuju PMB. Halaman Profil, Kurikulum, dan Kontak belum termasuk dalam implementasi saat ini.

## Alur pengunjung

1. Tombol **Daftar Sekarang** di navbar beranda membuka halaman PMB di tab baru. Tombol hero **Kenali program** menuju bagian program di beranda.
2. Tombol hero PMB menggulir ke bagian formulir pada halaman yang sama.
3. Bagian formulir PMB menyediakan tautan Google Form resmi. Calon santri juga dapat mengisi lima data awal untuk membuka WhatsApp dengan pesan yang sudah disusun dari isian tersebut.
4. Halaman `pendaftaran.html` menyediakan formulir lima tahap terpisah dan tetap tersedia sebagai halaman mandiri; CTA PMB saat ini tidak mengarah langsung ke halaman tersebut.

## Beranda

Beranda memuat pengenalan PPSB, tahap pembinaan 24 bulan, peluang setelah pembinaan, persyaratan, beasiswa dan dukungan, fasilitas, FAQ, serta footer kontak. Enam bidang pembelajaran kini dibahas pada halaman Program terpisah. CTA kontak dan tombol WhatsApp mengarah ke kanal WhatsApp PPSB. Alamat footer membuka lokasi di Google Maps. CTA besar navy yang dahulu berada sebelum footer sudah dihapus; tombol WhatsApp mengambang tetap tersedia.

Navbar memiliki menu mobile, logo yang berganti sesuai keadaan scroll, serta tombol kembali ke atas melalui logo. FAQ menggunakan accordion. Tautan media sosial pada footer ditampilkan sebagai ikon Instagram dan Facebook.

## Halaman PMB

Halaman PMB memiliki bagian hero, keunggulan dan pengenalan PPSB, program, tahapan pembinaan, timeline pendaftaran tujuh tahap, dua kartu persyaratan, formulir, CTA penutup, dan footer.

Bagian formulir menautkan Google Form resmi yang diberikan oleh PPSB. Formulir data awal berisi nama lengkap, usia, asal kota, email, dan nomor WhatsApp. Setelah kelima isian valid, tombol **Daftar Via WhatsApp** membuka nomor PPSB dengan template pesan yang diisi otomatis dari data tersebut. Jalur ini membuka percakapan WhatsApp; tidak mengirim data ke database website.

Konten biaya, jadwal, kuota, dan kebijakan penerimaan hanya boleh diperbarui setelah dikonfirmasi PPSB. Persyaratan yang ditampilkan mengikuti materi project dan tetap perlu dijaga agar selaras dengan kebijakan terbaru.

## Halaman Program

Halaman Program mengembangkan enam bidang pembelajaran—Diniyah, Manajerial, Bisnis, Multimedia, Leadership, dan Komunikasi—dengan nomor urut besar dan layout editorial vertikal. Deskripsi ringkas yang sudah ada dipertahankan. Rincian tujuan pembelajaran, ruang lingkup, dan kompetensi ditandai menunggu materi resmi PPSB; tidak diisi dengan silabus atau klaim buatan.

## Formulir pendaftaran

Formulir pada halaman tersendiri terdiri dari lima tahap: data calon santri, orang tua/wali, riwayat pendidikan, unggah dokumen, dan review/konfirmasi. Pengguna dapat membuka tahapan mana pun tanpa menyelesaikan tahap sebelumnya; data isian tetap ada saat berpindah tahap. Validasi kelengkapan dilakukan menyeluruh ketika formulir dikirim.

Unggahan dibatasi 5 MB per file. File yang dipilih tidak disimpan ke `localStorage` dan hanya tersedia selama halaman terbuka. Pilihan wilayah menggunakan Emsifa API.

Pengiriman formulir online belum aktif. Endpoint Google Apps Script pada konfigurasi frontend masih kosong, sehingga halaman tidak mengklaim data sudah tersimpan atau pendaftaran berhasil. Endpoint dan proses penyimpanan harus dikonfirmasi serta dikonfigurasi sebelum pengiriman online diaktifkan.

## Preloader dan animasi

Preloader hanya ditampilkan pada kunjungan pertama ke beranda dalam satu sesi tab. Preloader menunggu minimal 1.500 ms dan event `window.load`, lalu menghilang dengan fade-out sekitar 450 ms. Penanda sesi mencegah preloader muncul lagi ketika pengunjung kembali ke beranda. PMB dan halaman formulir tidak menampilkan preloader.

Animasi entrance dan reveal dibuat ringan serta menghormati preferensi `prefers-reduced-motion`.

## SEO dasar

Halaman publik menyediakan judul dan deskripsi; beranda, Program, dan PMB juga memiliki metadata Open Graph. File lokal [sitemap.xml](sitemap.xml) disiapkan dengan URL beranda, Program, PMB, serta formulir pendaftaran. Perubahan halaman Program ini belum dipublikasikan ke production; setelah deployment, sitemap production perlu diperbarui dan dapat dikirim ulang melalui Google Search Console.

## Menjalankan secara lokal

Jalankan server statis dari direktori project:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000/` di browser. API wilayah dan tautan layanan eksternal memerlukan koneksi internet.

## Teknologi dan layanan eksternal

- HTML5, CSS3, dan Vanilla JavaScript.
- Font DM Sans dan Manrope dengan fallback sans-serif.
- Emsifa API Wilayah Indonesia untuk pilihan wilayah pada formulir.
- Google Form resmi untuk jalur pendaftaran dari halaman PMB.
- WhatsApp PPSB untuk kontak dan pesan awal dari formulir PMB.
- Google Apps Script direncanakan sebagai endpoint pengiriman formulir multi-step, tetapi belum dikonfigurasi.

## Catatan konten

README dan source code mencatat perilaku website saat ini, bukan pengesahan kebijakan penerimaan. Informasi program, persyaratan, periode, biaya, kuota, dan kontak harus mengikuti konfirmasi terbaru dari PPSB.
