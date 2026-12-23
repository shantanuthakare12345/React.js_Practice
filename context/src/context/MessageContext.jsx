import { createContext } from "react";

export const messageContext = createContext();

let MessageProvider = ({ children }) => {
  let message = "Today we are learning context and the message is from content";
  let details = "Hello Guys I am a Context"
  return (
    <messageContext.Provider value={{message,details}}>
      {children}
    </messageContext.Provider>
  );
};
export default MessageProvider;