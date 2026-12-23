import { createContext, useState } from "react";
export let themeContext = createContext();
const ThemeProvider = ({ children }) => {
  let [theme, setTheme] = useState();
  let dark = {
    color: "white",
    backgroundColor: "black",
  };
  let light = {
    color: "black",
    backgroundColor: "white",
  };

  let handleTheme = () => {
    setTheme(!theme);
  };
  return (
    <themeContext.Provider value={{ theme, handleTheme, dark, light }}>
      {children}
    </themeContext.Provider>
  );
};

export default ThemeProvider;