import { useQuery } from "@tanstack/react-query";
import { getAccount } from "../services/getAccount";

const useAccount = (session: string | null) => {
  const { data, isError, isLoading, isSuccess } = useQuery({
    queryFn: () => getAccount(session!),
    queryKey: ["account", session],
    enabled: !!session,
  });
  if (isSuccess) {
    localStorage.setItem("account_id", data.id.toString());
  }
  return { data, isError, isLoading };
};

export default useAccount;
