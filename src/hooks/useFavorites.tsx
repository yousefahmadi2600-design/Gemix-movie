import { useQuery } from "@tanstack/react-query";
import getFavorites from "../services/getFavorites";
import type { MediaType } from "../types";

const useFavorites = (mediaType: MediaType, session: string | null) => {
  const { data, isLoading, isError } = useQuery({
    queryFn: () => getFavorites(mediaType, session!),
    queryKey: ["favorites", mediaType, session],
    enabled: !!session,
  });
  return { data, isLoading, isError };
};

export default useFavorites;
