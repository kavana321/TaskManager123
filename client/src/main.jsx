import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Toaster } from "react-hot-toast";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        style: {
          borderRadius: "0.75rem",
          padding: "0.75rem 1rem",
          fontSize: "0.875rem",
          boxShadow:
            "0 10px 15px -3px rgba(15,23,42,0.6), 0 4px 6px -4px rgba(15,23,42,0.6)",
        },
        success: {
          style: {
            backgroundColor: "#16a34a", // green-600
            color: "#f9fafb",
          },
        },
        error: {
          style: {
            backgroundColor: "#dc2626", // red-600
            color: "#f9fafb",
          },
        },
        loading: {
          style: {
            backgroundColor: "#020617", // slate-950
            color: "#e5e7eb",
          },
        },
      }}
    />
  </React.StrictMode>
);
