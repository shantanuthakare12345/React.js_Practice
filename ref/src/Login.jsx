import { useRef } from "react";

const Login = () => {
  let emailRef = useRef();
  let passwordRef = useRef();

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
  };
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="">Email</label>
      <input type="email" ref={emailRef} /> <br />
      <br />
      <label htmlFor="">Password</label>
      <input type="password" ref={passwordRef} />
      <br />
      <br />
      <button>Submit</button>
    </form>
  );
};

export default Login;