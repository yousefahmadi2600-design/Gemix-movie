import type React from "react";
import type {
  Filters,
  MovieListItem,
  MultiSearch,
  PersonBase,
  TvListItem,
} from "../../types";
import MediaCard from "../MediaCard";
import PersonCard from "../ui/PersonCard";
import type { SetStateAction } from "react";
import MediaCardSkeleton from "../skeleton/MediaCardSkeleton";

type Props = {
  query: string | null;
  filters: Filters;
  setActiveCard: React.Dispatch<
    SetStateAction<MovieListItem | TvListItem | null>
  >;
  isLoading: boolean;
  onRefetch: () => void;
  isError: boolean;
  totalResults: number | undefined;
  list: (MovieListItem | TvListItem | PersonBase | MultiSearch)[] | undefined;
};
const ExploreResults = ({
  query,
  filters,
  setActiveCard,
  // isError,
  isLoading,
  // onRefetch,
  list,
  totalResults,
}: Props) => {
  const { activeType, dateFrom, dateTo, selectedGens } = filters;
  const dateTitle = query
    ? ""
    : [dateFrom, dateTo]
        .filter((date) => date.value !== "0")
        .map((item) => item.label)
        .join("-");
  const genTitle = query
    ? null
    : selectedGens.length === 1
      ? selectedGens[0]?.label
      : null;
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-extrabold">
          {query ? "Results for" : "Explore"} {dateTitle} {genTitle}{" "}
          {query ? `"${query}"` : `${activeType.label}s`}
        </h1>
        <h2 className="text-primary text-sm">{totalResults} results</h2>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {isLoading &&
          Array.from({ length: 14 }, (_, i) => i).map((item) => (
            <MediaCardSkeleton key={item} />
          ))}
        {!isLoading &&
          list?.map((result) =>
            "known_for_department" in result ? (
              <PersonCard person={result} key={result.id} />
            ) : (
              <button key={result.id} onClick={() => setActiveCard(result)}>
                <MediaCard media={result} />
              </button>
            ),
          )}
        {/* <button onClick={() => onRefetch()}>refetch </button> */}
      </div>
    </>
  );
};

export default ExploreResults;
