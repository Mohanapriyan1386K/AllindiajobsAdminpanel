import { createRoot } from "react-dom/client";
import "@fontsource/metropolis/600.css";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./Redux/store.jsx";

// A deployment can leave an older index.html open while the new deployment
// removes its hashed lazy chunks. Reload once so the browser gets the new
// manifest instead of leaving the user on a blank/error route.
const CHUNK_RECOVERY_KEY = "hyprotek-chunk-recovery";
const recoverFromChunkError = (message = "") => {
  const isChunkError = /dynamically imported module|chunk|importing a module/i.test(message);
  if (!isChunkError || sessionStorage.getItem(CHUNK_RECOVERY_KEY)) return;
  sessionStorage.setItem(CHUNK_RECOVERY_KEY, "1");
  window.location.reload();
};

window.addEventListener("error", (event) => {
  recoverFromChunkError(event.error?.message || event.message);
});
window.addEventListener("unhandledrejection", (event) => {
  recoverFromChunkError(event.reason?.message || String(event.reason || ""));
});
window.setTimeout(() => sessionStorage.removeItem(CHUNK_RECOVERY_KEY), 10000);

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
      <App />
    </Provider>
);
