import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const handleAdd = () => {
    dispatch(addToCart(product));
    showToast(`${product.title} added to cart`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} height="150" />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
}