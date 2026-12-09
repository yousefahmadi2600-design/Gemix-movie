import type { MediaType, MovieDetails, TvDetails } from "../types";
import { baseRequest } from "./api";
type MediaItem<T extends MediaType> = T extends "movie"
  ? MovieDetails
  : TvDetails;
export const getMediaDetails = async <T extends MediaType>(
  mediaType: T,
  id: number,
): Promise<MediaItem<T>> => {
  const response = await baseRequest.get<MediaItem<T>>(`${mediaType}/${id}`);
  return response.data;
};
