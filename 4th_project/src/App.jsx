import React from "react";
import Cars from "./Cars";
import Fruits from "./Fruits";
import Phones from "./Phones";
class App extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Cars Information</h2>
        <Cars />
        <h2>Fruits Information</h2>
        <Fruits />
        <h2>Phones Information</h2>
        <Phones />
      </div>
    );
  }
}

export default App;