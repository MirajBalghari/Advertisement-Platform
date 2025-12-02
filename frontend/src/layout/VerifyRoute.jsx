import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function VerifyRoute() {
  const isValidVerify = sessionStorage.getItem("token-verify-email");
  if (!isValidVerify) return <Navigate to={"/login"} replace />;

  return (
    <div>
      <Outlet />
    </div>
  );
}

export default VerifyRoute;
