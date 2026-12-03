import { useState } from 'react';

export default function ShoppingWishlist() {
  const [daftarBelanja, setDaftarBelanja] = useState([
    { id: 1, nama: 'Filter Kertas V60', selesai: false },
    { id: 2, nama: 'Timbangan Digital', selesai: true },
  ]);
  const [inputBaru, setInputBaru] = useState('');

  const tambahItem = (e) => {
    e.preventDefault();
    if (!inputBaru.trim()) return;

    const itemBaru = {
      id: Date.now(),
      nama: inputBaru,
      selesai: false,
    };
    setDaftarBelanja([...daftarBelanja, itemBaru]);
    setInputBaru('');
  };

  const toggleSelesai = (id) => {
    setDaftarBelanja(
      daftarBelanja.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item
      )
    );
  };

  const hapusItem = (id) => {
    setDaftarBelanja(daftarBelanja.filter((item) => item.id !== id));
  };

  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
      <h2>Catatan Rencana Belanja (Wishlist)</h2>

      <form onSubmit={tambahItem} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Tulis barang yang ingin dibeli..."
          value={inputBaru}
          onChange={(e) => setInputBaru(e.target.value)}
          style={{ padding: '0.5rem', width: '70%', marginRight: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Tambah</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {daftarBelanja.map((item) => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span
              onClick={() => toggleSelesai(item.id)}
              style={{
                textDecoration: item.selesai ? 'line-through' : 'none',
                cursor: 'pointer',
              }}
            >
              {item.selesai ? '✅ ' : '⬜ '} {item.nama}
            </span>
            <button onClick={() => hapusItem(item.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </section>
  );
}