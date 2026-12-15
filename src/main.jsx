import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "react-toastify/ReactToastify.css";
import "./index.css";
import App from "./App.jsx";
import { colors } from "./constants/colors";
import { LanguageProvider } from "./context/LanguageContext";
import ErrorBoundary from "./components/error/ErrorBoundary";
import { AuthProvider } from "./context/AuthContext";
import Toaster from "./components/common/Toaster";
// Expose the color constants as CSS variables for the Tailwind / shadcn theme
Object.entries(colors).forEach(([name, value]) =>
  document.documentElement.style.setProperty(`--${name}`, value),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <Toaster />
      <ErrorBoundary>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ErrorBoundary>
    </LanguageProvider>
  </StrictMode>,
);
