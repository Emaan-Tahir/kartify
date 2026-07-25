import { useSelector } from 'react-redux';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <nav className="navbar">
      <h2>Kartify</h2>
      <div>
        <span>🛒 {cartCount}</span>
        <ThemeToggle />
      </div>
    </nav>
  );
}