import { makeImgUrl } from "../utils/makeImgUrl";
import type { Episode } from "../types";
import noBackdrop from "../assets/images/noBackdrop.webp";
type Props = {
  episode: Episode;
};
const EpisodeCard = ({ episode }: Props) => {
  return (
    <div className="hover:bg-primary/60 hover:shadow-primary/70 hover:text-cream flex gap-6 rounded-xl p-2 transition-all duration-200 hover:shadow-md">
      <img
        alt={""}
        src={episode.still_path ? makeImgUrl(episode.still_path) : noBackdrop}
        className="h-24 w-40 shrink-0 rounded-xl object-cover"
      />
      <div className="flex-1 min-w-0 py-2">
        <h2 className="flex gap-2">
          <span className="mr-2">{episode.episode_number}</span>
          <span className="min-w-0 truncate">{episode.name}</span>
        </h2>
        <p className="line-clamp-2">{episode.overview}</p>
      </div>
      {episode.runtime ? (
        <div className="shrink-0 pt-4 text-sm whitespace-nowrap">
          {episode.runtime} min
        </div>
      ) : null}
    </div>
  );
};

export default EpisodeCard;
