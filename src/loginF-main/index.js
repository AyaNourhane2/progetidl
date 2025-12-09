import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
// Exportez tous les modules API
export * from './auth';
export * from './dashboard';
export * from './profile';
export * from './calendar';
export * from './reports';
export * from './settings';
export * from './notifications';
export * from './files';
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
