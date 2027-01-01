import { useState } from "react";
import CardSlider from "../components/ui/CardSlider";
import useMediasByParams from "../hooks/useMediasByParams";
import TrendSlide from "../components/TrendSlide";
import { movieGenOptions } from "../constants/genres";
import type { GenOption } from "../types";
import RowSlide from "../components/ui/RowSlide";
import BaseSelect from "../components/ui/BaseSelect";
import { getSliderSelectStyles } from "../utils/selectStyles/getSliderSelectStyles";
import useScrollTop from "../hooks/useScrollTop";
const Movies = () => {
  const [genSelect, setGenSelect] = useState<GenOption>({
    value: 28,
    label: "Action",
  });
  const { data: mediasByGen, isLoading } = useMediasByParams("movie", {
    gen: genSelect.value,
  });
  useScrollTop();
  return (
    <main className="container mx-auto pt-16">
      <h1 className="sr-only">Movies</h1>
      <div>
        <TrendSlide mediaType="movie" />
        <CardSlider isLoading={isLoading} list={mediasByGen?.results}>
          <BaseSelect<GenOption>
            options={movieGenOptions}
            defaultValue={genSelect}
            handleChangeOption={(option: GenOption) => setGenSelect(option)}
            customStyles={getSliderSelectStyles<GenOption>()}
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
