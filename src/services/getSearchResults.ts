import type {
  MovieListItem,
  MultiSearch,
  PersonBase,
  Response,
  TvListItem,
} from "../types";
import { baseRequest } from "./api";
export type SearchType = "multi" | "movie" | "tv" | "person";
type SearchResultMap = {
  multi: MultiSearch;
  person: PersonBase;
  movie: MovieListItem;
  tv: TvListItem;
};
export const getSearchResults = async <T extends SearchType>(
  type: T,
  query: string,
): Promise<Response<SearchResultMap[T]>> => {
  const response = await baseRequest.get<Response<SearchResultMap[T]>>(
    `search/${type}`,
    {
      params: {
        query: query,
      },
    },
  );
  return response.data;
};
