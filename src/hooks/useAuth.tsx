import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const useAuth = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useAuth is outside of UserProvider");
  }
  return context;
};

export default useAuth;
