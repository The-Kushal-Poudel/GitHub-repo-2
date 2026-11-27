import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";
const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));
import "./index.css";
import "./styles/refinement.css";
import "./styles/tokens.css";
import "./styles/site.css";

const isAdminRoute = window.location.pathname.startsWith("/admin");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      {isAdminRoute ? (
        <Suspense fallback={null}><AdminApp /></Suspense>
      ) : (
        <BrowserRouter>
          <App />
        </BrowserRouter>
      )}
    </HelmetProvider>
  </StrictMode>,
);
