import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomHook } from "../contexts/ContextApi";

function GoogleTokenAccess() {
  const navigate = useNavigate();
  const { setUser } = useCustomHook();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("access_token");
    const user = params.get("user");
    if (accessToken) {
      localStorage.setItem("access_token", accessToken);
      setUser(user);
    }
    if (user) {
      const paramsUser = JSON.parse(decodeURIComponent(user));
      setUser(paramsUser);
    }
    navigate("/dashboard");
  }, []);
  return <div>Redirecting...</div>;
}

export default GoogleTokenAccess;
