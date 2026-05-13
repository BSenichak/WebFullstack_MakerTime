import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./store/store.js";
import { CssBaseline } from "@mui/material";
import "./i18next.js"

createRoot(document.getElementById("root")).render(
    <>
        <Provider store={store}>
            <BrowserRouter>
                <CssBaseline />
                <App />
            </BrowserRouter>
        </Provider>
    </>,
);
