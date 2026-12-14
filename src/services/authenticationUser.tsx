import axios from "axios";
import {
  type AuthResponse,
  type SessionIdResponse,
  type TokenResponse,
} from "../types";
import { apiKey, baseRequest, baseURL } from "./api";

const authenticationUser = async (
  username: string,
  password: string,
): Promise<SessionIdResponse> => {
  const tokenResponse = await baseRequest.get<TokenResponse>(
    `authentication/token/new`,
  );
  const token = tokenResponse.data.request_token;
  const authorize = await axios.post<AuthResponse>(
    `${baseURL}authentication/token/validate_with_login?api_key=${apiKey}`,
    {
      username,
      password,
      request_token: token,
    },
  );
  const sessionIdResponse = await axios.post<SessionIdResponse>(
    `${baseURL}authentication/session/new?api_key=${apiKey}`,
    {
      request_token: authorize.data.request_token,
    },
  );

  return sessionIdResponse.data;
};
export default authenticationUser;
