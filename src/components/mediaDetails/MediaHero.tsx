import { Bookmark, Heart, Play, Star } from "lucide-react";
import type { MovieDetails, TvDetails } from "../../types";
import getMediaInfo from "../../utils/getMediaInfo";
import { makeImgUrl } from "../../utils/makeImgUrl";
import noBackdrop from "../../assets/images/noBackdrop.webp";
import Button from "../ui/Button";
import useAuth from "../../hooks/useAuth";
import useAccount from "../../hooks/useAccount";
import useToggleListItem from "../../hooks/useToggleListItem";
import toast from "react-hot-toast";
import MediaHeroSkeleton from "../skeleton/MediaHeroSkeleton";
type Props = {
  media: MovieDetails | TvDetails | undefined;
  isError: boolean;
  isLoading: boolean;
  mediaId: number;
  favRefetch: () => void;
  watRefetch: () => void;
  isFavorite: boolean;
  isWatchlist: boolean;
};
const MediaHero = ({
  media,
  // isError,
  isLoading,
  mediaId,
  isFavorite,
  isWatchlist,
  watRefetch,
  favRefetch,
}: Props) => {
  const isMovie = media && "title" in media;
  const backdropUrl = media?.backdrop_path
    ? makeImgUrl(media.backdrop_path)
    : noBackdrop;
  const convertHour = (min: number): string => {
    const hour = Math.trunc(min / 60);
    const rest = (min - hour * 60).toFixed(0);
    return `${hour}h ${Number(rest) === 0 ? `` : `${rest}m`}`;
  };
  const { session } = useAuth();
  const { data: account } = useAccount(session);
  const favMutation = useToggleListItem("favorite", account?.id!, session!);
  const watMutation = useToggleListItem("watchlist", account?.id!, session!);

  return isLoading ? (
    <MediaHeroSkeleton />
  ) : (
    <div
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),white),
                url(${backdropUrl})
       `,
      }}
    >
      <div className="h-full w-full bg-black/10"></div>
      {
        <div className="absolute top-4/10 left-1/20 w-100 text-white">
          <h1 className="w-full py-10 text-center text-5xl">
            {isMovie ? media?.title : media?.name}
          </h1>
          <p className="pb-2">{media?.tagline}</p>
          <ul className="flex gap-2 py-4 font-semibold [&>li+li]:before:mx-2 [&>li+li]:before:content-['·']">
            {media && getMediaInfo(media).voteAvg ? (
              <li className="flex gap-1 text-yellow-400">
                <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
                {getMediaInfo(media).voteAvg}
              </li>
            ) : (
              <li className="flex gap-1 text-yellow-400">Not rated</li>
            )}
            <li>
              <span>{media && getMediaInfo(media).year}</span>
            </li>
            <li>
              <span>
                {!isMovie
                  ? `${media?.number_of_seasons} seasons`
                  : media.runtime
                    ? convertHour(media.runtime)
                    : null}
              </span>
            </li>
          </ul>
          <ul className="flex gap-2 py-4">
            {media?.genres?.map((gen) => (
              <li
                key={gen.id}
                className="bg-primary/70 flex h-7 items-center justify-center rounded-sm border border-gray-400 px-2 text-sm text-white"
              >
                {gen.name}
              </li>
            ))}
          </ul>
          <div className="flex gap-2 py-6 text-black">
            <button className="bg-primary hover:bg-primary/90 shadow-primary/70 flex h-10 w-25 items-center justify-center rounded-3xl text-white shadow-lg hover:cursor-pointer">
              <Play /> Play
            </button>
            <Button
              handleClick={() => {
                if (session && account) {
                  watMutation.mutate(
                    {
                      media_type: isMovie ? "movie" : "tv",
                      media_id: mediaId,
                      watchlist: !isWatchlist,
                    },
                    {
                      onSuccess: () => {
                        toast.success(
                          `${isMovie ? media.title : media?.name} ${isWatchlist ? "deleted from your watchlist" : "added to your watchlist"}`,
                        );
                        watRefetch();
                      },
                      onError: () => {
                        toast.error("Something went wrong. Please try again.");
                      },
                    },
                  );
                } else {
                  toast.error("Please login first.");
                }
              }}
            >
              <Bookmark
                className={`${isWatchlist ? "fill-primary stroke-primary" : "stroke-gray-200"} p-0.5`}
              />
            </Button>
            <Button
              handleClick={() => {
                if (session && account) {
                  favMutation.mutate(
                    {
                      media_type: isMovie ? "movie" : "tv",
                      media_id: mediaId,
                      favorite: !isFavorite,
                    },
                    {
                      onSuccess: () => {
                        toast.success(
                          `${isMovie ? media.title : media?.name} ${isFavorite ? "removed from your favorites" : "added to your favorites"}`,
                        );
                        favRefetch();
                      },
                      onError: () => {
                        toast.error("Something went wrong. Please try again.");
                      },
                    },
                  );
                } else {
                  toast.error("Please login first.");
                }
              }}
            >
              <Heart
                className={`${isFavorite ? "fill-primary stroke-primary" : "stroke-gray-200"} p-0.5`}
              />
            </Button>
          </div>
        </div>
      }
    </div>
  );
};

export default MediaHero;
