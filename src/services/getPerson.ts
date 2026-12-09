import type { PersonDetailsResponse } from "../types";
import { baseRequest } from "./api";

export const getPerson = async <T extends PersonDetailsResponse>(
  id: number,
): Promise<T> => {
  const response = await baseRequest.get<T>(`person/${id}`);
  return response.data;
};
