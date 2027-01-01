import { ChevronDown } from "lucide-react";
import EpisodeCard from "./EpisodeCard";
import { useEffect, useState } from "react";
import useEpisodes from "../hooks/useEpisodes";
import type { SeasonOption, TvDetails } from "../types";
import BaseSelect from "./ui/BaseSelect";
import { getReusableSelectStyles } from "../utils/selectStyles/getReusableSelectStyles";
import EpisodeCardSkeleton from "./skeleton/EpisodeCardSkeleton";
type Props = {
  tvDetails: TvDetails;
  gridLength?: number;
};
const EpisodeSection = ({ tvDetails, gridLength = 0 }: Props) => {
  const [visibleEpisodeNum, setVisibleEpisodeNum] = useState(20);
  const [selectedSeason, setSelectedSeason] = useState<SeasonOption>({
    value: 1,
    label: "Season 1",
  });
  const { data, isLoading } = useEpisodes(tvDetails.id, selectedSeason.value, {
    enabled: true,
  });
  const episodes = data?.episodes;
  const seasonOptions: SeasonOption[] = Array.from(
    {
      length: tvDetails.number_of_seasons,
    },
    (_, index) => ({ value: index + 1, label: `Season ${index + 1}` }),
  );
  const handleSeasonChange = (option: SeasonOption): void => {
    setVisibleEpisodeNum(20);
    setSelectedSeason(option);
  };
  useEffect(
    () =>
      setSelectedSeason({
        value: 1,
        label: "Season 1",
      }),
    [tvDetails?.id],
  );
  return (
    <>
      <div className="flex items-center justify-between py-6">
        <h3 className="text-3xl font-bold">Episodes</h3>
        <BaseSelect<SeasonOption>
          options={seasonOptions}
          defaultValue={selectedSeason}
          handleChangeOption={handleSeasonChange}
          customStyles={getReusableSelectStyles<SeasonOption>()}
        />
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label="Episodes"
        className="max-h-160 overflow-y-auto px-4"
      >
        <div className={`grid grid-cols-${gridLength}`}>
          {isLoading
            ? [1, 2, 3, 4].map((item) => <EpisodeCardSkeleton key={item} />)
            : episodes
                ?.slice(0, visibleEpisodeNum)
                .map((episode) => (
                  <EpisodeCard key={episode.id} episode={episode} />
                ))}
          {}
        </div>
        {episodes && visibleEpisodeNum < episodes.length && (
          <button
            onClick={() => setVisibleEpisodeNum((prev) => prev + 20)}
            className="hover:bg-primary/60 group hover:shadow-primary hover:text-cream my-4 ml-3 flex h-9 w-44 items-center justify-center gap-2 rounded-full border border-gray-400 shadow-md transition-all duration-200 hover:cursor-pointer"
          >
            Load More
            <ChevronDown className="group-hover:stroke-cream" />
          </button>
        )}
      </div>
    </>
  );
};

export default EpisodeSection;
