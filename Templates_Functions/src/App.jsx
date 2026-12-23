import { useState } from "react";
import Navbar from "./AddToCardFeature/Navbar";
import Product from "./Function/Product";
import Food from "./Function/Food";
import Hotels from "./Function/Hotels";

let App = () => {
  let [cart, setCart] = useState([]);
  console.log(cart);

  let updateCart = (data) => {
    setCart([...cart, data]);
  };
  return (
    <>
      <Navbar cart={cart} />
      <hr />
      <Product updateCart={updateCart} />
      <hr />
      <Food updateCart={updateCart} />
      <hr />
      <Hotels updateCart={updateCart} />
      <hr />
      <hr />
      <br />
    </>
  );
};

export default App;