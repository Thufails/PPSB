# Website Pondok Peradaban Sukses Berkah

Website publik PPSB untuk memperkenalkan lembaga, program pembinaan, kurikulum, informasi penerimaan santri baru, serta kanal kontak dan pendaftaran.

Project menggunakan HTML, CSS, dan Vanilla JavaScript sebagai situs statis tanpa framework atau proses build. Dokumen kebutuhan produk tersedia di [PRD Projek Website PPSB](PRD%20Projek%20Website%20PPSB.docx).

## Halaman

- `index.html` — beranda dengan pengenalan PPSB, tahapan pembinaan 24 bulan, profil pembina, peluang setelah pembinaan, dukungan beasiswa, fasilitas, FAQ, kontak, dan footer.
- `program.html` — enam program pembelajaran dalam card responsif. Tombol **Lihat Penjelasan** membuka modal dinamis berisi penjelasan, materi, dan hasil program.
- `kurikulum.html` — empat pilar kurikulum PPSB: Baitullah, Baitut Tarbiyah, Baitul Mal, dan Baitul Muamalah.
- `kontak.html` — alamat, WhatsApp, media sosial resmi, dan peta lokasi PPSB.
- `profile.html` — visi, visi akhirat, dan misi empat pilar PPSB.
- `pmb.html` — informasi penerimaan santri baru, tahapan pembinaan, persyaratan, formulir awal, Google Form resmi, dan jalur pertanyaan melalui WhatsApp.
- `pendaftaran.html` — formulir multi-step calon santri, orang tua/wali, pendidikan, dokumen, dan review.

Navbar menautkan ke `profile.html` untuk halaman Profil PPSB.

## Interaksi utama

- Navbar responsif dengan menu mobile, pergantian logo/warna saat scroll, dan navigasi antarhalaman.
- Sistem page transition bersama untuk navigasi internal, dengan dukungan `prefers-reduced-motion`.
- Preloader hanya muncul pada kunjungan pertama ke beranda dalam satu sesi tab; menunggu `window.load` dan minimum 1.500 ms sebelum fade-out.
- Animasi Hero beranda, termasuk efek typing headline, dikelola terpisah dan tidak diubah oleh animasi halaman lain.
- Halaman Program memakai satu sumber data JavaScript untuk enam ringkasan card dan isi modal. Modal mendukung tombol X, klik overlay, Escape, focus handling, dan pemulihan scroll.
- Halaman PMB menyediakan Google Form resmi dan formulir data awal yang dapat membuka pesan WhatsApp PPSB setelah isian divalidasi. Jalur WhatsApp membuka percakapan, bukan menyimpan data ke database website.
- Formulir `pendaftaran.html` memiliki lima tahap, validasi akhir, unggah dokumen maksimal 5 MB per berkas, dan pilihan wilayah melalui Emsifa API. File unggahan tidak disimpan ke `localStorage`.
- Endpoint Google Apps Script untuk pengiriman formulir multi-step belum dikonfigurasi. Formulir tersebut belum dapat mengirim dan menyimpan data secara online.

## Kontak dan layanan eksternal

- Domain utama: `pondoksbc.com`.
- WhatsApp PPSB: `https://wa.me/6285895207715`.
- Media sosial: Instagram dan Facebook PPSB yang dicantumkan pada halaman Kontak dan footer.
- Lokasi: Google Maps menggunakan tautan lokasi yang sudah disediakan project.
- Wilayah formulir: Emsifa API Wilayah Indonesia.
- Formulir PMB: Google Form resmi PPSB.

## SEO dan publikasi

Halaman memiliki metadata title dan description; beberapa halaman juga memiliki metadata Open Graph. `sitemap.xml` saat ini memuat beranda, Program, PMB, dan formulir pendaftaran. Tambahkan halaman lain ke sitemap ketika halaman tersebut sudah dipublikasikan dan dapat diakses pada domain produksi.

Status perubahan lokal dan status deployment harus diperiksa terpisah. Perubahan pada source project tidak berarti otomatis sudah dipublikasikan. Google Analytics dan Search Console hanya boleh dianggap aktif setelah konfigurasi akun/tag diverifikasi.

## Struktur project

```text
assets/images/       Logo, favicon, foto fasilitas, program, dan pilar kurikulum
assets/references/   Materi referensi visual
css/                 Styling global dan khusus halaman
js/                  Interaksi global dan khusus halaman
index.html           Beranda PPSB
program.html         Katalog enam program dan modal detail
kurikulum.html       Empat pilar kurikulum
kontak.html          Kontak dan lokasi
profile.html         Visi dan misi PPSB
pmb.html             Informasi penerimaan
pendaftaran.html     Formulir multi-step
sitemap.xml          URL untuk mesin pencari
README.md            Panduan teknis dan status project
PRD Projek Website PPSB.docx  Kebutuhan produk seluruh website
```

File bersama utama mencakup `css/style.css`, `css/responsive.css`, `css/page-transition.css`, `js/main.js`, dan `js/page-transition.js`. Preloader memakai `css/preloader.css` dan `js/preloader.js`; halaman lain memiliki aset CSS/JS khusus. PRD mencantumkan alur pengunjung dari beranda ke Program, Kurikulum, Kontak, PMB, dan formulir pendaftaran.

## Menjalankan secara lokal

Jalankan server statis dari direktori project:

```bash
python -m http.server 8000
```

Kemudian buka [http://localhost:8000/](http://localhost:8000/) di browser. API wilayah dan tautan layanan eksternal memerlukan koneksi internet.

## Catatan konten dan kebijakan

README ini mencatat struktur serta perilaku implementasi yang tersedia, bukan pengesahan kebijakan penerimaan. Informasi program, persyaratan, periode, biaya, kuota, seleksi, dan klaim beasiswa harus mengikuti konfirmasi PPSB terbaru. Status pengiriman formulir harus dilaporkan sesuai kondisi endpoint yang benar-benar aktif.




