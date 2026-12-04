import { useQuery } from "@tanstack/react-query";
import { getSimilarMedia } from "../services/getSimilarMedia";

const useSimilarMedias = (mediaType, id) => {
  const { data } = useQuery({
    queryFn: () => getSimilarMedia(mediaType, id),
    queryKey: [mediaType, id],
  });
  return { data };
};

export default useSimilarMedias;
