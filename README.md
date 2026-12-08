<p align="center">
  <img src="assets/images/logo-ppsb.jpg" alt="Logo Pondok Peradaban Sukses Berkah" width="150">
</p>

# Pondok Peradaban Sukses Berkah

### Tumbuh dalam ilmu. Siap untuk berkarya.

Landing page **Pondok Peradaban Sukses Berkah (PPSB)** untuk memperkenalkan program pembinaan, bidang pembelajaran, fasilitas, beasiswa, dan informasi penerimaan santri baru.

<p align="center">
  <strong>Program pembinaan 24 bulan</strong> &nbsp;·&nbsp;
  <strong>Beasiswa 100%</strong> &nbsp;·&nbsp;
  <strong>Tahun ajaran 2027/2028</strong>
</p>

---

## Tentang situs

Website ini menjadi ruang informasi bagi calon santri dan orang tua untuk mengenal perjalanan belajar dan pembinaan di PPSB. Pengunjung dapat menjelajahi program, melihat lingkungan PPSB, membaca jawaban atas pertanyaan umum, dan menemukan informasi pendaftaran.

Situs dibuat sebagai landing page publik yang ringan dan responsif, tanpa framework atau proses build.

## Isi halaman

| Bagian | Ringkasan |
| --- | --- |
| **Hero** | Pengenalan PPSB dan ringkasan program |
| **Tentang PPSB** | Pendekatan pembinaan dan tujuan program |
| **Program pembinaan** | Perjalanan 24 bulan dalam tiga tahap |
| **Bidang pembelajaran** | Diniyah, manajerial, bisnis, multimedia, leadership, dan komunikasi |
| **Peluang setelah pembinaan** | Peluang kontribusi setelah menyelesaikan program |
| **Persyaratan** | Persyaratan awal calon santri |
| **Benefit dan beasiswa** | Beasiswa penuh, asrama, konsumsi, dan program pembinaan |
| **Fasilitas** | Pusat kegiatan dan studi, asrama, serta lingkungan PPSB |
| **FAQ dan pendaftaran** | Jawaban umum dan akses ke formulir pendaftaran khusus |

### Halaman pendaftaran

`pendaftaran.html` menyediakan formulir calon santri dalam lima tahap: data diri, orang tua/wali, pendidikan, dokumen, dan review. Unggahan dibatasi 5 MB per file dan tidak disimpan di localStorage. Dropdown alamat menggunakan Emsifa API Wilayah Indonesia.

Integrasi Apps Script, Google Sheets, dan Google Drive masih menunggu URL deployment dan kontrak respons backend. Sebelum itu dikonfigurasi, formulir tidak mengklaim pendaftaran berhasil atau menyimpan data secara online.

### Tahapan program

1. **Bulan 01–06 · Foundation** — membangun fondasi pembinaan dan kebiasaan belajar.
2. **Bulan 07–14 · Specialization & Internship** — mengembangkan kompetensi dan pengalaman magang.
3. **Bulan 15–24 · Apprenticeship, Pengabdian & Assessment** — menjalani praktik, pengabdian, dan penilaian.

## Menjalankan secara lokal

Situs menggunakan HTML, CSS, dan JavaScript murni; tidak memerlukan instalasi dependensi.

1. Buka `index.html` langsung di browser, atau jalankan server lokal dari folder proyek:

   ```bash
   python -m http.server 8000
   ```

2. Buka `http://localhost:8000` di browser.

## Teknologi dan fitur

- **HTML5** untuk struktur halaman yang semantik dan mudah diakses.
- **CSS3** untuk design tokens, layout responsif, serta tampilan desktop dan mobile.
- **Vanilla JavaScript** untuk navigasi mobile, FAQ, animasi ringan, dan interaksi halaman.
- Navigasi anchor dengan scroll halus, tombol kembali ke atas, dan CTA pendaftaran.
- Dukungan `prefers-reduced-motion` untuk pengguna yang membatasi animasi.
- Font Manrope dan DM Sans dengan fallback sans-serif.

## Arah visual

Tampilan PPSB memadukan gaya editorial yang bersih dengan identitas institusi pendidikan.

| Token | Warna | Penggunaan |
| --- | --- | --- |
| Latar utama | `#F3F4F6` | Latar soft gray |
| Latar sekunder dan card | `#FFFFFF` | Permukaan konten |
| Navy | `#172B4D` | Identitas utama dan section gelap |
| Gold | `#C6A34A` | Aksen dan penekanan |
| Border | `#E1E4E8` | Garis pemisah dan tepi card |
| Teks | `#596273` | Teks isi |

## Struktur proyek

```text
PPSB/
├── assets/
│   └── images/          # Logo dan foto fasilitas
├── css/
│   ├── style.css        # Design system dan gaya utama
│   ├── responsive.css   # Penyesuaian landing page
│   └── registration.css # Tampilan halaman pendaftaran
├── js/
│   ├── main.js          # Navigasi dan interaksi landing page
│   └── registration.js  # Form multi-step dan validasi
├── index.html           # Landing page
├── pendaftaran.html     # Formulir pendaftaran
└── README.md
```

---

<p align="center"><strong>Pondok Peradaban Sukses Berkah</strong><br>Menumbuhkan ilmu, menyiapkan karya.</p>
