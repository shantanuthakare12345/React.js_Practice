import { useContext } from "react";
import { messageContext } from "../context/MessageContext";

const Child2 = () => {
  let { details } = useContext(messageContext);
  return <div>{details}</div>;
};

export default Child2;