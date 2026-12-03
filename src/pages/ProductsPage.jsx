import ProductCatalog from '../components/ProductCatalog';

export default function ProductsPage() {
  return (
    <div>
      <p style={{ color: '#555' }}>Menampilkan data produk secara otomatis dari API publik:</p>
      <ProductCatalog />
    </div>
  );
}