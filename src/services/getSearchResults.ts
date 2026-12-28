import type {
  MovieListItem,
  MultiSearch,
  PersonBase,
  PaginatedResponse,
  SearchType,
  TvListItem,
} from "../types";
import { baseRequest } from "./api";
type SearchResultMap = {
  multi: MultiSearch;
  person: PersonBase;
  movie: MovieListItem;
  tv: TvListItem;
};
export const getSearchResults = async <T extends SearchType>(
  type: T,
  query: string,
  page?: number,
): Promise<PaginatedResponse<SearchResultMap[T]>> => {
  const response = await baseRequest.get<PaginatedResponse<SearchResultMap[T]>>(
    `search/${type}`,
    {
      params: {
        query: query,
        ...(page && { page: page }),
      },
    },
  );
  return response.data;
};
