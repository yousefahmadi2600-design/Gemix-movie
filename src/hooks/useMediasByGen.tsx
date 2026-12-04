import { useQuery } from "@tanstack/react-query";
import { getMediasbyGen } from "../services/getMediasByGen";
import type { MediaType } from "../types";

const useMediasByGen = (
  mediaType: MediaType,
  gen: string,
  { enabled = false }: { enabled: boolean },
) => {
  const { data } = useQuery({
    queryFn: () => getMediasbyGen(mediaType, gen),
    queryKey: [mediaType, gen],
    enabled,
  });
  return { data };
};

export default useMediasByGen;
