import type {
  MediaType,
  MovieDetails,
  MovieListItem,
  TvDetails,
  TvListItem,
} from "../types";
type Properties = {
  name: string;
  type: MediaType;
  year: string;
  isMovie: boolean;
  voteAvg: string | null;
};
const getMediaInfo = (
  media: MovieListItem | TvListItem | TvDetails | MovieDetails,
): Properties => {
  const isMovie = "title" in media;
  const name = isMovie ? media.title : media.name;
  const type = isMovie ? "movie" : "tv";
  const date = isMovie ? media.release_date : media.first_air_date;
  const voteAvg = media.vote_average ? media.vote_average.toFixed(1) : null;
  const year = date ? date.slice(0, 4) : "";
  return { name, type, year, isMovie, voteAvg };
};
export default getMediaInfo;
