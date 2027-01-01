import { Bookmark, Heart, RefreshCcw, UserSquare } from "lucide-react";
import useAccount from "../hooks/useAccount";
import useAuth from "../hooks/useAuth";
import { makeImgUrl } from "../utils/makeImgUrl";
import React, { useState } from "react";
import FavoriteSection from "../components/mySpace/FavoriteSection";
import WatchlistSection from "../components/mySpace/WatchlistSection";
import useAccountList from "../hooks/useAccountList";
import useScrollTop from "../hooks/useScrollTop";

const MySpace = () => {
  useScrollTop();
  const { session } = useAuth();
  const { data: account } = useAccount(session);
  const [activeList, setActiveList] = useState<string>("Watchlist");
  const favoriteMovies = useAccountList("movie", "favorite", session);
  const favoriteTvs = useAccountList("tv", "favorite", session);
  const totalFavorites =
    favoriteMovies.data && favoriteTvs.data
      ? favoriteMovies.data.total_results + favoriteTvs.data.total_results
      : null;
  const watchlistMovie = useAccountList("movie", "watchlist", session);
  const watchlistTv = useAccountList("tv", "watchlist", session);
  const totalWatchlist =
    watchlistMovie.data && watchlistTv.data
      ? watchlistMovie.data.total_results + watchlistTv.data.total_results
      : null;

  const navList: {
    name: "Watchlist" | "Favorites";
    icon: React.ReactNode;
    length: number | null;
    onRefetch: () => void;
    isLoading: boolean;
    isError: boolean;
    isSuccess: boolean;
  }[] = [
    {
      icon: <Bookmark className="size-5 fill-white" />,
      name: "Watchlist",
      length: totalWatchlist,
      onRefetch: () => {
        watchlistMovie.refetch;
        watchlistTv.refetch;
      },
      isLoading: watchlistMovie.isLoading || watchlistTv.isLoading,
      isError: watchlistMovie.isError || watchlistTv.isError,
      isSuccess: watchlistMovie.isSuccess || watchlistTv.isSuccess,
    },
    {
      icon: <Heart className="size-5 fill-white" />,
      name: "Favorites",
      length: totalFavorites,
      onRefetch: () => {
        favoriteMovies.refetch;
        favoriteTvs.refetch;
      },
      isLoading: favoriteMovies.isLoading || favoriteTvs.isLoading,
      isError: favoriteMovies.isError || favoriteTvs.isError,
      isSuccess: favoriteMovies.isSuccess || favoriteTvs.isSuccess,
    },
  ];
  return (
    <main className="pt-20">
      <section className="container mx-auto flex w-full gap-4 py-10">
        <div className="flex items-center">
          {account && account.background_image !== "" && (
            <img
              className="h-30 w-30 rounded-full object-cover"
              src={makeImgUrl(account.background_image)}
              alt="background_image"
            />
          )}
          {account?.background_image === "" && (
            <div className="flex h-30 w-30 items-center justify-center rounded-full bg-blue-500">
              <UserSquare className="size-9 stroke-white" />
            </div>
          )}
        </div>
        <div>
          <h2 className="text-sm font-semibold">YOUR SPACE</h2>
          <h1 className="py-3 text-5xl font-extrabold">{account?.username}</h1>
          <ul className="flex gap-3 font-medium [&>li+li]:before:mx-2 [&>li+li]:before:content-['·']">
            <li className="flex items-center gap-1">
              {totalFavorites === null ? "_" : totalFavorites} in watchlist
            </li>
            <li className="flex items-center gap-1">
              {totalWatchlist === null ? "_" : totalWatchlist} favorites
            </li>
          </ul>
        </div>
      </section>
      <section className="bg-primary text-cream flex h-14 w-full items-center">
        <div className="container mx-auto">
          <ul className="flex gap-8">
            {navList.map((item) => (
              <li
                key={item.name}
                className={activeList === item.name ? "border-b-3" : ""}
              >
                <button
                  className="flex gap-2 py-2 hover:cursor-pointer"
                  onClick={() => {
                    if (item.isError) {
                      item.onRefetch();
                      return;
                    }

                    if (item.isSuccess) {
                      setActiveList(item.name);
                    }
                  }}
                >
                  {item.icon}
                  <p>{item.name}</p>

                  {item.isLoading && <span>Loading...</span>}

                  {item.isError && <RefreshCcw className="size-4" />}

                  {item.isSuccess && (
                    <span className="h-6 w-6 rounded-full bg-red-700">
                      {item.length}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container mx-auto py-8">
        {activeList === "Watchlist" && <WatchlistSection />}
        {activeList === "Favorites" && <FavoriteSection />}
      </section>
    </main>
  );
};

export default MySpace;
