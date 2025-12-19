import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import GlobalStyles from "./styles/GlobalStyles.tsx";
import ContextProvider from "./contexts/ContextProvider.tsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalStyles />
    <ToastContainer />

    <ContextProvider>
      <App />
    </ContextProvider>
  </StrictMode>
);
