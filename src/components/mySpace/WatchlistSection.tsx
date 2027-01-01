import { useState } from "react";
import { mediaOptions } from "../../constants/mediaOptions";
import type { MediaOption } from "../../types";
import useAuth from "../../hooks/useAuth";
import EmptyWatchlist from "./EmptyWatchlist";
import MediaCard from "../MediaCard";
import useAccountList from "../../hooks/useAccountList";
import BaseSelect from "../ui/BaseSelect";
import { getReusableSelectStyles } from "../../utils/selectStyles/getReusableSelectStyles";
import MediaCardSkeleton from "../skeleton/MediaCardSkeleton";

const WatchlistSection = () => {
  const [selectedType, setSelectedType] = useState<MediaOption>({
    value: "movie",
    label: "Movies",
  });
  const handleChangeOption = (option: MediaOption) => {
    setSelectedType(option);
  };
  const { session } = useAuth();
  const watchlistMovieQ = useAccountList("movie", "watchlist", session);
  const watchlistMovie = watchlistMovieQ.data?.results;
  const watchlistTvQ = useAccountList("tv", "watchlist", session);
  const watchlistTv = watchlistTvQ.data?.results;
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold">Your Watchlist</h2>
          <p className="py-2 font-medium">
            Movies and shows you're planning to watch.
          </p>
        </div>
        <BaseSelect<MediaOption>
          options={mediaOptions}
          handleChangeOption={handleChangeOption}
          defaultValue={selectedType}
          customStyles={getReusableSelectStyles<MediaOption>()}
        />
      </div>

      {selectedType.value === "movie" && watchlistMovie?.length === 0 && (
        <EmptyWatchlist />
      )}
      {selectedType.value === "tv" && watchlistTv?.length === 0 && (
        <EmptyWatchlist />
      )}
      {selectedType.value === "movie" &&
        watchlistMovie &&
        watchlistMovie.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {watchlistMovieQ.isLoading
              ? [1, 2, 3, 4, 5, 6, 7].map((item) => (
                  <MediaCardSkeleton key={item} />
                ))
              : watchlistMovie.map((media) => (
                  <MediaCard media={media} key={media.id} />
                ))}
          </div>
        )}
      {selectedType.value === "tv" && watchlistTv && watchlistTv.length > 0 && (
        <div className="mt-10 grid w-full grid-cols-7 gap-4">
          {watchlistTvQ.isLoading
            ? [1, 2, 3, 4, 5, 6, 7].map((item) => (
                <MediaCardSkeleton key={item} />
              ))
            : watchlistTv.map((media) => (
                <MediaCard media={media} key={media.id} />
              ))}
        </div>
      )}
    </>
  );
};

export default WatchlistSection;
