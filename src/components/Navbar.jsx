import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const menus = [
    { path: '/', label: '1. Beranda' },
    { path: '/products', label: '2. Produk' },
    { path: '/flashsale', label: '3. Flash Sale' },
    { path: '/wishlist', label: '4. Wishlist' },
    { path: '/cart', label: '5. Keranjang' },
    { path: '/about', label: '6. Tentang Kami' },
    { path: '/contact', label: '7. Kontak' },
  ]

  return (
    <nav style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      backgroundColor: '#2c1e16',
      padding: '1rem',
      borderRadius: '8px',
      marginBottom: '2rem'
    }}>
      {menus.map((menu) => (
        <NavLink
          key={menu.path}
          to={menu.path}
          end={menu.path === '/'}
          style={({ isActive }) => ({
            display: 'inline-block',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: isActive ? 'bold' : 'normal',
            backgroundColor: isActive ? '#d4a373' : '#4a3525',
            color: isActive ? '#000' : '#fff',
          })}
        >
          {menu.label}
        </NavLink>
      ))}
    </nav>
  )
}