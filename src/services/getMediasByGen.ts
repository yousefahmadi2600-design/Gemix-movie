import type { Response, MediaType, MediaItem } from "../types";
import { baseRequest } from "./api";
export const getMediasbyGen = async <T extends MediaType>(
  mediaType: T,
  gen: string,
): Promise<Response<MediaItem<T>>> => {
  const response = await baseRequest.get<Response<MediaItem<T>>>(
    `discover/${mediaType}`,
    {
      params: { with_genres: gen, "vote_average.gte": 8 },
    },
  );
  return response.data;
};
