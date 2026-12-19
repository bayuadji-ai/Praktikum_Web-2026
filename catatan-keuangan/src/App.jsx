import { useState, useEffect } from "react";
import "./App.css";
import TransaksiForm from "./components/TransaksiForm";
import TransaksiList from "./components/TransaksiList";
import Ringkasan from "./components/Ringkasan";

const KUNCI = "keuangan-mandiri-transaksi";

function App() {
  const [transaksi, setTransaksi] = useState(() => {
    const saved = localStorage.getItem(KUNCI);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(transaksi));
  }, [transaksi]);

  const handleAddTransaksi = (baru) => setTransaksi([...transaksi, baru]);
  const handleDeleteTransaksi = (id) =>
    setTransaksi(transaksi.filter((t) => t.id !== id));

  return (
    <div className="wadah">
      <header className="header-app">
<<<<<<< HEAD
        <h1>Buku Kas Mandiri</h1>
=======
        <h1>Catatan Keuangan Pribadi</h1>
>>>>>>> 9805cf6a9004301c7b5c4d2611c599ec98af733b
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>

      <Ringkasan transaksi={transaksi} />
      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransaksiForm onAddTransaksi={handleAddTransaksi} />
      </section>
      <section className="kartu">
        <h2>Daftar Transaksi</h2>
        <TransaksiList
          transaksi={transaksi}
          onDeleteTransaksi={handleDeleteTransaksi}
        />
      </section>
    </div>
  );
}

export default App;
