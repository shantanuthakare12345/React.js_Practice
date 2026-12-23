import { useState } from "react";
import ComponentLifeCycleCode from "./ComponentLifeCycleCode";

const App = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <hr />
      {count < 5 && <ComponentLifeCycleCode colorValue="yellow" />}
    </div>
  );
};

export default App;