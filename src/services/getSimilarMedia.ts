import type {
  Response,
  MediaType,
  MediaItem,
} from "../types";
import { baseRequest } from "./api";

export const getSimilarMedia = async <T extends MediaType>(
  mediaType: T,
  id: number,
): Promise<Response<MediaItem<T>>> => {
  const response = await baseRequest.get<Response<MediaItem<T>>>(
    `${mediaType}/${id}/similar`,
  );
  return response.data;
};
