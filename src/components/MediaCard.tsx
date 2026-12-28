import type { MixedMovie, MixedTv, MovieListItem, TvListItem } from "../types";
import { findGens } from "../utils/findGens";
import { makeImgUrl } from "../utils/makeImgUrl";
import noPoster from "../assets/images/noPoster.webp";
import getMediaInfo from "../utils/getMediaInfo";
type Props = {
  media: MixedMovie | MovieListItem | MixedTv | TvListItem;
};
const MediaCard = ({ media }: Props) => {
  const { type, name, year } = getMediaInfo(media);
  const posterUrl = media.poster_path
    ? makeImgUrl(media.poster_path)
    : noPoster;
  return (
    <div className="group my-4 aspect-2/4 rounded-xl hover:cursor-pointer">
      <div className="group-hover:shadow-primary border-primary h-5/6 w-full overflow-hidden rounded-xl shadow-lg transition-all duration-400 group-hover:border">
        <img
          alt={`${name} poster`}
          src={posterUrl}
          className="h-full w-full object-cover transition-all duration-200 group-hover:scale-110"
        />
      </div>
      <div className="pt-2 text-left">
        <p className="line-clamp-1 text-[15px] font-semibold text-gray-950">
          {name}
        </p>
        <p className="text-[12px] font-semibold text-gray-600 line-clamp-1">
          {findGens(type, media.genre_ids)[0]?.label}
          &nbsp;&middot;&nbsp;
          {year}
        </p>
      </div>
    </div>
  );
};

export default MediaCard;
