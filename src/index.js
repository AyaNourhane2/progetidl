import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Exportez tous les modules API
export * from '../src/loginF-main/api/auth';
export * from '../src/loginF-main/api/dashboard';
export * from '../src/loginF-main/api/profile';
export * from '../src/loginF-main/api/calendar';
export * from '../src/loginF-main/api/reports';
export * from '../src/loginF-main/api/settings';
export * from '../src/loginF-main/api/notifications';
export * from '../src/loginF-main/api/files';
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);