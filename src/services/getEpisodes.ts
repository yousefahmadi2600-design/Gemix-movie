import type { EpisodesResponse } from "../types";
import { baseRequest } from "./api";

export const getEpisodes = async (
  seriesId: number,
  seasonNum: number,
): Promise<EpisodesResponse> => {
  const response = await baseRequest.get<EpisodesResponse>(`tv/${seriesId}/season/${seasonNum}`);
  return response.data;
};
