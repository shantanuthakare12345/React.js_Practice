import { useState } from "react";
import CounterInClassBased from "./counter/CounterInClassBased";
import Navbar from "./AddToCardFeature/Navbar";
import Products from "./AddToCardFeature/Product";
let App  = () => {     
     let [cart, setCart] = useState([]);
  console.log(cart);

  let updateCart = (data) => {
    setCart([...cart, data]);
  };
    return (
      <>
        {/* <CounterInClassBased/> */}
      <Navbar cart={cart} />
      <hr />
      <Products updateCart={updateCart} />
      </>
    )
  }


export default App;