import type { PaginatedResponse, MediaType, MediaItem, ApiParams } from "../types";
import { baseRequest } from "./api";

export const getMediasbyParams = async <T extends MediaType>(
  mediaType: T,
  {
    gen,
    sort_by,
    releaseDateGte,
    releaseDateLte,
    voteAvgGte,
    airDateGte,
    airDateLte,
  }: ApiParams,
  page = 1,
): Promise<PaginatedResponse<MediaItem<T>>> => {
  const response = await baseRequest.get<PaginatedResponse<MediaItem<T>>>(
    `discover/${mediaType}`,
    {
      params: {
        page: page,
        sort_by: sort_by,
        "vote_average.gte": voteAvgGte,
        ...(gen && { with_genres: gen }),
        ...(releaseDateGte && { "primary_release_date.gte": releaseDateGte }),
        ...(releaseDateLte && { "primary_release_date.lte": releaseDateLte }),
        ...(airDateGte && { "first_air_date.gte": airDateGte }),
        ...(airDateLte && { "first_air_date.lte": airDateLte }),
      },
    },
  );
  return response.data;
};
