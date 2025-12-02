import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "react-hot-toast";
import { ContextProvider } from "./contexts/ContextApi.jsx";

createRoot(document.getElementById("root")).render(
  <ContextProvider>
    <Toaster />
    <App />
  </ContextProvider>
);
