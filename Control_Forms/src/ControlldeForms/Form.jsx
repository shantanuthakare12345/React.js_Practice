import React from 'react'

const Form = () => {
    let [email, setEmail] = React.useState('');
    let [password, setPassword] = React.useState('');

    let handleEmail = (e) => {
        setEmail(e.target.value);
    };

    let handlePassword = (e) => {
        setPassword(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(email);
        console.log(password);
    };

  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmail}
        />
        <br /><br />
        <label htmlFor="password">Password:</label>
        <input
            type="password"
            id="password"
            value={password}
            onChange={handlePassword}
        />
        <br />
        <button type="submit">Submit</button>
    </form>
  )
}

export default Form;