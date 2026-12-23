import { Component } from "react";
import Cars from "./component/cars";
import Phones from "./component/phones";
import Laptops from "./component/laptops";

class App extends Component {
  render() {
    return (
      <>
        <Cars/>
        <Phones/>
        <Laptops/>
      </>
    );
  }
}

export default App;