import type { Response, MediaType, MediaItem } from "../types";
import { baseRequest } from "./api";
type Endpoint =
  | "trending/movie/week"
  | "trending/movie/day"
  | "trending/tv/week"
  | "trending/tv/day"
  | "movie/now_playing"
  | "movie/top_rated"
  | "movie/popular"
  | "tv/on_the_air"
  | "tv/airing_today"
  | "tv/top_rated"
  | "tv/popular";
export const getMedias = async <T extends MediaType>(
  endpoint: Endpoint,
): Promise<Response<MediaItem<T>>> => {
  const response = await baseRequest.get<Response<MediaItem<T>>>(endpoint);
  return response.data;
};
