import { useContext } from "react";
import { messageContext } from "../context/MessageContext";

const Child1 = () => {
    let {message} = useContext(messageContext)
    console.log(message)
  return <div>{message}</div>;
};

export default Child1;