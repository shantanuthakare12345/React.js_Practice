import { useContext } from "react";
import Parent1 from "./parent1/Parent1";
import Parent2 from "./parent2/Parent2";
import { themeContext } from "./context/ThemeProvider";

const App = () => {
  let { theme, handleTheme, dark, light } = useContext(themeContext);
  let message = "Today we are learning context";
  return (
    <div style={theme ? dark : light}>
      <button onClick={handleTheme}>{theme ? "Light" : "Dark"}</button>
      <Parent1 message={message} />
      <Parent2 message={message} />
    </div>
  );
};

export default App;