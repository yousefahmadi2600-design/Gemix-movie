import { useEffect, useState } from "react";
import useAccountList from "./useAccountList";
import useAuth from "./useAuth";
import type { MediaType } from "../types";

const useMediaStatus = (mediaType: MediaType, mediaId: number) => {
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

  return { isFavorite, isWatchlist, favoritesQ, watchlistQ };
};

export default useMediaStatus;
