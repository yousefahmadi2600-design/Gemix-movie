import type {
  Response,
  MediaType,
  MediaItem,
  Endpoint,
  MovieListItem,
  TvListItem,
} from "../types";
import { baseRequest } from "./api";
type EndpointMap = {
  "trending/movie/week": MovieListItem;
  "trending/movie/day": MovieListItem;
  "trending/tv/week": TvListItem;
  "trending/tv/day": TvListItem;
  "movie/now_playing": MovieListItem;
  "movie/top_rated": MovieListItem;
  "movie/popular": MovieListItem;
  "tv/on_the_air": TvListItem;
  "tv/airing_today": TvListItem;
  "tv/top_rated": TvListItem;
  "tv/popular": TvListItem;
};
export const getMedias = async <T extends keyof EndpointMap>(
  endpoint: Endpoint,
): Promise<Response<EndpointMap[T]>> => {
  const response = await baseRequest.get<Response<EndpointMap[T]>>(endpoint);
  return response.data;
};
