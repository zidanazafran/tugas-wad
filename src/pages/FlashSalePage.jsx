import QuantityCounter from '../components/QuantityCounter';

export default function FlashSalePage() {
  return (
    <div>
      <p style={{ color: '#555' }}>Atur jumlah pembelian promo spesial hari ini:</p>
      <QuantityCounter />
    </div>
  );
}