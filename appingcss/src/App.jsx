import Navbar from "../components/navbar.jsx";

const App = () => {
    let styleLi = {
        color:"red",
        backgroundColor:"black",
        fontSize:"30px",
        fontWeight:"bold"
    }
  return (
    <>
      <Navbar />
      <ul style={styleLi}>
        <li>Link 1</li>
        <li>Link 2</li>
        <li>Link 3</li>
        <li>Link 4</li>
        <li>Link 5</li>
        <li>Link 6</li>
        <li>Link 7</li>
        <li>Link 8</li>
        <li>Link 9</li>
        <li>Link 10</li>
      </ul>
    </>
  );
};

export default App;