import { useQuery } from "@tanstack/react-query";
import { getAccount } from "../services/getAccount";

const useAccount = (session: string | null) => {
  const { data, isError, isLoading } = useQuery({
    queryFn: () => getAccount(session!),
    queryKey: ["account", session],
    enabled: !!session,
  });
  return { data, isError, isLoading };
};

export default useAccount;
