import { Star } from "lucide-react";
import { makeImgUrl } from "../utils/makeImgUrl";
import { findGens } from "../utils/findGens";
import { Link } from "react-router-dom";
import type { GenOption, MovieListItem, TvListItem } from "../types";
import noPoster from "../assets/images/noPoster.webp";
import getMediaInfo from "../utils/getMediaInfo";
type Props = {
  result: MovieListItem | TvListItem;
  onSelect: () => void;
};
const MediaSearchCard = ({ result, onSelect }: Props) => {
  const { type, name, year, voteAvg } = getMediaInfo(result);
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
        <ul className="flex flex-wrap gap-2 py-4 text-sm [&>li+li]:before:mx-2 [&>li+li]:before:content-['·']">
          {voteAvg ? (
            <li className="flex">
              <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
              <p className="text-yellow-400">{voteAvg}</p>
            </li>
          ) : (
            <li>
              <p>Not rated</p>
            </li>
          )}
          <li>{year}</li>

          {findGens(type, result.genre_ids).map((item: GenOption) => (
            <li key={item.value}>{item.label}</li>
          ))}
        </ul>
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
