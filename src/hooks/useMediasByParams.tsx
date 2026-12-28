import { useQuery } from "@tanstack/react-query";
import { getMediasbyParams } from "../services/getMediasByParams";
import type { MediaType, ApiParams } from "../types";
type Options = {
  enabled?: boolean;
};
const useMediasByParams = (
  mediaType: MediaType,
  params: ApiParams,
  { enabled = true }: Options = {},
) => {
  const { data } = useQuery({
    queryFn: () => getMediasbyParams(mediaType, params),
    queryKey: [params],
    enabled,
  });
  return { data };
};

export default useMediasByParams;
