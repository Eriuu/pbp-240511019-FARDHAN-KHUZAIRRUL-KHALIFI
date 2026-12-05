# Praktikum React: To-Do List

Versi React dari proyek `lpk-3a` (HTML + JavaScript biasa), dengan tampilan neobrutalism bergaya dashboard (sidebar mint, kartu kuning dan pink, border tebal).
sama: tambah tugas, centang selesai, hapus, penghitung tugas belum selesai, data tersimpan di localStorage.

## Menjalankan
```bash
npm install
npm run dev
```

## Struktur
```
src/
├── main.jsx
├── App.jsx            (state global todos + useEffect localStorage)
├── index.css          (CSS neobrutalism gaya dashboard)
└── components/
    ├── Sidebar.jsx
    ├── TodoForm.jsx   (state lokal input)
    ├── TodoStats.jsx
    ├── TodoList.jsx
    └── TodoItem.jsx
```

## Pemetaan rubrik
| Kriteria | Di mana |
|---|---|
| Struktur komponen (min. 4) | 5 komponen di `src/components/` |
| Props | `App` -> `TodoList` -> `TodoItem` (`todos`, `todo`, `onToggle`, `onHapus`); `App` -> `TodoStats` (`belumSelesai`); `TodoForm` -> `App` lewat `onTambah` |
| useState | Lokal: `teks` di `TodoForm`. Global: `todos` di `App` |
| useEffect + localStorage | `App.jsx`: baca saat awal, simpan saat `todos` berubah |
| UI & kualitas kode | CSS neobrutalism gaya dashboard, tanpa error console |

**Luaran:** LKP 3B: Konversi To-Do List ke React (komponen, useState, useEffect)
