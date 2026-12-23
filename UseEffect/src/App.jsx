import React, { useState } from "react";
import Produts from "./Produts";

const App = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <h1>Count App: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      {count < 5 && <Produts />}
      <Produts/>
    </div>
  );
};

export default App;