import { useMutation } from "@tanstack/react-query";
import authenticationUser from "../services/authenticationUser";
import type { FormData } from "../types";

const useLogin = () => {
  return useMutation({
    mutationFn: (formData: FormData) =>
      authenticationUser(formData.username, formData.password),
  });
};

export default useLogin;
