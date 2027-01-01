import { useState } from "react";
import CardSlider from "../components/ui/CardSlider";
import useMediasByParams from "../hooks/useMediasByParams";
import TrendSlide from "../components/TrendSlide";
import { tvGenOptions } from "../constants/genres";
import type { GenOption } from "../types";
import RowSlide from "../components/ui/RowSlide";
import BaseSelect from "../components/ui/BaseSelect";
import { getSliderSelectStyles } from "../utils/selectStyles/getSliderSelectStyles";
import useScrollTop from "../hooks/useScrollTop";

const Tvs = () => {
  const [genSelect, setGenSelect] = useState<GenOption>({
    value: 10751,
    label: "Family",
  });
  const { data: mediasByGen, isLoading: mediasByGenIsLoading } =
    useMediasByParams("tv", {
      gen: genSelect.value,
    });
  useScrollTop();
  return (
    <main className="container mx-auto pt-16">
      <h1 className="sr-only">Series</h1>
      <div>
        <TrendSlide mediaType="tv" />
        <CardSlider
          isLoading={mediasByGenIsLoading}
          list={mediasByGen?.results}
        >
          <BaseSelect<GenOption>
            options={tvGenOptions}
            defaultValue={genSelect}
            handleChangeOption={(option: GenOption) => setGenSelect(option)}
            customStyles={getSliderSelectStyles<GenOption>()}
          />
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold"> Series</h2>
          </div>
        </CardSlider>
        <RowSlide title="On The Air TV Series" endpoint="tv/on_the_air" />
        <RowSlide title="Airing Today TV Series" endpoint="tv/airing_today" />
        <RowSlide title="Top Rated Series" endpoint="tv/top_rated" />
        <RowSlide title="Popular Series" endpoint="tv/popular" />
      </div>
    </main>
  );
};

export default Tvs;
