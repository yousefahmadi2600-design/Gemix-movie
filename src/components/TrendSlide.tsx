import { useState } from "react";
import CardSlider from "./ui/CardSlider";
import type { MediaType, TimeOption } from "../types";
import useMedias from "../hooks/useMedias";
import SliderSelect from "./ui/SliderSelect";
import { selectTimeOptions } from "../constants/timeOptions";
type Props = {
  mediaType: MediaType;
};
const TrendSlide = ({ mediaType }: Props) => {
  const [selectedTime, setSelectedTime] = useState<TimeOption>({
    value: "week",
    label: "This Week",
  });
  const {
    data: trends,
    // refetch,
    // isLoading,
  } = useMedias(`trending/${mediaType}/${selectedTime.value}`);
  return (
    <CardSlider list={trends?.results}>
      <div className="flex flex-1 items-center">
        <h2 className="p-4 text-2xl font-semibold">
          Trending {mediaType === "movie" ? "Movies" : "Series"}
        </h2>
        <SliderSelect<TimeOption>
          options={selectTimeOptions}
          defaultValue={selectedTime}
          setSelected={setSelectedTime}
        />
      </div>
    </CardSlider>
  );
};

export default TrendSlide;
