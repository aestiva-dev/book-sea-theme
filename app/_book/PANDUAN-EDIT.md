# Panduan Mengubah Isi Buku

Semua isi yang biasanya ingin diganti berada di satu file:

`app/_book/content.json`

## Mengubah tulisan

1. Buka `content.json`.
2. Cari halaman yang ingin diubah, misalnya `"page3"`.
3. Ganti tulisan di sebelah kanan tanda titik dua.
4. Pertahankan tanda kutip dan koma yang sudah ada.

Contoh:

```json
"name": "Diana."
```

## Mengubah foto

1. Masukkan foto baru ke folder `public/images`.
2. Buka `content.json`.
3. Ganti nama file pada bagian `"image"`.

Contoh:

```json
"image": "/images/foto-baru.jpg"
```

Nama file sebaiknya tidak memakai spasi. Gunakan `foto-baru.jpg`, bukan
`foto baru.jpg`.

## Susunan halaman

- `page1`: sampul depan
- `page2`: catatan pembuka
- `page3`: sapaan
- `page4`: foto utama
- `page5`: daftar alasan
- `page6`: halaman interaktif dengan percikan cinta
- `page7`: kolase tiga foto
- `page8`: surat interaktif dan lembar kata mutiara
- `page9`: halaman harapan
- `page10`: foto penutup
- `selesai`: sampul belakang

Folder setiap halaman berada di `app/_book/pages`. File di dalam folder tersebut
mengatur bentuk dan dekorasinya. Orang yang hanya ingin mengganti isi tidak perlu
mengubah file-file itu.

## Memeriksa hasil

Jalankan:

```bash
npm run dev
```

Lalu buka alamat yang muncul di terminal.
