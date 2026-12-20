import type { MediaType, MovieListItem, Response, TvListItem } from "../types";
import { sessionApi } from "./sessionApi";
type MediaItem<T extends MediaType> = T extends "movie"
  ? MovieListItem
  : TvListItem;
const getFavorites = async <T extends MediaType>(
  mediaType: T,
  session: string,
): Promise<Response<MediaItem<T>>> => {
  const res = await sessionApi.get<Response<MediaItem<T>>>(
    `/favorite/${mediaType === "movie" ? "movies" : "tv"}`,
    { params: { session_id: session } },
  );
  return res.data;
};
export default getFavorites;
