import {
  Bookmark,
  CalendarDays,
  Heart,
  SlidersHorizontal,
  TrendingUp,
  Users,
} from "lucide-react";
import GridItem from "./GridItem";

const Footer = () => {
  return (
    <footer className="bg-primary mt-10 p-10 text-white">
      <div>
        <h2 className="text-3xl font-bold">
          Gemix - Discover Free Movies & TV Shows
        </h2>
        <p className="my-4">
          Gemix is a movie and TV show discovery app. Browse details, cast and
          ratings for your favourite titles. Gemix is for discovery only and
          does not offer streaming.
        </p>
        <p className="mb-4">
          Browse movies and TV shows, see what is trending, check the TV
          calendar for this week's new episodes, or filter the whole library by
          genre, year and streaming service in Explore.
        </p>
      </div>
      <div>
        <h2 className="pb-3 text-2xl font-semibold">
          What you can do on Gemix
        </h2>
        <div className="grid grid-cols-3 gap-y-4">
          <GridItem
            icon={<TrendingUp />}
            title="See what's trnding"
            details="Daily and weekly trending movies and TV shows."
          />
          <GridItem
            icon={<CalendarDays />}
            title={"TV Calendar"}
            details="Check which episodes air this week."
          />
          <GridItem
            icon={<Bookmark />}
            title="Your own lists"
            details="A free account adds a watchlist, favourites, resume across devices, new-episode alerts, recommendations and achievements."
          />
          <GridItem
            icon={<SlidersHorizontal />}
            title="Explore Whit Filters"
            details="Filter by genre, year and streaming service."
          />
          <GridItem
            icon={<Users />}
            title="Cast and Details"
            details="Open any title or person to see full details and credits."
          />
          <GridItem
            icon={<Heart />}
            title="Your Favourites"
            details="Save titles you like to come back to later."
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
