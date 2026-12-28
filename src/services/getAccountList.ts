import type {
  ListType,
  MediaType,
  MovieListItem,
  PaginatedResponse,
  TvListItem,
} from "../types";
import { sessionApi } from "./sessionApi";
type MediaItem<T extends MediaType> = T extends "movie"
  ? MovieListItem
  : TvListItem;
const getFavorites = async <T extends MediaType>(
  mediaType: T,
  listType: ListType,
  session: string,
): Promise<PaginatedResponse<MediaItem<T>>> => {
  const res = await sessionApi.get<PaginatedResponse<MediaItem<T>>>(
    `/${listType}/${mediaType === "movie" ? "movies" : "tv"}`,
    { params: { session_id: session } },
  );
  return res.data;
};
export default getFavorites;
