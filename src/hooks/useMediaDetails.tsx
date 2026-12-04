import { useQuery } from "@tanstack/react-query";
import { getMediaDetails } from "../services/getMediaDetails.js";
import type { MediaType } from "../types.js";

const useMediaDetails = (
  mediaType: MediaType,
  id: number,
  { enabled = false }: { enabled: boolean },
) => {
  const { data, isLoading, refetch, isError } = useQuery({
    queryFn: () => getMediaDetails(mediaType, id),
    queryKey: [id],
    enabled,
  });
  return { data, isLoading, refetch, isError };
};

export default useMediaDetails;
