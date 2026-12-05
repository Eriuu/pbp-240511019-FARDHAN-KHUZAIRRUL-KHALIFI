# LPK 4A: RESTful API Express.js (In-Memory)

API CRUD untuk entitas **Item**. Data disimpan di array dalam memori, jadi kembali ke awal setiap server di-restart.

## Menjalankan
```bash
npm install
npm run dev      # dengan nodemon (auto-reload)
# atau: npm start
```
Server berjalan di `http://localhost:3000`.

## Endpoint

| Method | Endpoint | Body (JSON) | Respons sukses | Respons gagal |
|---|---|---|---|---|
| GET | `/api/items` | - | 200 | - |
| GET | `/api/items/:id` | - | 200 | 404 jika ID tidak ada |
| POST | `/api/items` | `{ "nama": "Keyboard", "harga": 350000 }` | 201 | 400 jika `nama`/`harga` kosong |
| PUT | `/api/items/:id` | `{ "nama": "...", "harga": ... }` (salah satu atau keduanya) | 200 | 404 jika ID tidak ada |
| DELETE | `/api/items/:id` | - | 200 | 404 jika ID tidak ada |

Format respons: `{ "sukses": true, "data": ... }` atau `{ "sukses": false, "pesan": "..." }`.

## Contoh cURL
```bash
curl http://localhost:3000/api/items
curl http://localhost:3000/api/items/1
curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" \
     -d '{"nama":"Keyboard","harga":350000}'
curl -X PUT http://localhost:3000/api/items/1 -H "Content-Type: application/json" \
     -d '{"harga":8500000}'
curl -X DELETE http://localhost:3000/api/items/2
```

## Skenario uji Postman
1. GET all, 2. GET by ID (valid, lalu ID `99` untuk 404), 3. POST (valid, lalu tanpa `nama` untuk 400), 4. PUT, 5. DELETE.

**Luaran:** LKP 4A: RESTful API CRUD in-memory dengan Express.js + pengujian Thunder Client
