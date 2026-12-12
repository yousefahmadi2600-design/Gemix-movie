import { useState } from "react";
import CardSlider from "../components/ui/CardSlider";
import SliderSelect from "../components/ui/SliderSelect";
import useMediasByGen from "../hooks/useMediasByGen";
import TrendSlide from "../components/TrendSlide";
import { movieGenOptions } from "../../constants/genres";
import type { GenOption } from "../types";
import RowSlide from "../components/RowSlide";
const Movies = () => {
  const [genSelect, setGenSelect] = useState<GenOption>({
    value: 28,
    label: "Action",
  });
  const { data: mediasByGen } = useMediasByGen("movie", genSelect.label);

  return (
    <main className="pt-16">
      <h1 className="sr-only">Movies</h1>
      <div className="container mx-auto">
        <TrendSlide mediaType="movie" />
        <CardSlider list={mediasByGen?.results}>
          <SliderSelect<GenOption>
            options={movieGenOptions}
            selected={genSelect}
            setSelected={setGenSelect}
          />
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold"> Movies</h2>
          </div>
        </CardSlider>
        <RowSlide title="Now Playing Movies" endpoint="movie/now_playing" />
        <RowSlide title="Top Rated Movies" endpoint="movie/top_rated" />
        <RowSlide title="Popular Movies" endpoint="movie/popular" />
        <RowSlide title="Upcoming Movies" endpoint="movie/upcoming" />
      </div>
    </main>
  );
};

export default Movies;
