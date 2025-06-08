import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NavBar from "./components/NavBar.jsx";
import Menubar from "./components/Menubar.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import { Toaster } from "react-hot-toast";

const App = () => {
  const location = useLocation();

  const globalComp = ["/login", "/signup"].includes(location.pathname);
  return (
    <div className="min-h-screen" data-theme={"dark"}>
      {!globalComp && (
        <>
          <NavBar /> <Menubar />
        </>
      )}
      <Routes>
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<PrivateRoute element={<HomePage />} />} />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
