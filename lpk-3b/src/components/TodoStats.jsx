export default function TodoStats({ belumSelesai, total }) {
  return (
    <section className="kartu kartu-pink stats" aria-live="polite">
      <p className="angka">{belumSelesai}</p>
      <p className="label">tugas belum selesai</p>
      <p className="kecil">dari {total} tugas</p>
    </section>
  );
}
