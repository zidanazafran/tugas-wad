import { useState, useEffect } from 'react';

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=4')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Gagal mengambil data:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Memuat katalog produk...</p>;

  return (
    <section style={{ marginBottom: '2rem' }}>
      <h2>Katalog Produk Unggulan</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        {products.map((item) => (
          <div key={item.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
            <h4>{item.title}</h4>
            <p>Harga: ${item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}