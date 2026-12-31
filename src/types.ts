export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MediaBase {
  id: number;
  backdrop_path: string | null;
  overview: string;
  poster_path: string | null;
  vote_average: number;
}
export interface MovieBase extends MediaBase {
  title: string;
  release_date: string;
}
export interface TvBase extends MediaBase {
  name: string;
  first_air_date: string;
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
  runtime: number;
  tagline: string;
  genres: Genre[];
}
export interface TvDetails extends TvBase {
  tagline: string;
  genres: Genre[];
  number_of_episodes: number;
  number_of_seasons: number;
}

export interface PersonBase {
  id: number;
  known_for_department: string;
  name: string;
  profile_path: string | null;
}
export interface PersonDetailsResponse extends PersonBase {
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
}
export interface Cast extends PersonBase {
  character: string;
}
export interface Crew extends PersonBase {
  job: string;
  department: string;
}
export interface MixedPerson extends PersonBase {
  media_type: "person";
}
export interface CreditsResponse {
  cast: Cast[];
  crew: Crew[];
}
export interface PersonMediasResponse {
  cast: MixedMedia[];
}

export interface GenOption {
  value: number;
  label: string;
}
export type GenOptions = GenOption[];

export type Episode = {
  id: number;
  name: string;
  still_path: string | null;
  episode_number: number;
  overview: string;
  runtime: number | null;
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
export type SearchType = "multi" | "movie" | "tv" | "person";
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
export type AuthResponse = TokenResponse;
export interface SessionIdResponse {
  session_id: string;
  success: boolean;
}
export type LoginFormData = {
  username: string;
  password: string;
};
export interface UserDetails {
  id: number;
  username: string;
  background_image: string;
}

export type MediaOption = { value: MediaType; label: string };
export type ListType = "watchlist" | "favorite";
export interface ApiParams {
  gen?: string | number;
  sort_by?: string;
  releaseDateGte?: string;
  releaseDateLte?: string;
  voteAvgGte?: number;
  airDateLte?: string;
  airDateGte?: string;
}
export type ReleaseOption = {
  value: string;
  label: string;
};
export interface SortByOption {
  value: string;
  label: string;
}
export interface ActiveType {
  id: number;
  label: string;
  value: SearchType;
}
export type Filters = {
  selectedSortBy: SortByOption;
  activeType: ActiveType;
  selectedGens: GenOptions;
  rating: number;
  dateTo: ReleaseOption;
  dateFrom: ReleaseOption;
};
interface UserFavRequest {
  media_type: MediaType;
  media_id: number;
  favorite: boolean;
}
interface UserWatRequest {
  media_type: MediaType;
  media_id: number;
  watchlist: boolean;
}
export type UserListRequest = UserFavRequest | UserWatRequest;
export interface UserListResponse {
  status_code: number;
  status_message: string;
}
