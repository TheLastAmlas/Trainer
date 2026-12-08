import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { ProgressProvider } from "./context/ProgressProvider";
import { ThemeProvider } from "./context/ThemeProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ErrorBoundary>
            <ThemeProvider>
                <ProgressProvider>
                    <App />
                </ProgressProvider>
            </ThemeProvider>
        </ErrorBoundary>
    </React.StrictMode>
);
