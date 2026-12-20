import axios from "axios";
import { apiKey, baseURL } from "./api";
export const sessionApi = axios.create({
  baseURL: `${baseURL}account`,
  timeout: 5000,
  params: { api_key: apiKey },
});
