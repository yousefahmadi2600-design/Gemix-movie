import { useInfiniteQuery } from "@tanstack/react-query";
import { getMediasbyParams } from "../services/getMediasByParams";
import type { ApiParams, MediaType } from "../types";

const useInfiniteMedias = (
  mediaType: MediaType,
  params: ApiParams,
  { enabled }: { enabled: boolean },
) => {
  return useInfiniteQuery({
    queryKey: [mediaType, params],
    queryFn: ({ pageParam }) => getMediasbyParams(mediaType, params, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    enabled,
  });
};

export default useInfiniteMedias;
