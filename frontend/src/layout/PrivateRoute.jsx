import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function PrivateRoute() {
  const token = localStorage.getItem("access_token");
  if (!token) return <Navigate to={"/login"} replace />;

  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default PrivateRoute;
