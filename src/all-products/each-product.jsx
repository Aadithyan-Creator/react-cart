import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../slice/slice";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import "./each-product.css";

const EachProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const products = useSelector(state => state.product.products);

  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) return <h2>Product not found</h2>;

  return (
    <>
    <h2>Cart</h2>
    <div className="each-card">
      <h2>{product.title}</h2>
      <p>{product.price}</p>
      <p>{product.description}</p>
      <p>{product.category}</p>
      <img src={product.image} alt={product.title} />

      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />

      <button
        onClick={() => {
          dispatch(addItem({ id: product.id, quantity }));
          navigate("/cart");
        }}
      >
        Add to Cart
      </button>
    </div>
    </>
  );
};

export default EachProduct;