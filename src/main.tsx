import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Provider } from "./lib/store";
import { DictationProvider } from "./lib/dictation";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider>
      <DictationProvider>
        <App />
      </DictationProvider>
    </Provider>
  </StrictMode>
);
