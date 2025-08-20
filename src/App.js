import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import UrlShortenerPage from "./pages/UrlShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";
import RedirectHandler from "./pages/RedirectHandler";

function App() {
  const [token, setToken] = useState(localStorage.getItem("access_token"));

  // Guard: if no token, show login page
  if (!token) {
    return <LoginPage onLogin={(newToken) => setToken(newToken)} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UrlShortenerPage />} />
        <Route path="/stats" element={<StatisticsPage />} />
        <Route path="/r/:shortcode" element={<RedirectHandler />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
