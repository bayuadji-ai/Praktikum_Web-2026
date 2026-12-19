import { useState } from "react";

const BATAS_JUDUL = 60;
const DAFTAR_PRIORITAS = ["Rendah", "Sedang", "Tinggi"];

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Sedang");

  const judulBersih = title.trim();
  const kosong = judulBersih.length === 0;
  const terlaluPanjang = title.length > BATAS_JUDUL;
  const tidakValid = kosong || terlaluPanjang;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;

    const newTask = {
      id: Date.now(),
      title: judulBersih,
      priority,
      completed: false,
    };

    onAddTask(newTask);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Judul tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Judul tugas"
        />
        <select
          className="select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Prioritas"
        >
          {DAFTAR_PRIORITAS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">
          Judul maksimal {BATAS_JUDUL} karakter (sekarang {title.length}).
        </p>
      )}
    </form>
  );
}

export default TaskForm;
