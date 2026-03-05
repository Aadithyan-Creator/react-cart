import { useSelector, useDispatch } from "react-redux";
import "./all-products.css";
import { setSelectedProductId } from "../slice/slice";
import { useNavigate } from "react-router-dom";

const AllProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error } = useSelector(state => state.product);
  if (loading) return <h2>Loading Products</h2>;
  if (error) return <h2 style={{ color: "red" }}>Products are not available {error}</h2>;

  return (
    <>
      <h2>All Products</h2>
      <div className="product-card">
        {products.map(item => (
          <div key={item.id}>
            <h2>{item.title}</h2>
            <p>{item.price}</p>
            <p>{item.description}</p>
            <p>{item.category}</p>
            <img src={item.image} alt="" />
            <button onClick={() => { dispatch(setSelectedProductId(item.id)); navigate(`/product/${item.id}`); }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default AllProducts;