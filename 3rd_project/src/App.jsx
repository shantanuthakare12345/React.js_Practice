import React from "react";
import Products from "./products";
import ArrowFunctionBased from "./ArrowFunctionBased";
import FunctionBased from "./functionbased";
class App extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <>
        <Products />
        <ArrowFunctionBased/>
        <FunctionBased/>
      </>
    );
  }
}

export default App;