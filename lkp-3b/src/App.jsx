import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import TodoForm from "./components/TodoForm.jsx";
import TodoStats from "./components/TodoStats.jsx";
import TodoList from "./components/TodoList.jsx";

const KUNCI = "todos";

// Membaca data awal dari localStorage (aman jika data rusak)
function bacaTodos() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function App() {
  // State global aplikasi: dimiliki App, dibagikan ke anak lewat props
  const [todos, setTodos] = useState(bacaTodos);

  // useEffect: simpan ke localStorage setiap kali todos berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(todos));
  }, [todos]);

  const tambahTodo = (teks) => {
    setTodos((lama) => [...lama, { id: Date.now(), teks, selesai: false }]);
  };

  const hapusTodo = (id) => {
    setTodos((lama) => lama.filter((t) => t.id !== id));
  };

  const toggleSelesai = (id) => {
    setTodos((lama) =>
      lama.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t))
    );
  };

  const belumSelesai = todos.filter((t) => !t.selesai).length;

  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <h1>Daftar Tugas</h1>
        <div className="atas">
          <TodoForm onTambah={tambahTodo} />
          <TodoStats belumSelesai={belumSelesai} total={todos.length} />
        </div>
        <TodoList todos={todos} onToggle={toggleSelesai} onHapus={hapusTodo} />
      </main>
    </div>
  );
}
