import { useState } from "react";
import type { MediaOptions } from "../../types";
import ReusableSelect from "../ui/ReusableSelect";
import { mediaOptions } from "../../constants/mediaOptions";
import useAuth from "../../hooks/useAuth";
import MediaCard from "../MediaCard";
import EmptyFavorites from "./EmptyFavorites";

const FavoriteSection = () => {
  const [selectedType, setSelectedType] = useState<MediaOptions>({
    value: "movie",
    label: "Movies",
  });
  const handleChangeOption = (option: MediaOptions) => {
    setSelectedType(option);
  };
  const { favoriteMovies, favoriteTvs } = useAuth();

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold">Favorites</h2>
          <p className="py-2 font-medium">
            The titles and people you love most.
          </p>
        </div>
        <ReusableSelect<MediaOptions>
          options={mediaOptions}
          handleChangeOption={handleChangeOption}
          defaultValue={selectedType}
        />
      </div>
      {selectedType.value === "tv" && favoriteTvs?.results.length === 0 && (
        <EmptyFavorites />
      )}
      {selectedType.value === "movie" &&
        favoriteMovies?.results.length === 0 && <EmptyFavorites />}
      {selectedType.value === "tv" &&
        favoriteTvs &&
        favoriteTvs.results.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {favoriteTvs.results.map((media) => (
              <MediaCard media={media} key={media.id} />
            ))}
          </div>
        )}

      {selectedType.value === "movie" &&
        favoriteMovies &&
        favoriteMovies.results.length > 0 && (
          <div className="mt-10 grid w-full grid-cols-7 gap-4">
            {favoriteMovies.results.map((media) => (
              <MediaCard media={media} key={media.id} />
            ))}
          </div>
        )}
    </>
  );
};

export default FavoriteSection;
