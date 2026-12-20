import { useQuery } from "@tanstack/react-query";
import getFavorites from "../services/getAccountList";
import type { ListType, MediaType } from "../types";

const useAccountList = (
  mediaType: MediaType,
  listType: ListType,
  session: string | null,
) => {
  return useQuery({
    queryFn: () => getFavorites(mediaType, listType, session!),
    queryKey: ["favorites", mediaType, session],
    enabled: !!session,
  });
};

export default useAccountList;
