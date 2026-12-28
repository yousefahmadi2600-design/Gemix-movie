import { useState } from "react";
import { mediaOptions } from "../../constants/mediaOptions";
import type { MediaOption } from "../../types";
import useAuth from "../../hooks/useAuth";
import EmptyWatchlist from "./EmptyWatchlist";
import MediaCard from "../MediaCard";
import useAccountList from "../../hooks/useAccountList";
import BaseSelect from "../ui/BaseSelect";
import { getReusableSelectStyles } from "../../utils/selectStyles/getReusableSelectStyles";

const WatchlistSection = () => {
  const [selectedType, setSelectedType] = useState<MediaOption>({
    value: "movie",
    label: "Movies",
  });
  const handleChangeOption = (option: MediaOption) => {
    setSelectedType(option);
  };
  const { session } = useAuth();
  const { data: watchlistMovie } = useAccountList(
    "movie",
    "watchlist",
    session,
  );
  const { data: watchlistTv } = useAccountList("tv", "watchlist", session);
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

      {selectedType.value === "movie" &&
        watchlistMovie?.results.length === 0 && <EmptyWatchlist />}
      {selectedType.value === "tv" && watchlistTv?.results.length === 0 && (
        <EmptyWatchlist />
      )}
      {selectedType.value === "movie" &&
        watchlistMovie &&
        watchlistMovie.results.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {watchlistMovie.results.map((media) => (
              <MediaCard media={media} key={media.id} />
            ))}
          </div>
        )}
      {selectedType.value === "tv" &&
        watchlistTv &&
        watchlistTv.results.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {watchlistTv.results.map((media) => (
              <MediaCard media={media} key={media.id} />
            ))}
          </div>
        )}
    </>
  );
};

export default WatchlistSection;
