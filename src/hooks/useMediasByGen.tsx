import { skipToken, useQuery } from "@tanstack/react-query";
import { getMediasbyGen } from "../services/getMediasByGen";
import type { MediaType } from "../types";
type Options = {
  enabled?: boolean;
};
const useMediasByGen = (
  mediaType: MediaType,
  gen: string | undefined,
  { enabled = true }: Options = {},
) => {
  const { data } = useQuery({
    queryFn: gen ? () => getMediasbyGen(mediaType, gen) : skipToken,
    queryKey: [mediaType, gen],
    enabled,
  });
  return { data };
};

export default useMediasByGen;
