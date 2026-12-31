import { useParams } from "react-router-dom";
import { makeImgUrl } from "../utils/makeImgUrl";
import useMediaDetails from "../hooks/useMediaDetails";
import useSimilarMedias from "../hooks/useSimilarMedias";
import CardSlider from "../components/ui/CardSlider";
import useMediasByParams from "../hooks/useMediasByParams";
import { Bookmark, ChevronDown, Heart, Play, Star } from "lucide-react";
import Button from "../components/ui/Button";
import { useQuery } from "@tanstack/react-query";
import { getMediaCredits } from "../services/getMediaCredits";
import { useEffect, useState } from "react";
import useEpisodes from "../hooks/useEpisodes";
import EpisodeCard from "../components/EpisodeCard";
import type { MediaType, SeasonOption } from "../types";
import noBackdrop from "../assets/images/noBackdrop.webp";
import CreditsSection from "../mediaDetails/CreditsSection";
import getMediaInfo from "../utils/getMediaInfo";
import BaseSelect from "../components/ui/BaseSelect";
import { getReusableSelectStyles } from "../utils/selectStyles/getReusableSelectStyles";
import useAccountList from "../hooks/useAccountList";
import useAuth from "../hooks/useAuth";
import useToggleListItem from "../hooks/useToggleListItem";
import toast from "react-hot-toast";
import useAccount from "../hooks/useAccount";
const MediaDetails = () => {
  const { mediaType, id } = useParams();
  const mediaId = Number(id);
  const isMediaType = (value: string | undefined): value is MediaType =>
    value === "movie" || value === "tv";
  if (!isMediaType(mediaType) || !id) {
    return;
  }
  const { data: media } = useMediaDetails(mediaType, mediaId);
  const isMovie = media && "title" in media;
  const { data: similarMedias } = useSimilarMedias(mediaType, mediaId);
  const { data: mediasByGen } = useMediasByParams(
    mediaType,
    { gen: media?.genres[0]?.id ?? "" },
    { enabled: media?.genres[0]?.name ? true : false },
  );
  const {
    data: mediaCredits,
    isError,
    isLoading,
  } = useQuery({
    queryFn: () => getMediaCredits(mediaType, mediaId),
    queryKey: ["mediaCredits", mediaId],
  });
  const [selectedSeason, setSelectedSeason] = useState<SeasonOption>({
    value: 1,
    label: "Season 1",
  });
  useEffect(
    () =>
      setSelectedSeason({
        value: 1,
        label: "Season 1",
      }),
    [media?.id],
  );
  const handleChangeOption = (option: SeasonOption): void => {
    setSelectedSeason(option);
  };
  const seasonOptions = Array.from(
    {
      length:
        media && "number_of_seasons" in media ? media.number_of_seasons : 0,
    },
    (_, index) => ({ value: index + 1, label: `Season ${index + 1}` }),
  );
  const { data: episodes } = useEpisodes(mediaId, selectedSeason.value, {
    enabled: media ? true : false && mediaType === "tv",
  });
  const convertHour = (min: number): string => {
    const hour = Math.trunc(min / 60);
    const rest = (min - hour * 60).toFixed(0);
    return `${hour}h ${Number(rest) === 0 ? `` : `${rest}m`}`;
  };
  const [isAllEpisodesVisible, setIsAllEpisodesVisible] =
    useState<boolean>(false);
  const backdropUrl = media?.backdrop_path
    ? makeImgUrl(media.backdrop_path)
    : noBackdrop;
  const { session } = useAuth();
  const favoritesQ = useAccountList(mediaType, "favorite", session);
  const [isFavorite, setIsFavorite] = useState(false);

  const watchlistQ = useAccountList(mediaType, "watchlist", session);

  const [isWatchlist, setIsWatchlist] = useState(false);
  useEffect(() => {
    const favoriteIds = new Set(
      favoritesQ.data?.results.map(
        (item) => `${"name" in item ? "tv" : "movie"}-${item.id}`,
      ),
    );
    setIsFavorite(favoriteIds.has(`${mediaType}-${mediaId}`));
  }, [favoritesQ.data?.results]);
  useEffect(() => {
    const watchlistIds = new Set(
      watchlistQ.data?.results.map(
        (item) => `${"name" in item ? "tv" : "movie"}-${item.id}`,
      ),
    );
    setIsWatchlist(watchlistIds.has(`${mediaType}-${mediaId}`));
  }, [watchlistQ.data?.results]);
  const { data: account } = useAccount(session);
  const favMutation = useToggleListItem("favorite", account?.id!, session!);
  const watMutation = useToggleListItem("watchlist", account?.id!, session!);
  console.log(watchlistQ.data?.results);

  return (
    <main>
      <div
        className="relative h-180 w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),white),
                url(${backdropUrl})
       `,
        }}
      >
        <div className="h-full w-full bg-black/10"></div>
        {!isLoading && !isError && (
          <div className="absolute top-4/10 left-1/20 w-100 text-white">
            <h1 className="w-full py-10 text-center text-5xl">
              {isMovie ? media.title : media?.name}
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
                        media_type: mediaType,
                        media_id: mediaId,
                        watchlist: !isWatchlist,
                      },
                      {
                        onSuccess: () => {
                          toast.success("added");
                          watchlistQ.refetch();
                        },
                        onError: () => {
                          toast.error("failed");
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
                        media_type: mediaType,
                        media_id: mediaId,
                        favorite: !isFavorite,
                      },
                      {
                        onSuccess: () => {
                          toast.success("added");
                          favoritesQ.refetch();
                        },
                        onError: () => {
                          toast.error("failed");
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
        )}
      </div>
      <div className="container mx-auto">
        <div>
          <h2 className="py-5 text-3xl font-bold">Overview</h2>
          <h3 className="font-semibold">{media?.overview}</h3>
        </div>
        {!isMovie && (
          <div className="py-5">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-semibold">Episodes</h2>
              <BaseSelect<SeasonOption>
                options={seasonOptions}
                defaultValue={selectedSeason}
                handleChangeOption={handleChangeOption}
                customStyles={getReusableSelectStyles<SeasonOption>()}
              />
            </div>
            <div className="my-5 grid grid-cols-2 gap-3 px-4">
              {isAllEpisodesVisible
                ? episodes?.episodes?.map((episode) => (
                    <EpisodeCard key={episode.id} episode={episode} />
                  ))
                : episodes?.episodes
                    ?.slice(0, 20)
                    ?.map((episode) => (
                      <EpisodeCard key={episode.id} episode={episode} />
                    ))}
            </div>
            {episodes && episodes.episodes.length > 20 ? (
              <button
                onClick={() => setIsAllEpisodesVisible(!isAllEpisodesVisible)}
                className="hover:bg-primary/60 hover:shadow-primary hover:text-cream my-4 ml-3 flex h-9 w-44 items-center justify-center gap-2 rounded-full border border-gray-400 shadow-md transition-all duration-200 hover:cursor-pointer"
              >
                {isAllEpisodesVisible ? "Less Episodes" : "All Episodes"}
                <ChevronDown className="hover:stroke-cream" />
              </button>
            ) : null}
          </div>
        )}
        {mediaCredits && (
          <CreditsSection mediaCredits={mediaCredits.cast} title="Top Cast" />
        )}
        {mediaCredits && (
          <CreditsSection mediaCredits={mediaCredits.crew} title="Top Crew" />
        )}
        <CardSlider list={similarMedias?.results}>
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">More Like This</h2>
          </div>
        </CardSlider>
        <CardSlider list={mediasByGen?.results}>
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">You Might Like</h2>
          </div>
        </CardSlider>
      </div>
    </main>
  );
};

export default MediaDetails;
