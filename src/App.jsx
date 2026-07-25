import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <ProductList />
        <Cart />
      </main>
    </div>
  );
}