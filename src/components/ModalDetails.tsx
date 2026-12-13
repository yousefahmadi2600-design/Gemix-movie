import {
  Bookmark,
  Clapperboard,
  ExternalLink,
  Eye,
  Heart,
  Play,
  Star,
  X,
} from "lucide-react";
import { makeImgUrl } from "../utils/makeImgUrl";
import useMediaDetails from "../hooks/useMediaDetails";
import { useNavigate } from "react-router-dom";
import Button from "./ui/Button";
import { findGens } from "../utils/findGens";
import noBackdrop from "../assets/images/noBackdrop.webp";
import type { MixedMedia, MovieListItem, TvListItem } from "../types";
import EpisodeSection from "./EpisodeSection";
import getMediaInfo from "../utils/getMediaInfo";
import { useEffect } from "react";
type Props = {
  media: MixedMedia | MovieListItem | TvListItem;
  handleCloseMedia: () => void;
};
const ModalDetails = ({ media, handleCloseMedia }: Props) => {
  const { isMovie, type, name, year } = getMediaInfo(media);
  const { data: tvDetails } = useMediaDetails("tv", media.id, {
    enabled: !isMovie,
  });

  const navigate = useNavigate();
  const backdropUrl = media.backdrop_path
    ? makeImgUrl(media.backdrop_path)
    : noBackdrop;
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") handleCloseMedia();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleCloseMedia]);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="fixed inset-0 z-30 bg-black/40"
      onClick={handleCloseMedia}
    >
      <div className="relative z-40 h-full w-full overflow-y-auto pt-10">
        <div className="absolute top-16 right-70 z-50">
          <Button
            aria-label="Close"
            handleClick={() => {
              handleCloseMedia();
            }}
          >
            <X className="h-full w-full rounded-full stroke-gray-100 p-2" />
          </Button>
        </div>
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute left-1/2 w-250 -translate-x-1/2 overflow-hidden rounded-3xl bg-[#e4d9c9]"
        >
          <div
            className="h-130 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),#FFF3E1),
                url(${backdropUrl})
       `,
            }}
          >
            <div className="h-full w-full bg-black/10"></div>
          </div>
          <div className="-mt-30 mb-15 space-y-2 rounded-b-2xl px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold">{name}</h2>
              <Button aria-label="Close">
                <Clapperboard className="stroke-gray-100" />
              </Button>
            </div>
            <ul className="flex items-center gap-1 text-sm [&>li+li]:before:mx-2 [&>li+li]:before:content-['·']">
              {media.vote_average ? (
                <li className="flex space-x-1">
                  <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
                  <span className="font-bold text-yellow-400">
                    {media.vote_average.toFixed(1)}
                  </span>
                </li>
              ) : (
                <li className="font-bold text-yellow-400"></li>
              )}

              <li className="font-semibold">{year}</li>
            </ul>
            <ul className="flex gap-2 py-4">
              {findGens(type, media.genre_ids).map((genre) => (
                <li
                  key={genre.value}
                  className="bg-primary/70 flex h-7 items-center justify-center rounded-sm border border-gray-400 px-2 text-sm text-white"
                >
                  {genre.label}
                </li>
              ))}
            </ul>
            <p className="font-medium">{media.overview}</p>
            <div className="flex gap-2 border-b border-b-gray-600 py-8">
              <button className="bg-primary shadow-primary/70 hover:bg-primary/90 flex h-10 w-25 items-center justify-center rounded-3xl text-white shadow-lg hover:cursor-pointer">
                <Play /> Play
              </button>
              <Button aria-label="Add to watchlist">
                <Bookmark className="stroke-gray-800 p-0.5" />
              </Button>
              <Button aria-label="Add to favourites">
                <Heart className="stroke-gray-800 p-0.5" />
              </Button>
              <Button
                aria-label="Open details page"
                handleClick={() => {
                  navigate(`/mediaDetails/${type}/${media.id}`);
                }}
              >
                <ExternalLink className="stroke-gray-800 p-0.5" />
              </Button>
              <Button aria-label="Mark as watched">
                <Eye className="stroke-gray-800 p-0.5" />
              </Button>
            </div>
            {tvDetails && "name" in tvDetails && (
              <EpisodeSection tvDetails={tvDetails} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetails;
