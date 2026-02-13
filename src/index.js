import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Admin from "./Admin";

const root = ReactDOM.createRoot(document.getElementById("root"));
const path = window.location.pathname;

if (path === "/admin") {
  root.render(<Admin />);
} else {
  root.render(<App />);
}
