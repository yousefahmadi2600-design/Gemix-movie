import { useState } from "react";
import CardSlider from "../components/ui/CardSlider";
import useMediasByGen from "../hooks/useMediasByGen";
import SliderSelect from "../components/ui/SliderSelect";
import TrendSlide from "../components/TrendSlide";
import { tvGenOptions } from "../../constants/genres";
import type { GenOption } from "../types";
import RowSlide from "../components/RowSlide";

const Tvs = () => {
  const [genSelect, setGenSelect] = useState<GenOption>({
    value: 10751,
    label: "Family",
  });
  const { data: mediasByGen } = useMediasByGen("tv", genSelect.label);
  return (
    <main className="pt-16">
      <h1 className="sr-only">Series</h1>
      <div className="container mx-auto">
        <TrendSlide mediaType="tv" />
        <CardSlider list={mediasByGen?.results}>
          <SliderSelect<GenOption>
            options={tvGenOptions}
            selected={genSelect}
            setSelected={setGenSelect}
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
