import { useRef } from "react";
const Uncontrol_From = () => {
  let emailRef = useRef();
  let passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
  };

  return (
    <div>
      <h2>Uncontrolled Form Example</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" ref={emailRef} />
        <br /><br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" ref={passwordRef} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Uncontrol_From
