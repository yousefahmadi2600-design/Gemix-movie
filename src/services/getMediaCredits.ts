import type { CreditsResponse, MediaType } from "../types";
import { baseRequest } from "./api";

export const getMediaCredits = async (
  mediaType: MediaType,
  id: number,
): Promise<CreditsResponse> => {
  const response = await baseRequest.get<CreditsResponse>(`${mediaType}/${id}/credits`);
  return response.data;
};
