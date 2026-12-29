## MINITASK CSS

1. membuat layouting untuk sebuah kalkulator.
2. gunakan grid untuk mengatur tata letaknya.
3. buatkan preview pada readme pada project yang dibuat.

## MINITASK jsLibrary

1. membuat program calculator dengan menggunakan jQuery.
2. tanpa menggunakan property dan method jsDOM.

## Tag HTML yang Dipakai

- `<!DOCTYPE html>` : Menandakan dokumen HTML5.
- `<html>` : Tag utama pembungkus halaman (`lang="en"`).
- `<head>` : Bagian informasi halaman.
- `<meta>` : Pengaturan karakter (`UTF-8`) dan layar responsif (`viewport`).
- `<link>` : Menghubungkan file CSS eksternal (`style/style.css`).
- `<title>` : Judul di tab browser (`CALCULATOR`).
- `<body>` : Isi utama halaman yang tampil.
- `<div class="container">` : Pembungkus utama agar kalkulator berada tepat di tengah layar.
- `<div class="calc">` : Bingkai utama kalkulator.
- `<div class="display">` : Area layar penampil angka (`0`).
- `<div class="keys">` : Wadah pembungkus seluruh tombol kalkulator.
- `<button type="button" class="btn">` : Tombol angka, fungsi (`AC`, `&#9003;`, `%`, `&plusmn;`, `.`), operator (`.opt` untuk `&divide;`, `&times;`, `-`, `+`), dan tombol sama dengan (`.equal` untuk `=`).

## Selektor & Properti CSS (`style/style.css`)

- `*` : Mengatur `box-sizing: border-box` serta mereset `margin` dan `padding`.
- `body` : Mengatur `font-family`, tinggi minimum layar (`min-height: 100vh`), latar belakang `#e2e4e8`, dan memposisikan kalkulator di tengah menggunakan `display: grid` dan `place-items: center`.
- `.container` : Mengatur lebar responsif (`width: 100%`, `max-width: 340px`) dan perataan tengah dengan `display: grid` serta `justify-items: center`.
- `.calc` : Membuat bingkai kalkulator berwarna `#eff1f3`, sudut membulat (`border-radius: 36px`), garis tepi (`border: 6px solid #f7f8fa`), tata letak `display: grid`, `gap: 24px`, dan efek bayangan neumorphism (`box-shadow` luar dan `inset`).
- `.display` : Mengatur tinggi layar angka (`min-height: 110px`), perataan angka ke kanan bawah/tengah (`display: grid`, `justify-content: end`, `align-items: center`), serta ukuran dan warna angka (`font-size: 50px`, `font-weight: 400`, `color: #333333`).
- `.keys` : Menyusun seluruh tombol menjadi 4 kolom sejajar dengan `display: grid`, `grid-template-columns: repeat(4, 1fr)`, dan jarak antar tombol `gap: 14px 12px`.
- `.btn` : Mengatur ukuran tombol (`height: 55px`), bentuk kapsul penuh (`border-radius: 1000px`), latar `#eff1f3`, teks di tengah (`display: grid`, `place-items: center`), dan efek bayangan lembut (`box-shadow`).
- `.opt` : Memberi warna biru (`#2b54c4`) pada teks tombol operator.
- `.equal` : Memberi latar biru (`#2b54c4`), teks putih, ukuran font `24px`, dan bayangan biru pada tombol sama dengan (`=`).
- `.btn:hover`, `.equal:hover` : Memberi efek sorotan warna `lightskyblue` dan teks putih saat kursor diarahkan ke tombol.

### Gambar Inspirasi

<p align="center">
  <img src="./images/calculator.jpg" alt="contoh calculator" width="200">
</p>

### Hasil Calculator

<p align="center">
  <img src="./images/hasil-calc.gif" alt="hasil calculator" width="250">
</p>

