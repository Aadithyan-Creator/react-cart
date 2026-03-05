import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { FetchProducts } from "./slice/slice";
import AllProducts from "./all-products/all-products.jsx";
import EachProduct from "./all-products/each-product.jsx";
import { Route, Routes } from "react-router-dom";
import Cart from "./cart/cart.jsx";
import "./App.css";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(FetchProducts());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<AllProducts />} />
      <Route path="/product/:id" element={<EachProduct />} />
       <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default App;