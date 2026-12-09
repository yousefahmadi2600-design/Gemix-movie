import { skipToken, useQuery } from "@tanstack/react-query";
import { getMediasbyGen } from "../services/getMediasByGen";
import type { MediaType } from "../types";

const useMediasByGen = (
  mediaType: MediaType,
  gen: string | undefined,
  { enabled = false }: { enabled: boolean },
) => {
  const { data } = useQuery({
    queryFn: gen ? () => getMediasbyGen(mediaType, gen) : skipToken,
    queryKey: [mediaType, gen],
    enabled,
  });
  return { data };
};

export default useMediasByGen;
