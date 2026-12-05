# LPK 4B: RESTful API Express.js + MongoDB Atlas

Pengembangan LPK 4A: data Item kini disimpan permanen di MongoDB Atlas lewat Mongoose.

## Struktur
```
lpk-4b/
├── .env            (rahasia, TIDAK di-commit)
├── .env.example    (contoh isi .env)
├── .gitignore
├── package.json
├── server.js       (entry point + koneksi database)
├── models/Item.js  (Schema Mongoose)
└── routes/items.js (rute CRUD)
```

## Menyiapkan MongoDB Atlas
1. Buat cluster gratis (M0) di https://cloud.mongodb.com.
2. **Database Access**: buat user database (catat username dan password).
3. **Network Access**: tambahkan IP Anda (atau `0.0.0.0/0` untuk praktikum).
4. **Connect > Drivers**: salin connection string.
5. Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` (ganti `<username>` dan `<password>`; password yang mengandung karakter khusus harus di-URL-encode).

## Menjalankan
```bash
npm install
npm run dev
```
Jika berhasil, terminal menampilkan `MongoDB terhubung`.

## Endpoint
Prefix `/api/items`, field: `nama` (wajib), `harga` (wajib, minimal 0), `kategori` (default `"umum"`), plus `createdAt` dan `updatedAt` otomatis.

| Method | Endpoint | Sukses | Gagal |
|---|---|---|---|
| GET | `/api/items` | 200 | 500 |
| GET | `/api/items/:id` | 200 | 404 (tidak ada), 400 (ID tidak valid) |
| POST | `/api/items` | 201 | 400 (validasi gagal) |
| PUT | `/api/items/:id` | 200 | 404, 400 |
| DELETE | `/api/items/:id` | 200 | 404, 400 |

## Contoh cURL
```bash
curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" \
     -d '{"nama":"Keyboard","harga":350000,"kategori":"aksesoris"}'
curl http://localhost:3000/api/items
```

## Keamanan
`.env` berisi kredensial database dan sudah diabaikan lewat `.gitignore`. Jangan pernah meng-commit file tersebut.

**Luaran:** LKP 4B: REST API terintegrasi MongoDB Atlas dan Mongoose
