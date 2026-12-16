import axios from "axios";
import { baseURL } from "./api";
export const sessionApi = axios.create({
  baseURL: `${baseURL}account`,
  timeout: 5000,
});
