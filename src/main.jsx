import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { normalizeBasename } from "./utils/asset";

document.documentElement.classList.add("js");

const redirect = sessionStorage.getItem("mechnido:redirect");
if (redirect) {
  sessionStorage.removeItem("mechnido:redirect");
  window.history.replaceState(null, "", redirect);
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={normalizeBasename(import.meta.env.BASE_URL)}>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </BrowserRouter>
);
