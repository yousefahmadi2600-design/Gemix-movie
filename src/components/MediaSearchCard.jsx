import { Star } from "lucide-react";
import { makeImgUrl } from "../utils/makeImgUrl";
import { findGens } from "../utils/fineGens";
import { Link } from "react-router-dom";

const MediaSearchCard = ({ result, mediaType, setIsSearchOpen }) => {
  const type = result.media_type || mediaType;
  const name = result.name || result.title;
  return (
    <Link
      to={`/mediaDetails/${type}/${result.id}`}
      onClick={() => setIsSearchOpen(false)}
      className="hover:bg-primary/50 group hover:text-cream flex gap-5 rounded-xl p-2 transition-all duration-200"
    >
      <img
        src={makeImgUrl(result.poster_path)}
        className="h-20 w-13 rounded-md"
      />
      <div className="flex-1">
        <h2>{name}</h2>
        <div className="flex flex-wrap gap-2 py-4 text-sm">
          <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
          <h3 className="text-yellow-400">{result.vote_average?.toFixed(1)}</h3>
          &nbsp;&middot;&nbsp;
          {result.release_date
            ? result.release_date.slice(0, 4)
            : result.first_air_date?.slice(0, 4)}
          {findGens(type, result.genre_ids).map((item) => (
            <h3 key={item.id}>&nbsp;&middot;&nbsp;{item.name}</h3>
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
