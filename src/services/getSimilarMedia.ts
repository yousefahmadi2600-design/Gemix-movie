import type {
  PaginatedResponse,
  MediaType,
  MediaItem,
} from "../types";
import { baseRequest } from "./api";

export const getSimilarMedia = async <T extends MediaType>(
  mediaType: T,
  id: number,
): Promise<PaginatedResponse<MediaItem<T>>> => {
  const response = await baseRequest.get<PaginatedResponse<MediaItem<T>>>(
    `${mediaType}/${id}/similar`,
  );
  return response.data;
};
