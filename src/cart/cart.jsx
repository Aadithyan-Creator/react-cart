import { useSelector } from "react-redux";
import "./cart.css"
const Cart = () => {
  const cart = useSelector(state => state.cart.cart);
  const products = useSelector(state => state.product.products);

  const cartDetails = cart
    .map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return null;
      return { ...product, quantity: item.quantity };
    })
    .filter(Boolean);

  if (cartDetails.length === 0) return <h2>Cart is empty</h2>;

  return (
    <div className="cart-card">
      <h2>Cart</h2>
      <ul>
        {cartDetails.map(item => (
          <li key={item.id}>
            <h2>{item.title}</h2>
            <p>Price: {item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <p>{item.description}</p>
            <p>{item.category}</p>
            <img src={item.image} alt={item.title} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Cart;