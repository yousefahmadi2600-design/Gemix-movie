import { createContext, useState } from "react";
import useLogin from "../hooks/useLoginMutation";
import type { LoginFormData } from "../types";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
type Props = {
  children: React.ReactNode;
};
type UserContextType = {
  handleLogin: (formData: LoginFormData) => void;
  session: string | null;
  isPending: boolean;
};
export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: Props) {
  const navigate = useNavigate();
  const [session, setSession] = useState<string | null>(() =>
    localStorage.getItem("session"),
  );
  const { mutate, isPending } = useLogin();
  function handleLogin(formData: LoginFormData): void {
    mutate(formData, {
      onSuccess: (data) => {
        setSession(data.session_id);
        localStorage.setItem("session", data.session_id);
        navigate("/");
        toast.success(`Welcome ${formData.username}`);
      },
      onError: () => {
        toast.error("Invalid username or password");
      },
    });
  }

  return (
    <UserContext.Provider
      value={{
        handleLogin,
        session,
        isPending,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
