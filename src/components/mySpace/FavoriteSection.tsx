import { useState } from "react";
import type { MediaOption } from "../../types";
import { mediaOptions } from "../../constants/mediaOptions";
import MediaCard from "../MediaCard";
import EmptyFavorites from "./EmptyFavorites";
import useAccountList from "../../hooks/useAccountList";
import useAuth from "../../hooks/useAuth";
import BaseSelect from "../ui/BaseSelect";
import { getReusableSelectStyles } from "../../utils/selectStyles/getReusableSelectStyles";
import MediaCardSkeleton from "../skeleton/MediaCardSkeleton";

const FavoriteSection = () => {
  const { session } = useAuth();
  const [selectedType, setSelectedType] = useState<MediaOption>({
    value: "movie",
    label: "Movies",
  });
  const handleChangeOption = (option: MediaOption) => {
    setSelectedType(option);
  };
  const favoriteMoviesQ = useAccountList("movie", "favorite", session);
  const favoriteMovies = favoriteMoviesQ.data?.results;
  const favoriteTvsQ = useAccountList("tv", "favorite", session);
  const favoriteTvs = favoriteTvsQ.data?.results;
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold">Favorites</h2>
          <p className="py-2 font-medium">
            The titles and people you love most.
          </p>
        </div>
        <BaseSelect<MediaOption>
          options={mediaOptions}
          handleChangeOption={handleChangeOption}
          defaultValue={selectedType}
          customStyles={getReusableSelectStyles<MediaOption>()}
        />
      </div>
      {selectedType.value === "tv" && favoriteTvs?.length === 0 && (
        <EmptyFavorites />
      )}
      {selectedType.value === "movie" && favoriteMovies?.length === 0 && (
        <EmptyFavorites />
      )}
      {selectedType.value === "tv" && favoriteTvs && favoriteTvs.length > 0 && (
        <div className="mt-10 grid w-full grid-cols-7 gap-4">
          {favoriteTvsQ.isLoading
            ? [1, 2, 3, 4, 5, 6, 7].map((item) => (
                <MediaCardSkeleton key={item} />
              ))
            : favoriteTvs.map((media) => (
                <MediaCard media={media} key={media.id} />
              ))}
        </div>
      )}

      {selectedType.value === "movie" &&
        favoriteMovies &&
        favoriteMovies.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {favoriteMovies.map((media) => (
              <MediaCard media={media} key={media.id} />
            ))}
          </div>
        )}
    </>
  );
};

export default FavoriteSection;
