import type { MovieListItem, TvListItem } from "../types";
import { findGens } from "../utils/findGens";
import { makeImgUrl } from "../utils/makeImgUrl";
import noPoster from "../assets/images/noPoster.webp";
type Props = {
  media: MovieListItem | TvListItem;
};
const MediaCard = ({ media }: Props) => {
  const name = "title" in media ? media.title : media.name;
  return (
    <div className="group my-4 h-80 rounded-xl hover:cursor-pointer">
      <div className="group-hover:shadow-primary border-primary h-5/6 w-full overflow-hidden rounded-xl shadow-lg transition-all duration-400 group-hover:border">
        {media && (
          <img
            alt={`${name} poster`}
            src={media.poster_path ? makeImgUrl(media.poster_path) : noPoster}
            className="h-full w-full transition-all duration-200 group-hover:scale-110"
          />
        )}
      </div>
      <div className="pt-2">
        <p className="line-clamp-1 text-[15px] font-semibold text-gray-950">
          {name}
        </p>
        <p className="text-[12px] font-semibold text-gray-600">
          {
            findGens(
              "release_date" in media ? "movie" : "tv",
              media.genre_ids,
            )[0]?.label
          }
          &nbsp;&middot;&nbsp;
          {"release_date" in media
            ? media.release_date.slice(0, 4)
            : media.first_air_date.slice(0, 4)}
        </p>
      </div>
    </div>
  );
};

export default MediaCard;
