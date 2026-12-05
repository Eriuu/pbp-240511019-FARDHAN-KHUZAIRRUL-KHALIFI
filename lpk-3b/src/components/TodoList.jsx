import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, onToggle, onHapus }) {
  if (todos.length === 0) {
    return (
      <ul className="daftar">
        <li className="kosong">
          <span className="teks">Belum ada tugas. Tambahkan!</span>
        </li>
      </ul>
    );
  }

  return (
    <ul className="daftar">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onHapus={onHapus}
        />
      ))}
    </ul>
  );
}
