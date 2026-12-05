import { useState } from "react";

export default function TodoForm({ onTambah }) {
  // State lokal: isi input hanya dipakai di komponen ini
  const [teks, setTeks] = useState("");

  const kirim = (e) => {
    e.preventDefault();
    if (!teks.trim()) return;
    onTambah(teks.trim());
    setTeks("");
  };

  return (
    <section className="kartu kartu-kuning">
      <h2>Tambah tugas</h2>
      <form onSubmit={kirim}>
        <input
          type="text"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Tulis tugas baru..."
          aria-label="Tugas baru"
          required
        />
        <button type="submit" className="btn-utama">Tambah</button>
      </form>
    </section>
  );
}
