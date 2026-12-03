import { useState } from 'react';

export default function ContactPage() {
  const [pesanTerkirim, setPesanTerkirim] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPesanTerkirim(true);
  };

  return (
    <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Hubungi Layanan Pelanggan</h2>
      {pesanTerkirim ? (
        <p style={{ color: 'green', fontWeight: 'bold' }}>Terima kasih! Pesan Anda telah kami terima.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '400px' }}>
          <input type="text" placeholder="Nama Anda" required style={{ padding: '0.5rem' }} />
          <input type="email" placeholder="Email Anda" required style={{ padding: '0.5rem' }} />
          <textarea placeholder="Tulis pertanyaan atau keluhan..." rows="4" required style={{ padding: '0.5rem' }} />
          <button type="submit" style={{ padding: '0.6rem' }}>Kirim Pesan</button>
        </form>
      )}
    </div>
  );
}