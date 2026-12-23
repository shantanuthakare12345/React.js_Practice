import Child1 from "./Child1";
import Child2 from "./Child2";

const Parent2 = ({ message }) => {
  return (
    <div>
      <Child1 />
      <Child2 message={message} />
    </div>
  );
};

export default Parent2;