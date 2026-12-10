<p align="center">
  <img src="assets/images/logo-ppsb-transparent.png" alt="Logo Pondok Peradaban Sukses Berkah" width="170">
</p>

<h1 align="center">Pondok Peradaban Sukses Berkah</h1>

<p align="center">
  Website informasi PPSB untuk mengenal program pembinaan, penerimaan santri baru, dan proses pendaftaran.
</p>

<p align="center">
  <strong>HTML5</strong> &nbsp;·&nbsp;
  <strong>CSS3</strong> &nbsp;·&nbsp;
  <strong>Vanilla JavaScript</strong>
</p>

---

## Tentang proyek

Website PPSB terdiri dari tiga halaman publik yang saling terhubung. Beranda memperkenalkan lembaga dan programnya, halaman PMB merangkum informasi penerimaan, dan halaman pendaftaran menyediakan formulir multi-step.

Project menggunakan HTML, CSS, dan JavaScript murni. Tidak ada framework, proses build, atau dependensi frontend yang perlu dipasang.

## Halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | <code>index.html</code> | Pengenalan PPSB, program pembinaan, bidang pembelajaran, peluang, persyaratan, beasiswa, fasilitas, FAQ, dan CTA. |
| Penerimaan Santri Baru | <code>pmb.html</code> | Keunggulan PPSB, program, alur penerimaan tujuh tahap, persyaratan, formulir data awal, dan CTA. |
| Formulir pendaftaran | <code>pendaftaran.html</code> | Formulir calon santri lima tahap dengan validasi, unggah dokumen, review, dan konfirmasi. |

### Alur menuju pendaftaran

1. Pengunjung mengenal PPSB melalui beranda.
2. Tombol penerimaan mengarah ke halaman PMB.
3. Tombol pada hero PMB menuju section formulir di halaman yang sama.
4. Data awal dapat diteruskan melalui tombol WhatsApp dengan pesan yang disusun dari isian formulir.
5. Formulir lima tahap tersedia sebagai halaman terpisah untuk proses pendaftaran yang lebih lengkap.

## Fitur utama

### Beranda

- Hero fotografis dengan overlay dan transisi halus ke section berikutnya.
- Logo navbar berganti dari varian terang ke warna asli ketika halaman di-scroll.
- Navigasi responsif dan menu mobile.
- Bagian program pembinaan, enam bidang pembelajaran, peluang, persyaratan, benefit, dan fasilitas.
- Foto fasilitas PPSB, FAQ accordion, tombol kembali ke atas, dan tombol WhatsApp.

### Halaman PMB

- Informasi program pembinaan 24 bulan dalam tiga tahap.
- Ringkasan enam bidang pembelajaran.
- Timeline alur penerimaan dengan tujuh tahap.
- Persyaratan calon santri dan dokumen administrasi.
- Formulir awal dengan lima field: nama lengkap, usia, asal kota, email, dan WhatsApp.
- Tombol Google Form tetap nonaktif sampai tautan resmi tersedia.
- Tombol WhatsApp menyiapkan pesan berdasarkan informasi awal yang diisi.

### Formulir pendaftaran

Formulir terdiri dari:

1. Data diri calon santri.
2. Data orang tua atau wali.
3. Riwayat pendidikan.
4. Unggah dokumen.
5. Review dan konfirmasi.

Tahap dapat dibuka bebas tanpa menghapus data. Kelengkapan divalidasi saat pengguna mengirim formulir. File yang dipilih tetap tersedia selama halaman terbuka, tetapi tidak disimpan ke localStorage. Ukuran maksimal setiap file adalah 5 MB.

## Status integrasi formulir

Frontend formulir memiliki titik konfigurasi Google Apps Script di <code>js/registration.js</code>, pada objek <code>CONFIG.appsScriptEndpoint</code>. Nilainya masih kosong sampai URL deployment dan kontrak respons backend tersedia.

Selama endpoint belum dikonfigurasi, formulir tidak mengirim atau menyimpan data secara online dan tidak menampilkan status pendaftaran berhasil. Nomor registrasi dan status sukses hanya ditampilkan setelah backend mengembalikan respons yang valid.

Dropdown wilayah calon santri dan orang tua/wali menggunakan Emsifa API Wilayah Indonesia. Koneksi internet diperlukan untuk memuat daftar wilayah.

## Menjalankan secara lokal

Tidak perlu instalasi paket. Jalankan server statis dari direktori project:

<pre><code>python -m http.server 8000</code></pre>

Lalu buka <code>http://localhost:8000</code> di browser. Halaman yang tersedia:

- <code>/index.html</code>
- <code>/pmb.html</code>
- <code>/pendaftaran.html</code>

Server lokal disarankan agar pemuatan API wilayah dan navigasi antarhalaman berjalan dengan baik.

## Teknologi dan interaksi

- **HTML5** — struktur semantik dan elemen formulir.
- **CSS3** — design tokens, layout responsif, animasi, dan keadaan interaktif.
- **Vanilla JavaScript** — navigasi, FAQ, animasi, validasi, multi-step form, preview file, serta penyusunan pesan WhatsApp.
- **DM Sans dan Manrope** — tipografi halaman dengan fallback sans-serif.
- **Emsifa API Wilayah Indonesia** — dropdown wilayah bertingkat.
- **Google Apps Script** — titik integrasi backend yang menunggu konfigurasi.

Transisi halaman dan animasi menghormati preferensi <code>prefers-reduced-motion</code>.

## Identitas visual

Desain memakai gaya editorial institusional dengan warna PPSB:

| Token | Warna | Penggunaan |
| --- | --- | --- |
| Soft gray | <code>#F3F4F6</code> | Latar utama |
| Putih | <code>#FFFFFF</code> | Latar sekunder dan card |
| Navy | <code>#172B4D</code> | Identitas utama dan section gelap |
| Gold | <code>#C6A34A</code> | Aksen dan penekanan |
| Border | <code>#E1E4E8</code> | Garis pemisah dan tepi card |
| Teks isi | <code>#596273</code> | Deskripsi dan informasi |

Logo sumber tetap tersedia di <code>assets/images/logo-ppsb.jpg</code>. Varian PNG transparan dipakai pada halaman, sedangkan logo terang digunakan di atas permukaan navy dan foto gelap.

## Struktur proyek

<pre><code>PPSB/
├── assets/
│   ├── images/
│   │   ├── favicon-32.png
│   │   ├── favicon-48.png
│   │   ├── logo-ppsb.jpg
│   │   ├── logo-ppsb-transparent.png
│   │   ├── logo-ppsb-light.png
│   │   ├── fasilitas-pusat-kegiatan-studi.png
│   │   ├── fasilitas-asrama-pembinaan.jpg
│   │   └── fasilitas-lingkungan-asri.jpg
│   └── references/
│       └── flyer-ppsb.jpeg
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── pmb.css
│   ├── registration.css
│   └── page-transition.css
├── js/
│   ├── main.js
│   ├── pmb.js
│   ├── registration.js
│   └── page-transition.js
├── index.html
├── pmb.html
├── pendaftaran.html
├── PRD-Landing-Page-PPSB.docx
├── PRD_Halaman_PMB_PPSB.docx
├── PRD_Halaman_Pendaftaran_PPSB.docx
└── README.md</code></pre>

## Catatan pengembangan

- Perubahan halaman PMB berada di <code>pmb.html</code>, <code>css/pmb.css</code>, dan <code>js/pmb.js</code>.
- Gaya bersama dan landing page berada di <code>css/style.css</code> serta <code>css/responsive.css</code>.
- Formulir pendaftaran menggunakan <code>css/registration.css</code> dan <code>js/registration.js</code>.
- Jangan mengisi endpoint atau kebijakan penerimaan yang belum dikonfirmasi.
- Tautan Google Form PMB dapat diisi setelah URL resmi tersedia.

---

<p align="center">
  <strong>Pondok Peradaban Sukses Berkah</strong><br>
  Menumbuhkan ilmu, menyiapkan karya.
</p>
