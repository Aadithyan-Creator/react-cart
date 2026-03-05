import { useSelector, useDispatch } from "react-redux";
import { addItem, updateQuantity } from "../slice/slice";
import { useNavigate, useParams } from "react-router-dom";
import "./each-product.css";

const EachProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const products = useSelector(state => state.product.products);
  const cart = useSelector(state => state.cart.cart);
  const product = products.find(p => p.id === Number(id));
  const cartItem = cart.find(c => c.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="each-card">
      <h2>{product.title}</h2>
      <p>{product.price}</p>
      <p>{product.description}</p>
      <p>{product.category}</p>
      <img src={product.image} alt={product.title} />
      <button
        onClick={() => {
          dispatch(addItem({ id: product.id, quantity: cartItem ? cartItem.quantity : 1 }));
          navigate("/cart");
        }}
      >
        Add to Cart
      </button>
      <input
        type="number"
        min={1}
        step={1}
        value={cartItem ? cartItem.quantity : 1}
        onChange={e => dispatch(updateQuantity({ id: product.id, quantity: Number(e.target.value) }))}
      />
    </div>
  );
};

export default EachProduct;