import { useState } from "react";
import CardSlider from "./ui/CardSlider";
import type { MediaType, TimeOption } from "../types";
import useMedias from "../hooks/useMedias";
import { selectTimeOptions } from "../constants/timeOptions";
import BaseSelect from "./ui/BaseSelect";
import { getSliderSelectStyles } from "../utils/selectStyles/getSliderSelectStyles";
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
    isLoading,
  } = useMedias(`trending/${mediaType}/${selectedTime.value}`);

  return (
    <CardSlider list={trends?.results} isLoading={isLoading}>
      <div className="flex flex-1 items-center">
        <h2 className="p-4 text-2xl font-semibold">
          Trending {mediaType === "movie" ? "Movies" : "Series"}
        </h2>
        <BaseSelect<TimeOption>
          options={selectTimeOptions}
          defaultValue={selectedTime}
          handleChangeOption={(option: TimeOption) => setSelectedTime(option)}
          customStyles={getSliderSelectStyles<TimeOption>()}
        />
      </div>
    </CardSlider>
  );
};

export default TrendSlide;
