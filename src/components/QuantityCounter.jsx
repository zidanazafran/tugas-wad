import { useState } from 'react';

export default function QuantityCounter() {
  const [jumlah, setJumlah] = useState(1);
  const hargaSatuan = 75000;

  const tambah = () => setJumlah(jumlah + 1);
  const kurang = () => {
    if (jumlah > 1) setJumlah(jumlah - 1);
  };

  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
      <h2>Promo Flash Sale: Biji Kopi Arabika 250g</h2>
      <p>Harga Satuan: Rp {hargaSatuan.toLocaleString('id-ID')}</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1rem 0' }}>
        <button onClick={kurang} disabled={jumlah === 1}>-</button>
        <strong>{jumlah} pcs</strong>
        <button onClick={tambah}>+</button>
      </div>

      <p>
        <strong>Total Bayar: Rp {(jumlah * hargaSatuan).toLocaleString('id-ID')}</strong>
      </p>
    </section>
  );
}