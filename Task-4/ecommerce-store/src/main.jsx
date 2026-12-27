import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Store from "./pages/Store.jsx";
import "./styles.css";
import Home from "./pages/Home.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home/store" element={<Store />} />
      <Route path="/home" element={<Home />} />
      <Route path="*" element={null} />
    </Routes>
  </BrowserRouter>
);
