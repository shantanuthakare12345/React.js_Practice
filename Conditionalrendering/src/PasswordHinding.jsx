import React from 'react'
import Login from './Login';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const PasswordHinding = () => {
    let [hide, setHide] = React.useState(false);
  return (
    <div>
      <label htmlFor="password">Password </label>
      <input type={hide ? "text" : "password"} name="password" id="password" />
      <button onClick={() => setHide(!hide)}>
        {hide ? "Hide " : "Show "}{hide ? <FaEyeSlash /> : <FaEye />}</button>
    </div>
  )
}

export default PasswordHinding
