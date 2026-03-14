import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from 'react-redux'
import ReactDOM from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import App from "./App";
import "./index.css";
import { store } from "./app/store";

const container = document.getElementById("root")


if(container) {
  const root = createRoot(container)

  root.render(
  <React.StrictMode>
    <Provider store={store}>
    <HeroUIProvider>
      <App />
    </HeroUIProvider>
    </Provider>
  </React.StrictMode>
) 
} else {
  throw new Error(
    'error'
  )
}
