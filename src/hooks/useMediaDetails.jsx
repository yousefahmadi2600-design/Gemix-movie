import { useQuery } from "@tanstack/react-query";
import { getMediaDetails } from "../services/getMediaDetails.ts";

const useMediaDetails = (mediaType, id, { enabled = false }) => {
  const { data, isLoading, refetch, isError } = useQuery({
    queryFn: () => getMediaDetails(mediaType, id),
    queryKey: [id],
    enabled,
  });
  return { data, isLoading, refetch, isError };
};

export default useMediaDetails;
