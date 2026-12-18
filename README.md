# Website Pondok Peradaban Sukses Berkah

Website publik PPSB untuk memperkenalkan lembaga, visi dan misi, program pembinaan, kurikulum, informasi penerimaan santri baru, serta kanal kontak dan pendaftaran.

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

## Halaman Profile — visi dan misi

`profile.html` menggunakan `css/profile.css` dan `js/profile.js`, serta navbar, footer, font, dan transisi bersama website. Hero navy menampilkan **Membangun Peradaban, Menumbuhkan Keberkahan.** dengan aksen emas pada frasa terakhir. Wrapping dan ukuran font responsif ditujukan untuk menjaga seluruh teks terbaca pada layar mobile 320–430px.

Section Visi berisi dua card dalam satu grid:

- **VISI:** STATEMEN — BERKONTRIBUSI DALAM MEMBANGUN PERADABAN SUKSES BERKAH; STATE — 114 KAWASAN SUKSES BERKAH. Isi memakai aksen hijau dan referensi `QS. AL-BAQARAH : 30` tanpa tambahan ayat atau tafsir.
- **VISI AKHIRAT:** “Masuk Surga Bersama Keluarga Besar Pondok Entrepreneur Utsman bin Affan, Bertetangga dengan Sahabat Perjuangan, Bertemu dengan Allah dan Rasulullah.”

Section Misi memakai background putih `#FFFFFF`, dengan heading **MEMBANGUN 4 PILAR PERADABAN DI 114 KAWASAN PERADABAN SUKSES BERKAH** dan empat card:

- **Baitullah:** Membangun dan memakmurkan masjid sebagai pusat peradaban sukses berkah.
- **Baitul Tarbiyah:** Rumah-rumah Quran dan pondok yang mencetak para penghafal Quran dan calon pemimpin umat.
- **Baitul Maal:** Unit amal sosial yang bisa berkontribusi kepada umat.
- **Baitul Muamalah:** Unit amal usaha yang sebagian hasilnya digunakan untuk kepentingan umat.

Ikon outline emas dibuat dengan inline SVG: masjid, buku terbuka, tangan dengan koin, dan toko. Grid Visi serta Misi menjadi satu kolom pada mobile. Card menggunakan reveal berbasis Intersection Observer, hover border emas pada perangkat pointer presisi, dan dukungan `prefers-reduced-motion`.

## Menu navbar aktif

`js/navigation.js` mencocokkan URL saat ini dengan tautan navbar dan menerapkan `aria-current="page"`. `css/navigation.css` mengatur warna gold dengan transisi 250ms; pada header putih setelah scroll digunakan gold yang lebih gelap untuk keterbacaan. Menu aktif tetap ditandai pada dropdown mobile dan tidak bergantung pada hover.

| URL | Menu aktif |
| --- | --- |
| `/` atau `index.html` | Home |
| `profile.html` | Profil |
| `program.html` | Program |
| `kurikulum.html` | Kurikulum |
| `kontak.html` | Kontak |

Tombol **Daftar Sekarang**, link download, link eksternal, dan anchor dalam halaman dikecualikan. PMB mempertahankan navbar anchor section; halaman pendaftaran tidak memiliki navbar utama. Aset navigasi bersama dimuat pada enam halaman yang memiliki navbar. Mekanisme ini tidak mengubah animasi entrance atau transisi halaman.

## Interaksi utama

- Navbar responsif dengan menu mobile, pergantian logo/warna saat scroll, dan navigasi antarhalaman.
- Menu halaman aktif mengikuti URL secara otomatis melalui atribut `aria-current="page"` dan styling bersama.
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

File bersama utama mencakup `css/style.css`, `css/responsive.css`, `css/page-transition.css`, `css/navigation.css`, `js/main.js`, `js/page-transition.js`, dan `js/navigation.js`. Preloader memakai `css/preloader.css` dan `js/preloader.js`. Profile menggunakan `css/profile.css` dan `js/profile.js`; halaman lain memiliki aset CSS/JS khusus.

Alur pengunjung: buka beranda → kenali visi dan misi melalui Profil → jelajahi Program dan Kurikulum → hubungi PPSB melalui Kontak atau lanjut ke PMB melalui Daftar Sekarang. Formulir multi-step tersedia pada `pendaftaran.html` dengan status pengiriman daring sebagaimana dijelaskan di atas. Pengunjung dapat masuk langsung ke halaman mana pun; menu aktif mengikuti halaman yang dibuka.

## Menjalankan secara lokal

Jalankan server statis dari direktori project:

```bash
python -m http.server 8000
```

Kemudian buka [http://localhost:8000/](http://localhost:8000/) di browser. API wilayah dan tautan layanan eksternal memerlukan koneksi internet.

## Catatan konten dan kebijakan

README ini mencatat struktur serta perilaku implementasi yang tersedia, bukan pengesahan kebijakan penerimaan. Informasi program, persyaratan, periode, biaya, kuota, seleksi, dan klaim beasiswa harus mengikuti konfirmasi PPSB terbaru. Status pengiriman formulir harus dilaporkan sesuai kondisi endpoint yang benar-benar aktif.




