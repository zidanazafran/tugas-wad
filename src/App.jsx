import ProductCatalog from './components/ProductCatalog';
import QuantityCounter from './components/QuantityCounter';
import ShoppingWishlist from './components/ShoppingWishlist';

export default function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>KopiKita E-Commerce</h1>
      <ProductCatalog />
      <QuantityCounter />
      <ShoppingWishlist />
    </div>
  );
}