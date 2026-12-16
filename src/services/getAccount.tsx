import type { UserDetails } from "../types";
import { apiKey } from "./api";
import { sessionApi } from "./sessionApi";

export const getAccount = async (session: string): Promise<UserDetails> => {
  const res = await sessionApi.get<UserDetails>("", {
    params: { session_id: session, api_key: apiKey },
  });
  return res.data;
};
