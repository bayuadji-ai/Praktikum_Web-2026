import { useState } from "react";

const DAFTAR_FILTER = ["Semua", "Aktif", "Selesai"];

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const [cari, setCari] = useState("");

  const jumlahSelesai = tasks.filter((task) => task.completed).length;

  const kata = cari.trim().toLowerCase();
  const tugasTampil = tasks.filter((task) => {
    if (kata && !task.title.toLowerCase().includes(kata)) return false;
    if (filter === "Aktif") return !task.completed;
    if (filter === "Selesai") return task.completed;
    return true;
  });

  return (
    <div className="kartu">
      <input
        className="input"
        type="search"
        placeholder="Cari tugas..."
        value={cari}
        onChange={(e) => setCari(e.target.value)}
        style={{ width: "100%", marginBottom: "12px" }}
      />

      <div className="baris">
        {DAFTAR_FILTER.map((nama) => (
          <button
            key={nama}
            type="button"
            className={`tombol tombol-filter${filter === nama ? " aktif" : ""}`}
            onClick={() => setFilter(nama)}
          >
            {nama}
          </button>
        ))}
      </div>

      <p>
        {jumlahSelesai} dari {tasks.length} tugas selesai
      </p>

      {tugasTampil.length === 0 ? (
        <p className="kosong">Tidak ada tugas pada kategori ini.</p>
      ) : (
        <ul className="daftar-tugas">
          {tugasTampil.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Tandai selesai: ${task.title}`}
              />
              <span
                className={`judul-tugas${task.completed ? " selesai" : ""}`}
              >
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
              <button
                type="button"
                className="tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
