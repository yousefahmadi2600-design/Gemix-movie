import { useQuery } from "@tanstack/react-query";
import { getSimilarMedia } from "../services/getSimilarMedia";
import type { MediaType } from "../types";

const useSimilarMedias = (mediaType: MediaType, id: number) => {
  const { data, isLoading } = useQuery({
    queryFn: () => getSimilarMedia(mediaType, id),
    queryKey: [mediaType, id],
  });
  return { data, isLoading };
};

export default useSimilarMedias;
