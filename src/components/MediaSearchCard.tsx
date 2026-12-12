import { Star } from "lucide-react";
import { makeImgUrl } from "../utils/makeImgUrl";
import { findGens } from "../utils/findGens";
import { Link } from "react-router-dom";
import type { GenOption, MovieListItem, TvListItem } from "../types";
import noPoster from "../assets/images/noPoster.webp";
type Props = {
  result: MovieListItem | TvListItem;
  onSelect: () => void;
};
const MediaSearchCard = ({ result, onSelect }: Props) => {
  const type = "release_date" in result ? "movie" : "tv";
  const name = "name" in result ? result.name : result.title;
  return (
    <Link
      to={`/mediaDetails/${type}/${result.id}`}
      onClick={onSelect}
      className="hover:bg-primary/50 group hover:text-cream flex gap-5 rounded-xl p-2 transition-all duration-200"
    >
      <img
        alt={`${name} poster`}
        src={result.poster_path ? makeImgUrl(result.poster_path) : noPoster}
        className="h-20 w-13 rounded-md"
      />
      <div className="flex-1">
        <h2>{name}</h2>
        <div className="flex flex-wrap gap-2 py-4 text-sm">
          <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
          <span className="text-yellow-400">
            {result.vote_average.toFixed(1)}
          </span>
          &nbsp;&middot;&nbsp;
          {"release_date" in result
            ? result.release_date.slice(0, 4)
            : result.first_air_date.slice(0, 4)}
          {findGens(type, result.genre_ids).map((item: GenOption) => (
            <span key={item.value}>&nbsp;&middot;&nbsp;{item.label}</span>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-center rounded-md border border-gray-500 px-2 text-[10px] font-semibold capitalize group-hover:border-white">
          {type}
        </div>
      </div>
    </Link>
  );
};

export default MediaSearchCard;
