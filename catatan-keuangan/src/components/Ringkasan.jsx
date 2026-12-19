function Ringkasan({ transaksi }) {
  const jumlah = (jenis) =>
    transaksi.filter((t) => t.type === jenis).reduce((a, t) => a + t.amount, 0);

  const pemasukan = jumlah("Pemasukan");
  const pengeluaran = jumlah("Pengeluaran");
  const saldo = pemasukan - pengeluaran;
  const rupiah = (n) =>
    (n < 0 ? "-" : "") + "Rp " + Math.abs(n).toLocaleString("id-ID");

  return (
    <section className="kartu ringkasan">
      <div className="ringkasan-item">
        <span>Total pemasukan</span>
        <strong className="angka-masuk">{rupiah(pemasukan)}</strong>
      </div>
      <div className="ringkasan-item">
        <span>Total pengeluaran</span>
        <strong className="angka-keluar">{rupiah(pengeluaran)}</strong>
      </div>
      <div className="ringkasan-item">
        <span>Saldo</span>
        <strong className={saldo < 0 ? "angka-keluar" : "angka-masuk"}>
          {rupiah(saldo)}
        </strong>
      </div>
    </section>
  );
}

export default Ringkasan;
