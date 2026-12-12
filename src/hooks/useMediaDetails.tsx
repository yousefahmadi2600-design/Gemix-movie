import { useQuery } from "@tanstack/react-query";
import { getMediaDetails } from "../services/getMediaDetails.js";
import type { MediaType } from "../types.js";
type Options = {
  enabled: boolean;
};
const useMediaDetails = (
  mediaType: MediaType,
  id: number,
  Options?: Options,
) => {
  const { data, isLoading, refetch, isError } = useQuery({
    queryFn: () => getMediaDetails(mediaType, id),
    queryKey: [id],
    enabled: Options?.enabled ?? true,
  });
  return { data, isLoading, refetch, isError };
};

export default useMediaDetails;
