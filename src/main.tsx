import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { QueryProvider } from "./providers/query-provider.tsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryProvider>
            <App />
            <Toaster theme="dark" position="bottom-right" richColors />
        </QueryProvider>
    </StrictMode>,
);
