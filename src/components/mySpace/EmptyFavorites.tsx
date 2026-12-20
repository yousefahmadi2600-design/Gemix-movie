import { Heart, Search } from "lucide-react";

const EmptyFavorites = () => {
  return (
    <div className="mt-10 flex h-100 w-full flex-col items-center justify-center rounded-3xl bg-red-100 text-center">
      <Heart className="size-8 h-14 w-14 rounded-full border border-red-600 bg-red-300 fill-red-600 stroke-red-600 p-2" />
      <h3 className="pt-6 pb-4 text-4xl font-extrabold">No favorites yet</h3>
      <p className="max-w-3/7">
        Mark the movies, shows and people you love. Your favorites are what we
        blend into the personal recommendations on your For You page.
      </p>
      <button className="bg-primary hover:bg-primary/90 shadow-primary my-7 flex w-50 items-center justify-center gap-2 rounded-3xl py-2 text-white shadow-sm transition-all duration-200 hover:cursor-pointer">
        <Search /> Browse titles
      </button>
    </div>
  );
};

export default EmptyFavorites;
