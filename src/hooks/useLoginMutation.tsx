import { useMutation } from "@tanstack/react-query";
import authenticationUser from "../services/authenticationUser";
import type { LoginFormData } from "../types";

const useLogin = () => {
  return useMutation({
    mutationFn: (formData: LoginFormData) =>
      authenticationUser(formData.username, formData.password),
  });
};

export default useLogin;
