import axios from "axios";

export const apiKey:string = "d92ea1d522fc4217d2e73d20fa9f63e2";
export const baseURL:string = "https://api.themoviedb.org/3/";
export const imgUrl:string = "https://image.tmdb.org/t/p/";
export const baseRequest = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  timeout: 5000,
  params: {
    api_key: apiKey,
  },
});
