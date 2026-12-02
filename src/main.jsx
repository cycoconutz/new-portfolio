import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./styles.css";
import AppRouter from "./AppRouter";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <AppRouter />
  </StrictMode>
);
