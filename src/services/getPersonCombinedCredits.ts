import type { PersonMediasResponse } from "../types";
import { baseRequest } from "./api";

export const getPersonCombinedCredits = async (
  id: number,
): Promise<PersonMediasResponse> => {
  const response = await baseRequest.get<PersonMediasResponse>(`person/${id}/combined_credits`);
  return response.data;
};
