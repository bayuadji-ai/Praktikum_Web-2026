import { useState, useEffect } from "react";
import "./App.css";
import TransaksiForm from "./components/TransaksiForm";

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

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Mandiri</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
      <section className="kartu">
        <h2>Tambah Transaksi</h2>
        <TransaksiForm onAddTransaksi={handleAddTransaksi} />
      </section>
      <p>Total transaksi tersimpan: {transaksi.length}</p>
    </div>
  );
}

export default App;
