
import Child1 from "./Child1";
import Child2 from "./Child2";

const Parent1 = ({message}) => {
  return (
    <div>
      <Child1 message={message} />
      <Child2 />
    </div>
  );
};

export default Parent1;