export default function CartPage() {
  return (
    <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Keranjang Belanja Anda 🛒</h2>
      <p>Saat ini keranjang belanja siap diproses.</p>
      <ul style={{ lineHeight: '1.8' }}>
        <li>1x Biji Kopi Arabika Gayo 250g — <strong>Rp 75.000</strong></li>
        <li>1x V60 Dripper Ceramic — <strong>Rp 120.000</strong></li>
      </ul>
      <hr />
      <p><strong>Total Estimasi: Rp 195.000</strong></p>
      <button onClick={() => alert('Pesanan berhasil dibuat!')} style={{ padding: '0.6rem 1.2rem' }}>
        Checkout Sekarang
      </button>
    </div>
  );
}