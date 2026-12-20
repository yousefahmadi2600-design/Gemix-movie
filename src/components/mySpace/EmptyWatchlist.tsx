import { BookmarkIcon, Search } from "lucide-react";

const EmptyWatchlist = () => {
  return (
    <div className="mt-10 flex h-100 w-full flex-col items-center justify-center rounded-3xl bg-red-100 text-center">
      <BookmarkIcon className="size-8 h-14 w-14 rounded-full border border-red-600 bg-red-300 fill-red-600 stroke-red-600 p-2" />
      <h3 className="pt-6 pb-4 text-4xl font-extrabold">
        Your watchlist is empty
      </h3>
      <p className="max-w-3/7 font-medium">
        Keep track of the movies and shows you want to watch - and the ones
        you're currently watching. We use your watchlist to build your personal
        TV calendar and tell you the moment a new episode drops.
      </p>
      <button className="bg-primary hover:bg-primary/90 shadow-primary my-7 flex w-50 items-center justify-center gap-2 rounded-3xl py-2 text-white shadow-sm transition-all duration-200 hover:cursor-pointer">
        <Search />
        Browse titles
      </button>
    </div>
  );
};

export default EmptyWatchlist;
