import type { SearchType } from "./services/getSearchResults";

export interface Response<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MediaBase {
  id: number;
  backdrop_path?: string | null;
  overview?: string | null;
  poster_path?: string | null;
  vote_average?: number | null;
}
export interface MovieBase extends MediaBase {
  title: string;
  release_date?: string | undefined;
}

export interface TvBase extends MediaBase {
  name: string;
  first_air_date?: string | null;
}
export interface MovieListItem extends MovieBase {
  genre_ids: number[];
}
export interface TvListItem extends TvBase {
  genre_ids: number[];
}
export interface MixedMovie extends MovieListItem {
  media_type: "movie";
}
export interface MixedTv extends TvListItem {
  media_type: "tv";
}
export type MultiSearch = MixedMovie | MixedTv | MixedPerson;
export type MixedMedia = MixedMovie | MixedTv;
export interface Genre {
  id: number;
  name: string;
}
export interface MovieDetails extends MovieBase {
  runtime?: number | null;
  tagline?: string | null;
  genres: Genre[];
}
export interface TvDetails extends TvBase {
  tagline?: string | null;
  genres: Genre[];
  number_of_episodes: number;
  number_of_seasons: number;
}

export interface CreditsResponse {
  cast: Cast[];
  crew: Crew[];
}
export interface PersonDetailsResponse extends PersonBase {
  biography?: string | null;
  place_of_birth?: string | null;
}
export interface PersonMediasResponse {
  cast: MixedMedia[];
}
export interface PersonBase {
  id: number;
  known_for_department?: string | null;
  name: string;
  profile_path?: string | null;
  birthday?: string | null;
  kind: "person";
}
export interface Cast extends PersonBase {
  character?: string | null;
  role: "cast";
}
export interface Crew extends PersonBase {
  job?: string | null;
  department?: string | null;
  role: "crew";
}
export interface MixedPerson extends PersonBase {
  media_type: "person";
}
export interface GenOption {
  value: number;
  label: string;
}
export type GenOptions = GenOption[];
export type Episode = {
  id: number;
  name: string;
  still_path?: string | null;
  episode_number: number;
  overview?: string | null;
  runtime?: number | null;
};
export interface EpisodesResponse {
  episodes: Episode[];
}
export type MediaType = "movie" | "tv";
export type MediaItem<T extends MediaType> = T extends "movie"
  ? MovieListItem
  : TvListItem;
export type Endpoint =
  | "trending/movie/week"
  | "trending/movie/day"
  | "trending/tv/week"
  | "trending/tv/day"
  | "movie/now_playing"
  | "movie/top_rated"
  | "movie/popular"
  | "movie/upcoming"
  | "tv/on_the_air"
  | "tv/airing_today"
  | "tv/top_rated"
  | "tv/popular";
export type TimeOption = {
  value: "week" | "day";
  label: "This Week" | "Today";
};
export type SearchOption = {
  value: SearchType;
  label: string;
};
export type SeasonOption = { value: number; label: string };
export interface TokenResponse {
  request_token: string;
  expires_at: string;
  success: boolean;
}
export interface AuthResponse {
  request_token: string;
  expires_at: string;
  success: boolean;
}
export interface SessionIdResponse {
  session_id: string;
  success: boolean;
}
export type FormData = {
  username: string;
  password: string;
};
export interface UserDetails {
  id: number;
  username: string;
  background_image: string;
}
export type MediaOptions = { value: "movie" | "tv"; label: string };
export type ListType = "watchlist"|"favorite"