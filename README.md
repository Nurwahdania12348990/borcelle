# Kedai Kopi Senja ☕

Website coffee shop sederhana: halaman menu + fitur tambah menu baru (tersimpan otomatis di browser lewat `localStorage`).

## Struktur file
```
coffee-shop/
├── index.html   -> halaman utama
├── style.css    -> tampilan/desain
├── script.js    -> logika menu (tambah, hapus, filter kategori)
└── README.md
```

Tidak butuh proses build apa pun — ini murni HTML/CSS/JS statis.

## Cara upload ke GitHub

1. Buat repository baru di https://github.com/new (misalnya nama `coffee-shop`), **jangan** centang "Add README" biar tidak bentrok.
2. Di komputer kamu, buka folder project ini lewat terminal, lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "Website coffee shop pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME-KAMU/coffee-shop.git
   git push -u origin main
   ```
   Ganti `USERNAME-KAMU` dengan username GitHub kamu.

## Cara hosting ke Vercel

1. Buka https://vercel.com/new
2. Pilih **Import Git Repository**, lalu pilih repo `coffee-shop` yang baru kamu push.
3. Di bagian **Framework Preset**, pilih **Other** (karena ini HTML statis biasa, bukan Next.js/React).
4. Biarkan **Build Command** dan **Output Directory** kosong/default.
5. Klik **Deploy**. Tunggu beberapa detik sampai selesai.
6. Setelah selesai, kamu akan dapat link seperti `https://coffee-shop-xxxx.vercel.app` — buka link itu untuk melihat website-nya langsung.

## Catatan tentang fitur "Tambah Menu"

Menu yang kamu tambahkan disimpan di `localStorage` browser masing-masing pengunjung. Artinya:
- Kalau **kamu** tambah menu di HP/laptop kamu, menu itu hanya tampil di browser kamu sendiri.
- Pengunjung lain yang buka link website tidak akan otomatis melihat menu tambahan itu, karena datanya tidak disimpan di server bersama.

Ini cocok untuk demo atau kasir yang selalu pakai perangkat yang sama. Kalau nanti kamu ingin menu yang ditambahkan **muncul untuk semua pengunjung** (butuh database), beri tahu saya — saya bisa bantu tingkatkan ke versi dengan penyimpanan online.
