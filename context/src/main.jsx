// ! Context : It is a feature of the react which is used to share the data between the components.
// ! It avoids the prop drilling.

import { createRoot } from "react-dom/client";
import App from "./App";
import MessageProvider from "./context/MessageContext";
import ThemeProvider from "./context/ThemeProvider";
createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <MessageProvider>
      <App />
    </MessageProvider>
  </ThemeProvider>,
);