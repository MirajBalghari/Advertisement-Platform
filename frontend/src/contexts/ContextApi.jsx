import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../utils/axiosConfig";

const ContextApi = createContext(undefined);

export const ContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProduct] = useState([]);
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const getProfile = async () => {
      try {
        const response = await api.get("/auth/userProfile");
        setUser(response.data.data);
        console.log("user from context api", response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    if (token) getProfile();
  }, [setUser]);

  return (
    <ContextApi.Provider value={{ user, setUser, products, setProduct }}>
      {children}
    </ContextApi.Provider>
  );
};

export const useCustomHook = () => {
  const context = useContext(ContextApi);
  if (!context) {
    throw new Error("Route must be inside Authcontext");
  }
  return context;
};
