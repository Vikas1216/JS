import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  /* Add your global styles here */
  margin: 0;
  padding: 0;
  box-sizing: border-box;

  body {
    font-family: Arial, sans-serif;
    background-color: #0b0c18;
    color: #fff;
  }
`;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GlobalStyle />
    <App />
  </React.StrictMode>,
);
