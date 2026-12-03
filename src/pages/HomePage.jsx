import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div style={{
      padding: '2rem',
      border: '1px solid #ddd',
      borderRadius: '8px',
      textAlign: 'center'
    }}>
      <h2>Selamat Datang di KopiKita Store ☕</h2>

      <p>
        Temukan biji kopi pilihan, alat seduh manual,
        dan promo menarik setiap harinya.
      </p>

      <div style={{
        marginTop: '1.5rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem'
      }}>
        <Link to="/products">
          <button style={{ padding: '0.7rem 1.2rem' }}>
            Lihat Katalog Produk
          </button>
        </Link>

        <Link to="/flashsale">
          <button style={{ padding: '0.7rem 1.2rem' }}>
            Cek Promo Flash Sale
          </button>
        </Link>
      </div>
    </div>
  )
}