import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, increaseQty, decreaseQty, clearCart } from '../redux/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="cart">
      <h3>Your Cart</h3>
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <div>
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
            <span> {item.qty} </span>
            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          </div>
          <span>${(item.price * item.qty).toFixed(2)}</span>
          <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
        </div>
      ))}
      <h4>Total: ${total.toFixed(2)}</h4>
      <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
    </div>
  );
}